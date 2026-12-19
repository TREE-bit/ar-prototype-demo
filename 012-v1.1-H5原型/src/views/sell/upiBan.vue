<!-- 003-2 UPI 被禁用 → 自助解禁（12-11 补，I #19）。/sell/upiBan?s=（入口：003 ③ae「解除禁用」）
     phone ③ah 填这个 UPI 绑定的手机号 / sms ③ai 填短信验证码 / smsPass MoneyView / Slice 多填 4 位 →「关联钱包」/ transfer ③aj 用其他账户转 1 INR / done ③ak 已转款 → 等待解禁
     原型：验证码 000000 / 888888 / 999999 演示错误 / 过期 / 没连上 -->
<template>
  <div class="page">
    <StatusBar />
    <NavBar type="sub" :title="t('解除 UPI 禁用')" @back="$router.back()" @refresh="toast(t('已刷新'))" @close="$router.push('/sell')" />
    <div class="content col">
      <div class="steps card row">
        <div v-for="(x, i) in STEPS" :key="x" class="st col" :class="{ on: i === step, done: i < step }">
          <span class="sd n12">{{ i < step ? '✓' : i + 1 }}</span><span class="t12">{{ t(x, 1) }}</span>
        </div>
      </div>
      <div class="card col box">
        <div class="row" style="gap:12px"><BankIcon :name="pass4 ? 'moneyview' : 'phonepe'" :size="32" /><span class="col grow" style="gap:2px"><span class="t14m">{{ UPI }}</span><span class="t12 c2">{{ t('PhonePe · OTP 协议').replace('PhonePe', pass4 ? 'Money View' : 'PhonePe') }}</span></span><VTag tone="danger">{{ t('已禁用') }}</VTag></div>
        <span class="t12 cdanger">{{ t('被系统标记为收款异常地址，解禁前不能用它收款') }}</span>
      </div>

      <template v-if="step === 0 && !smsSent">
        <div class="card col box">
          <span class="t16b">{{ t('解禁步骤') }}</span>
          <span class="t14 c2">{{ t('1. 收短信验证码，连接这个收款账户') }}</span>
          <span class="t14 c2">{{ t('2. 用其他银行账户给 {upi} 转 {n} INR', UPI, AMT) }}</span>
          <span class="t14 c2">{{ t('3. 等系统解除禁用（转账到账后自动解禁）') }}</span>
        </div>
        <div class="fg"><span class="t12m c2">{{ t('这个 UPI ID 绑定的手机号') }}</span>
        <label class="ip row"><span class="n14">+91</span><input v-model="phone" class="grow n14" inputmode="numeric" maxlength="11" :placeholder="t('请输入该 UPI ID 对应的手机号')" /></label></div>
      </template>

      <div v-else-if="step === 0" class="card col box">
        <span class="t16b">{{ t('短信验证码') }}</span>
        <span class="t12 c2">{{ t('验证码已发送到 {n}，{n} 分钟内有效', maskPh(phone), 5) }}</span>
        <OtpInput :value="code" :error="!!codeErr && codeErr.red" />
        <span v-if="codeErr" class="t12 cdanger">{{ t(codeErr.text) }}</span>
        <!-- 12-16（K1-201）：MoneyView / Slice 账户多填 4 位 -->
        <template v-if="pass4"><span class="t12m c2">{{ t('请输入 MoneyView Passcode（{n} 位数字）', 4) }}</span>
          <input v-model="pw" class="ip n14" inputmode="numeric" maxlength="4" @input="pw = pw.replace(/\D/g, '')" /></template>
        <button v-if="codeErr && codeErr.resend" class="t12m cbt" style="align-self:flex-start" @click="codeErr = null; toast(t('验证码已重新发送'))">{{ t('没收到短信？') }} {{ t('重新发送') }}</button><span v-else class="t12m cbt">{{ t('没收到短信？') }} {{ t('重新发送（{n}s）', 48) }}</span>
      </div>

      <div v-else class="card col box">
        <span class="t16b">{{ t('用其他银行账户转账') }}</span>
        <span class="t14 c2">{{ t('用你另一个银行账户（不能是这个 UPI），给下面的 UPI ID 转 {n} INR。系统收到后自动解除禁用。', AMT) }}</span>
        <div class="tb col">
          <div class="row"><span class="t12 c2 grow">{{ t('收款 UPI ID') }}</span><span class="t14m">{{ UPI }}</span><button @click="toast(t('已复制'))"><VIcon name="copy" :size="16" color="#6B727C" /></button></div>
          <div class="row"><span class="t12 c2 grow">{{ t('转账金额') }}</span><span class="n17">₹ {{ AMT }}</span></div>
        </div>
        <span class="t12 cdanger">{{ t('金额必须是 {n} INR，多转少转都不能解禁', AMT) }}</span>
      </div>
    </div>
    <div class="bottom col">
      <VButton v-if="step === 0 && !smsSent" :variant="phone.replace(/\D/g, '').length === 10 ? 'primary' : 'disabled'" block @click="phone.replace(/\D/g, '').length === 10 && (smsSent = true)">{{ t('下一步') }}</VButton>
      <VButton v-else-if="step === 0" :variant="code.length === 6 && (!pass4 || pw.length === 4) ? 'primary' : 'disabled'" block @click="link">{{ t('关联钱包') }}</VButton>
      <VButton v-else block @click="submitted">{{ t('已转款 {n} INR', AMT) }}</VButton>
    </div>
    <NumKeypad v-if="step === 0 && smsSent" @key="code.length < 6 && (code += $event, codeErr = null)" @del="code = code.slice(0, -1)" />
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import StatusBar from '@/components/v11/StatusBar.vue'
import NavBar from '@/components/v11/NavBar.vue'
import VIcon from '@/components/v11/VIcon.vue'
import VButton from '@/components/v11/VButton.vue'
import VTag from '@/components/v11/VTag.vue'
import BankIcon from '@/components/v11/BankIcon.vue'
import OtpInput from '@/components/v11/OtpInput.vue'
import NumKeypad from '@/components/v11/NumKeypad.vue'
import { t } from '@/proto/i18n'
import { otpFail, type OtpFail } from '@/proto/otpErr'
import { maskPh } from '@/proto/fmt'
import { toast } from '@/proto/store'
const s = (useRoute().query.s as string) || 'phone'
const STEPS = ['连接收款账户', '转账 {n} INR', '等待解禁']
const pass4 = s === 'smsPass'; const pw = ref(pass4 ? '4829' : '')
const UPI = pass4 ? '98****5521@mvw' : 'rahul.k@ybl'; const AMT = 1 // 解禁转账金额后台下发（线上 unbanAmount）
const step = ref(['transfer', 'done'].includes(s) ? 1 : 0)
const smsSent = ref(s === 'sms' || pass4)
const phone = ref(s === 'phone' ? '98765 43210' : '98765 43210')
const code = ref(s === 'sms' || pass4 ? '482916' : ''); const codeErr = ref<OtpFail | null>(null)
const link = () => { if (code.value.length < 6 || (pass4 && pw.value.length < 4)) return; codeErr.value = otpFail(code.value); if (codeErr.value) { code.value = ''; return } step.value = 1; toast(t('连接成功')) }
const router = useRouter()
const submitted = () => { toast(t('已提交，等待系统解禁 UPI ID')); setTimeout(() => router.push('/sell'), 1200) }
if (s === 'done') setTimeout(() => toast(t('已提交，等待系统解禁 UPI ID')), 300)
</script>
<style scoped>
.page { min-height: 100vh; display: flex; flex-direction: column; }
.content { padding: 8px 16px 16px; gap: 12px; flex: 1; }
.box { padding: 16px; gap: 12px; }
.steps { padding: 14px 8px; }
.st { flex: 1; align-items: center; gap: 6px; color: var(--text-tertiary); }
.sd { width: 24px; height: 24px; border-radius: 12px; background: var(--bg-subtle); display: flex; align-items: center; justify-content: center; }
.st.on { color: var(--text-primary); font-weight: 500; } .st.on .sd { background: var(--brand); }
.st.done .sd { background: var(--sell); color: #fff; }
.ip { height: 48px; padding: 0 14px; gap: 8px; border-radius: 12px; background: #fff; box-shadow: inset 0 0 0 1.5px var(--brand); }
.tb { padding: 14px 16px; gap: 8px; border-radius: 12px; background: var(--brand-tint); }
.tb .row { gap: 8px; }
.bottom { padding: 12px 16px 28px; background: #fff; border-top: 1px solid var(--border); }
</style>
