<!-- 013 绑定邮箱（Figma 013，一页完成；12-15 改同线上：没有解绑，更换 = 先验当前邮箱，再验新邮箱，不用支付密码）。/main/bindemail?s=
     绑定（还没绑过）：bind ①-1 / bindSent ①-2 / bindTaken ①-3 已绑定其他账号 / bindCodeErr ①-4 验证码错误 / bound ①-5 已绑定页
     更换：changeOld ③-1 第 1 步 · 验证当前邮箱 / changeOldErr ③-2 当前邮箱验证码错误 / change ③-3 第 2 步 · 新邮箱填写中 / changeFilled ③-4 已填好
          changeSame ③-5 新邮箱和当前相同 / changeTaken ③-6 新邮箱已被占用 / changeOk ③-7 更换成功（新旧邮箱都收到安全通知） -->
<template>
  <div class="page">
    <StatusBar />
    <NavBar type="sub" :title="t(mode === 'bind' || mode === 'bound' ? '绑定邮箱' : '更换邮箱')" @back="$router.back()" @refresh="toast(t('已刷新'))" @close="$router.push('/main/securityCenter')" />
    <div class="content col">
      <div v-if="mode !== 'bound'" class="col" style="gap:4px;margin-top:8px">
        <span class="t20b">{{ t(mode === 'bind' ? '绑定邮箱' : '更换邮箱') }}</span>
        <span class="t14 c2">{{ t(mode === 'bind' ? '用来接收订单、账户安全等消息推送' : mode === 'old' ? '第 1 步：验证当前邮箱' : '第 2 步：填写并验证新邮箱') }}</span>
      </div>

      <!-- 已绑定邮箱卡 -->
      <div v-if="mode === 'bound'" class="card col" style="padding:18px 16px;gap:12px">
        <div class="row" style="gap:12px">
          <span class="m-ic"><VIcon name="mail" :size="20" color="#A87A00" /></span>
          <span class="col grow" style="gap:2px;min-width:0"><span class="n14 ellipsis">{{ mask(email) }}</span><span class="t12 c2">{{ t('用于接收消息推送') }}</span></span>
          <VTag tone="success">{{ t('已绑定') }}</VTag>
        </div>
      </div>

      <!-- 第 1 步：当前邮箱验证码 -->
      <div v-if="mode === 'old'" class="card box col">
        <div class="fg"><span class="t12m c2">{{ t('当前邮箱') }}</span><span class="ipt t14 num row">{{ mask(email) }}</span><span v-if="oldSent" class="t12 c3">{{ t('验证码已发送至当前邮箱，{n} 分钟内有效', 5) }}</span></div>
        <VButton :variant="oldSent && left > 0 ? 'disabled' : 'secondary'" block size="M" @click="sendOld">{{ oldSent ? (left > 0 ? t('重新发送（{n}s）', left) : t('重新发送验证码##邮箱')) : t('发送验证码到当前邮箱') }}</VButton>
        <span class="t12m c2">{{ t('当前邮箱验证码') }}</span>
        <div @click="oldSent && (focus = 'old')"><OtpInput :value="oldCode" :error="oldErr" /></div>
        <span v-if="oldErr" class="t12 cdanger center">{{ t('验证码错误或已过期（{n} 分钟内有效），请重新发送', 5) }}</span>
        <div class="row">
          <span class="t12 grow c3">{{ oldErr ? '' : oldSent ? t('验证码 {n} 分钟内有效', 5) : t('先发送验证码，{n} 分钟内有效', 5) }}</span>
          <span v-if="oldSent" class="t12 c2">{{ t('收不到验证码？##邮箱') }}<button class="t12m cbt" @click="toast(t('已打开 LiveChat'))">{{ t('联系客服') }}</button></span>
        </div>
      </div>

      <!-- 第 2 步：新邮箱 + 验证码（还没绑过时直接这一步） -->
      <template v-if="mode === 'bind' || mode === 'change'">
        <div v-if="mode === 'change'" class="card row" style="padding:16px;gap:8px"><span class="t14m grow">{{ t('当前邮箱') }}</span><VTag tone="success">{{ t('已验证') }}</VTag></div>
        <div class="card box col">
          <div class="fg"><span class="t12m c2">{{ mode === 'change' ? t('新邮箱') : t('邮箱') }}</span>
          <input v-model="input" class="ipt t14" :class="{ err: mailErr }" type="email" :placeholder="mode === 'change' ? t('请输入新邮箱地址') : t('请输入邮箱地址')" @focus="focus = ''" @input="mailErr = ''; sent = false" />
          <span v-if="mailErr" class="t12 cdanger">{{ mailErr }}</span>
          <span v-else-if="sent" class="t12 c3">{{ mode === 'change' ? t('验证码已发送至新邮箱，{n} 分钟内有效', 5) : t('验证码已发送，{n} 分钟内有效，请到收件箱或垃圾邮件查看', 5) }}</span></div>
          <VButton :variant="(sent && left > 0) || mailErr ? 'disabled' : 'secondary'" block size="M" @click="send">{{ sent ? (left > 0 ? t('重新发送（{n}s）', left) : t('重新发送验证码##邮箱')) : t('发送验证码##邮箱') }}</VButton>
          <span class="t12m c2">{{ t('邮箱验证码') }}</span>
          <div @click="sent && (focus = 'code')"><OtpInput :value="code" :error="codeErr" /></div>
          <span v-if="codeErr" class="t12 cdanger center">{{ t('验证码错误或已过期（{n} 分钟内有效），请重新发送', 5) }}</span>
          <div class="row">
            <span class="t12 grow c3">{{ codeErr ? '' : sent ? t('验证码 {n} 分钟内有效', 5) : t('先发送验证码，{n} 分钟内有效', 5) }}</span>
            <span v-if="sent" class="t12 c2">{{ t('收不到验证码？##邮箱') }}<button class="t12m cbt" @click="toast(t('已打开 LiveChat'))">{{ t('联系客服') }}</button></span>
          </div>
        </div>
      </template>

      <!-- 12-17 23:25：「新旧邮箱都会收到」只在第 2 步写（同 Figma） -->
      <div v-if="mode === 'bound' || mode === 'change'" class="tip row t12 c2"><VIcon name="lock" :size="14" />{{ mode === 'bound' ? t('更换邮箱要先验证当前邮箱，再验证新邮箱') : t('更换成功后，新旧邮箱都会收到一封安全通知邮件') }}</div>
    </div>

    <div class="bottom">
      <!-- 12-17 23:25：键盘弹起时按钮也显示，放在键盘上面，没填完置灰 -->
      <div v-if="mode === 'bound'" style="padding:12px 16px 28px"><VButton variant="secondary" block @click="go('old')">{{ t('更换邮箱') }}</VButton></div>
      <div v-else-if="mode === 'old'" :style="{ padding: focus ? '12px 16px' : '12px 16px 28px' }"><VButton :variant="oldSent && oldCode.length === 6 && !oldErr ? 'primary' : 'disabled'" block glow @click="verifyOld">{{ t('下一步') }}</VButton></div>
      <div v-else :style="{ padding: focus ? '12px 16px' : '12px 16px 28px' }"><VButton :variant="canSubmit ? 'primary' : 'disabled'" block glow @click="submit">{{ mode === 'change' ? t('确认更换') : t('确认绑定') }}</VButton></div>
      <NumKeypad v-if="focus" @key="key" @del="del" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import StatusBar from '@/components/v11/StatusBar.vue'
import NavBar from '@/components/v11/NavBar.vue'
import VIcon from '@/components/v11/VIcon.vue'
import VButton from '@/components/v11/VButton.vue'
import VTag from '@/components/v11/VTag.vue'
import NumKeypad from '@/components/v11/NumKeypad.vue'
import OtpInput from '@/components/v11/OtpInput.vue'
import { t } from '@/proto/i18n'
import { toast } from '@/proto/store'
import { sec, secStep } from '@/proto/security'

type Mode = 'bind' | 'bound' | 'old' | 'change'
const s = (useRoute().query.s as string) || 'bind'
const mode = ref<Mode>(s.startsWith('changeOld') ? 'old' : s.startsWith('change') && s !== 'changeOk' ? 'change' : s === 'bound' || s === 'changeOk' ? 'bound' : 'bind')
const email = ref('acepm2024@gmail.com'); const mask = (e: string) => { const [u, d] = e.split('@'); return `${u.slice(0, 4)}****@${d}` }

const input = ref(''); const code = ref(''); const sent = ref(false); const left = ref(0)
const mailErr = ref(''); const codeErr = ref(false)
const oldSent = ref(false); const oldCode = ref(''); const oldErr = ref(false)
const focus = ref<'' | 'old' | 'code'>('')
const timer = window.setInterval(() => { if (left.value > 0) left.value-- }, 1000)
onUnmounted(() => clearInterval(timer))

const mailOk = computed(() => /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(input.value))
const sendOld = () => { if (oldSent.value && left.value > 0) return; oldSent.value = true; left.value = 58; oldErr.value = false; oldCode.value = ''; focus.value = 'old' }
// 原型：验证码 000000 演示错误 / 过期
const verifyOld = () => { if (oldCode.value.length < 6) return; if (oldCode.value === '000000') { oldErr.value = true; oldCode.value = ''; return } go('change'); toast(t('当前邮箱验证通过')) }
// 原型：一个邮箱只能绑一个账号（输入 used@gmail.com 演示已被占用）；新邮箱不能和当前相同
const send = () => {
  if (sent.value && left.value > 0) return
  if (!mailOk.value) return toast(mode.value === 'change' ? t('请输入新邮箱地址') : t('请输入邮箱地址'), false)
  if (input.value === 'used@gmail.com') { mailErr.value = t('该邮箱已绑定，请换一个邮箱'); return }
  if (mode.value === 'change' && input.value === email.value) { mailErr.value = t('新邮箱不能和当前邮箱相同'); return }
  sent.value = true; left.value = 58; codeErr.value = false; code.value = ''; focus.value = 'code'
}
const canSubmit = computed(() => sent.value && code.value.length === 6 && !codeErr.value)
const key = (k: string) => {
  if (focus.value === 'old') { if (oldCode.value.length < 6) { oldCode.value += k; oldErr.value = false } if (oldCode.value.length === 6) focus.value = '' }
  else if (focus.value === 'code') { if (code.value.length < 6) { code.value += k; codeErr.value = false } if (code.value.length === 6) focus.value = '' }
}
const del = () => { if (focus.value === 'old') oldCode.value = oldCode.value.slice(0, -1); else code.value = code.value.slice(0, -1) }
const submit = () => {
  if (!canSubmit.value) return
  if (code.value === '000000') { codeErr.value = true; return }
  const wasChange = mode.value === 'change'
  email.value = input.value
  if (!wasChange) secStep(3)
  go('bound'); toast(wasChange ? t('邮箱已更换 · 新旧邮箱都收到安全通知') : t('绑定成功 · 账户安全 {n}/{n}', sec.have.length, 3))
}
const go = (m: Mode) => {
  mode.value = m; input.value = ''; code.value = ''; sent.value = false; mailErr.value = ''; codeErr.value = false
  oldSent.value = false; oldCode.value = ''; oldErr.value = false; focus.value = ''
}

const filled = (newMail = 'rahul.kumar@outlook.com') => { input.value = newMail; sent.value = true; left.value = 58; code.value = '482916' }
const init: Record<string, () => void> = {
  bindSent: () => { input.value = 'acepm2024@gmail.com'; sent.value = true; left.value = 58; code.value = '482916' },
  bindTaken: () => { input.value = 'used@gmail.com'; mailErr.value = t('该邮箱已绑定，请换一个邮箱') },
  bindCodeErr: () => { input.value = 'acepm2024@gmail.com'; sent.value = true; code.value = '482916'; codeErr.value = true },
  bound: () => { secStep(3); toast(t('绑定成功 · 账户安全 {n}/{n}', sec.have.length, 3)) },
  changeOld: () => { oldSent.value = true; left.value = 58; oldCode.value = '4829'; focus.value = 'old' },
  changeOldErr: () => { oldSent.value = true; oldCode.value = '000000'; oldErr.value = true },
  changeFilled: () => filled(),
  changeSame: () => { input.value = 'acepm2024@gmail.com'; mailErr.value = t('新邮箱不能和当前邮箱相同') },
  changeTaken: () => { input.value = 'used@gmail.com'; mailErr.value = t('该邮箱已绑定，请换一个邮箱') },
  changeOk: () => { email.value = 'rahul.kumar@outlook.com'; toast(t('邮箱已更换 · 新旧邮箱都收到安全通知')) },
}
init[s]?.()
</script>

<style scoped>
.page { min-height: 100vh; display: flex; flex-direction: column; }
.content { padding: 8px 16px 24px; gap: 16px; flex: 1; }
.box { padding: 16px; gap: 16px; }
.m-ic { width: 40px; height: 40px; border-radius: 20px; background: var(--brand-tint-strong); display: flex; align-items: center; justify-content: center; flex: none; }
.hr { height: 1px; background: var(--border); }
.pc { width: 42px; height: 42px; border-radius: 12px; background: var(--bg-subtle); display: flex; align-items: center; justify-content: center; }
.pc.cur { background: var(--bg-subtle); box-shadow: inset 0 0 0 1.5px var(--brand); }
.pc.err { background: var(--danger-tint); box-shadow: inset 0 0 0 1px var(--danger); }
.pd { width: 10px; height: 10px; border-radius: 5px; background: var(--text-primary); }
.caret { width: 2px; height: 18px; background: var(--brand-text); animation: blink 1s step-end infinite; }
@keyframes blink { 50% { opacity: 0; } }
.hint { height: 28px; padding: 0 10px; gap: 4px; border-radius: 999px; background: var(--bg-subtle); }
.ipt { height: 48px; padding: 0 14px; border-radius: 12px; background: var(--bg-subtle); }
.ipt:focus { background: var(--bg-subtle); box-shadow: inset 0 0 0 1.5px var(--brand); }
.ipt.err { background: var(--danger-tint); box-shadow: inset 0 0 0 1px var(--danger); }
.cok { color: var(--success); }
.tip { padding: 10px 12px; gap: 6px; border-radius: 12px; background: var(--bg-subtle); }
.bottom { position: sticky; bottom: 0; background: #fff; border-top: 1px solid var(--border); }
.bottom button.t14m { align-self: center; }
.lk { width: 56px; height: 56px; border-radius: 28px; background: var(--danger-tint); display: flex; align-items: center; justify-content: center; }
</style>
