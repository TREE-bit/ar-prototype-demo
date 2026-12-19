<!-- 024 转账（扫码 / 输入收款地址后进入，Figma 024 ⑱-3 / ⑱-7 / ⑱-4 / ⑱-10）。/scan/transfer?s=
     fill ⑱-3 填数量 / over ⑱-7 超过可用余额 / pin ⑱-4 输入支付密码 / wrong 支付密码错误（0000 演示）/ sms ⑱-10 短信验证码 / smsErr 验证码错误（000000 演示）
     12-16 换顺序：确认转账 → 先支付密码（错了留在密码弹层）→ 密码对了才发短信 → 短信验证码（错了留在短信弹层重填，不用再输密码）→ ⑱-5 转账成功 /scan/result
     12-15：order ⑱-11 商户付款单（外部商户 AR_PAY 代收订单，同线上）：付给商户 + 订单号 + 金额由订单定不能改 → 确认付款 → 同样的验证顺序 -->
<template>
  <div class="page">
    <StatusBar />
    <NavBar type="sub" :title="isOrder ? t('付款') : t('转账')" @back="$router.back()" @refresh="toast(t('已刷新'))" @close="$router.push('/home')" />
    <div class="content col">
      <div class="card who row">
        <span class="av">{{ who.name[0] }}</span>
        <span class="col grow" style="min-width:0"><span class="t12 c3">{{ isOrder ? t('付给商户') : t('转给') }}</span><span class="t16b">{{ who.name }}</span><span class="t12 c2 ellipsis">{{ isOrder ? t('订单号 {n}', ORDER.no) : t('收款地址 {addr}', short(PEER.id)) }}</span></span>
      </div>
      <div class="hero col">
        <span class="t16b cw">{{ isOrder ? t('付款金额（由商户订单定，不能改）') : t('转账数量') }}</span>
        <span class="t12 ch2">{{ t('可用余额 {n} ARB', fmt(BAL, 2)) }}</span>
        <label class="ip row" :class="{ err: over }">
          <input ref="inp" v-model="raw" class="inp grow" inputmode="decimal" :readonly="isOrder" :placeholder="t('请输入数量')" @input="onInput" />
          <VIcon v-if="isOrder" name="lock" :size="18" color="#A9B0BA" /><span class="t14m ch2">ARB</span>
        </label>
        <span v-if="over" class="row t12 ered" style="gap:4px"><VIcon name="alert" :size="14" color="#E5484D" />{{ t('超过可用余额，最多可转 {n}', fmt(MAX_OUT)) }}</span>
        <span v-else-if="under" class="row t12 ered" style="gap:4px"><VIcon name="alert" :size="14" color="#E5484D" />{{ t('单次最少转 {n} ARB', LIMIT.min) }}</span>
        <span v-else class="t12 ch2">{{ isOrder ? t('付款后商户订单完成，不能撤回') : t('对方到账后不能撤回，请确认收款人') }}</span>
      </div>
      <!-- 12-16（K2-276 / K2-361）：手续费、最少 / 最多由后台下发；USDT 买到的 ARB 不能转出 -->
      <div class="card info col">
        <!-- 12-18 预评审 N02：转账给会员不收手续费；商户付款单沿用线上 -->
        <div v-if="isOrder" class="row"><span class="t12 c2 grow">{{ t('手续费') }}</span><span class="t12m">{{ LIMIT.fee }} ARB</span></div>
        <div v-if="!isOrder" class="row"><span class="t12 c2 grow">{{ t('单次数量') }}</span><span class="t12m">{{ fmt(LIMIT.min) }} – {{ fmt(LIMIT.max) }} ARB</span></div>
        <span class="t12 c3">{{ t('可用余额已扣掉用 USDT 买到的 ARB，这部分不能转出') }}</span>
      </div>
    </div>
    <div class="bottom col">
      <span class="t12 c3" style="text-align:center">{{ t('确认后需要支付密码 + 短信验证码') }}</span>
      <VButton :variant="ok ? 'primary' : 'disabled'" block :glow="ok" @click="ok && openPin()">{{ isOrder ? t('确认付款') : t('确认转账') }}</VButton>
    </div>

    <!-- ⑱-10 短信验证码：支付密码对了才弹 -->
    <OtpConnectSheet center :show="smsShow" :title="t('短信验证')" :desc="t(isOrder ? '付款 {n} ARB 给 {name} · 验证码已发送到注册手机 {n}****{n}' : '转账 {n} ARB 给 {name} · 验证码已发送到注册手机 {n}****{n}', amt, who.name, 98, 3210)" :init="s === 'sms' ? '4829' : ''" :init-err="smsErr ? t('验证码错误，请重新输入') : ''" @close="smsShow = false" @done="smsDone" />
    <!-- ⑱-4 输入支付密码 -->
    <BottomSheet :show="sheet" :closable="false" :mask-close="false" pad="20px 0 0" @close="sheet = false">
      <div class="col" style="gap:16px;padding:0 16px 16px">
        <div class="row" style="justify-content:flex-end"><button @click="sheet = false"><VIcon name="close" :size="20" color="#9EA4AC" /></button></div>
        <div class="col" style="gap:4px;align-items:center;margin-top:-20px"><span class="t16b">{{ t('输入支付密码') }}</span><span class="t12 c2 center">{{ isOrder ? t('付款 {n} ARB 给 {name}（订单 {n}）', fmt(amt), who.name, ORDER.no) : t('转账 {n} ARB 给 {name}（{addr}）', fmt(amt), PEER.name, short(PEER.id)) }}</span></div>
        <PinInput :value="pin" :error="pinErr" />
        <div v-if="pinErr" class="t12 cdanger center">{{ t('支付密码错误，还可以输入 {n} 次', left) }}</div>
        <button class="t12m cbt" @click="$router.push('/main/paymentPwd?s=forgot')">{{ t('忘记支付密码？') }}</button>
      </div>
      <NumKeypad @key="pinKey" @del="pin = pin.slice(0, -1); pinErr = false" />
    </BottomSheet>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import StatusBar from '@/components/v11/StatusBar.vue'
import NavBar from '@/components/v11/NavBar.vue'
import VIcon from '@/components/v11/VIcon.vue'
import VButton from '@/components/v11/VButton.vue'
import BottomSheet from '@/components/v11/BottomSheet.vue'
import PinInput from '@/components/v11/PinInput.vue'
import OtpConnectSheet from '@/components/v11/OtpConnectSheet.vue'
import NumKeypad from '@/components/v11/NumKeypad.vue'
import { BAL, LIMIT, MAX_OUT, PEER, ORDER, short } from '@/mock/pay'
import { pinBlocked, pinFail } from '@/proto/pinLock'
import { t } from '@/proto/i18n'
import { fmt } from '@/proto/fmt'
import { toast } from '@/proto/store'

const router = useRouter()
const s = (useRoute().query.s as string) || 'order'
// 12-19：会员之间转账本期不做，默认就是商户付款单；会员转账的代码留作下期（?m=member 才走）
const isOrder = useRoute().query.m !== 'member'
const who = isOrder ? { name: ORDER.merchant } : PEER
const raw = ref(isOrder ? '1,000.00' : s === 'over' ? '40,000' : '500')
const amt = computed(() => Number(raw.value.replace(/,/g, '')) || 0)
const over = computed(() => amt.value > MAX_OUT)
const under = computed(() => !isOrder && !!raw.value && amt.value < LIMIT.min)
const ok = computed(() => amt.value > 0 && !over.value && !under.value)
const onInput = () => { raw.value = raw.value.replace(/[^\d.]/g, '').replace(/^(\d*\.?\d{0,2}).*$/, '$1') }
const sheet = ref(s === 'pin' || s === 'wrong')
// 12-16：先支付密码，再短信（原来是先短信）
const smsShow = ref(s === 'sms' || s === 'smsErr')
const smsErr = ref(s === 'smsErr')
const smsDone = () => { smsShow.value = false; router.push({ path: '/scan/result', query: { n: String(amt.value), ...(isOrder ? { m: 'order' } : {}) } }) }
const pin = ref(s === 'pin' ? '00' : ''); const pinErr = ref(s === 'wrong')
const left = ref(2)
const openPin = () => { if (pinBlocked()) return; pin.value = ''; pinErr.value = false; sheet.value = true }
const pinKey = (k: string) => {
  if (pin.value.length >= 4) return
  pinErr.value = false; pin.value += k
  if (pin.value.length === 4) setTimeout(() => {
    if (pin.value === '0000') { left.value = pinFail(); pin.value = ''; pinErr.value = !!left.value; if (!left.value) sheet.value = false; return } // 原型：0000 演示密码错误
    sheet.value = false; smsErr.value = false; setTimeout(() => (smsShow.value = true), 200)
  }, 250)
}
</script>

<style scoped>
.page { min-height: 100vh; display: flex; flex-direction: column; }
.content { padding: 8px 16px 24px; gap: 16px; flex: 1; }
.center { text-align: center; }
.who { padding: 14px 16px; gap: 12px; }
.av { width: 44px; height: 44px; border-radius: 22px; background: var(--brand); color: var(--brand-text-strong); font-size: 16px; font-weight: 700; display: flex; align-items: center; justify-content: center; flex: none; }
.hero { padding: 20px; gap: 4px; border-radius: 20px; background: var(--bg-hero); }
.ip { margin-top: 12px; padding-bottom: 8px; gap: 8px; border-bottom: 1.5px solid var(--brand); cursor: text; }
.ip.err { border-color: var(--danger); }
.inp { min-width: 0; background: transparent; border: 0; outline: 0; color: #fff; font-family: var(--font-num); font-size: 30px; line-height: 36px; font-weight: 700; padding: 0; caret-color: var(--brand); }
.err .inp { color: var(--danger); }
.inp::placeholder { color: var(--text-on-hero-2); font-family: var(--font-zh); font-size: 30px; }
.ip + span { margin-top: 4px; }
.ered { color: var(--danger); }
.info { padding: 14px 16px; gap: 10px; }
.bottom { position: sticky; bottom: 0; background: #fff; border-top: 1px solid var(--border); padding: 12px 16px 28px; gap: 8px; z-index: 10; }
</style>
