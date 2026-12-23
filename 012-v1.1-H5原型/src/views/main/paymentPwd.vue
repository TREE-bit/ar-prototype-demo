<!-- 009 支付密码（Figma 009，一页填完：密码卡每行一个 4 位密码 + 提示语卡 + 按钮；点密码格弹页面内数字键盘）。/main/paymentPwd?s=
     设置：set ③-1 / mismatch ③-2 两次不一致 / setFilled ③-3 已填好 / setOk ③-4 设置成功
     修改（12-17 要先验证账号手机短信）：change ③-6 / smsErr ③-7b 验证码错误 / wrong ③-7 当前密码错误 / same ③-9 新旧相同 / locked ③-8 输错次数用完，当天不能再输（12-17 去掉短信重设） / changeOk ③-11 修改成功
     忘记：forgot ③-12 短信重设（卖出弹层 ③-14 / ③-15 同 003 ③x） -->
<template>
  <div class="page">
    <StatusBar />
    <NavBar type="sub" :title="t(TITLE[mode])" @back="$router.back()" @refresh="toast(t('已刷新'))" @close="$router.push('/main/securityCenter')" />

      <div class="content col">
        <div class="col" style="gap:4px;margin-top:8px"><span class="t20b">{{ t(TITLE[mode]) }}</span><span class="t14 c2">{{ SUB[mode]() }}</span></div>

        <!-- 密码卡：每个密码一行，标签左、4 格右 -->
        <div class="card col" style="padding:0 16px">
          <!-- 修改、忘记：先验证账号手机短信（6 位） -->
          <div v-if="needSms" class="pr col" @click="focus = 'sms'">
            <span class="t14m">{{ t('短信验证码') }}</span>
            <OtpInput :value="sms" :error="smsErr" />
            <span v-if="smsErr" class="row t12 cdanger" style="gap:4px"><VIcon name="alert" :size="14" />{{ t('验证码错误，请重新输入') }}</span>
            <div class="row"><span v-if="left > 0" class="t12 c3">{{ t('重新发送（{n}s）', left) }}</span><button v-else class="t12m cbt" @click.stop="left = 60; sms = ''; smsErr = false; focus = 'sms'; toast(t('验证码已重新发送'))">{{ t('重新发送') }}</button><span class="grow" /><button class="t12m cbt" @click.stop="toast(t('已打开 LiveChat'))">{{ t('收不到验证码？联系客服') }}</button></div>
          </div>
          <div v-for="(f, i) in fields" :key="f.k" class="pr col" :class="{ line: i || needSms }">
            <div class="row" style="gap:12px" @click="focus = f.k">
              <span class="t14m grow" :class="{ cdanger: err[f.k] }">{{ t(f.label) }}</span>
              <span v-for="j in 4" :key="j" class="pc" :class="{ cur: focus === f.k && j === val[f.k].length + 1, err: err[f.k] }">
                <i v-if="j <= val[f.k].length" class="pd" /><i v-else-if="focus === f.k && j === val[f.k].length + 1" class="caret" />
              </span>
            </div>
            <span v-if="err[f.k]" class="t12 cdanger" style="text-align:right">{{ err[f.k] }}</span>
            <div v-if="f.k === 'cur'" class="row" style="gap:8px">
              <span class="hint row t12 c2"><VIcon name="bulb" :size="14" color="#A87A00" />{{ t('提示语：{hint}', '猫的生日') }}</span>
              <span class="grow" /><button class="t12m cbt" @click.stop="go('forgot')">{{ t('忘记支付密码？') }}</button>
            </div>
          </div>
        </div>

        <!-- 提示语（12-11 二次确认 #18：必填、最多 10 字，跟线上后端） -->
        <div class="card box col" style="gap:6px">
          <span class="t12m c2">{{ t('提示语') }}</span>
          <input v-model="hint" class="ipt t14" maxlength="10" :placeholder="t('例如：{hint}', '猫的生日')" @focus="focus = ''" />
          <span class="t12 c3">{{ hint ? t('{n}/{n} · 输入旧密码、忘记密码时显示', hint.length, 10) : t('{n}/{n} · 忘记密码时显示，帮你回忆', hint.length, 10) }}</span>
        </div>
        <!-- 12-17 23:25：键盘弹起时按钮也显示，没填完置灰（同 Figma） -->
        <VButton :variant="full ? 'primary' : 'disabled'" block @click="submit">{{ t(BTN[mode]) }}</VButton>
      </div>
      <div v-if="focus" class="bottom"><NumKeypad @key="key" @del="del" /></div>

    <!-- 成功：底部上滑弹框（12-17，原来是整页）。③-4 已设置 / ③-11 已修改 / 已重设 -->
    <ResultSheet :show="ok" :title="mode === 'set' ? t('支付密码已设置') : mode === 'change' ? t('支付密码已修改') : t('支付密码已重设')" :desc="mode === 'set' ? t('添加收款账户、付款时需要输入') : t('下次添加收款账户、付款时用新密码')"
      :btn="mode === 'set' && secNext() ? (secNext() === 2 ? t('去实名认证') : t('去绑定邮箱')) : t('完成')" :link="mode === 'set' && secNext() ? t('稍后再说') : ''" @primary="mode === 'set' && secNext() ? router.replace(SEC[secNext() - 1].to) : leave()" @link="router.replace('/main')">
      <SecProgress v-if="mode === 'set'" style="padding:0" />
    </ResultSheet>
  </div>
</template>

<script setup lang="ts">
import { computed, onUnmounted, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import StatusBar from '@/components/v11/StatusBar.vue'
import NavBar from '@/components/v11/NavBar.vue'
import VIcon from '@/components/v11/VIcon.vue'
import VButton from '@/components/v11/VButton.vue'
import NumKeypad from '@/components/v11/NumKeypad.vue'
import OtpInput from '@/components/v11/OtpInput.vue'
import ResultSheet from '@/components/v11/ResultSheet.vue'
import SecProgress from '@/components/v11/SecProgress.vue'
import { t } from '@/proto/i18n'
import { toast } from '@/proto/store'
import { pinClear, pinFail, pinLock } from '@/proto/pinLock'
import { SEC, secNext, secSet, secStep } from '@/proto/security'

type Mode = 'set' | 'change' | 'forgot'
const route = useRoute(); const router = useRouter()
const s = (route.query.s as string) || 'set'
const MODE_OF: Record<string, Mode> = { set: 'set', mismatch: 'set', setFilled: 'set', setOk: 'set', change: 'change', wrong: 'change', same: 'change', smsErr: 'change', locked: 'change', changeOk: 'change', forgot: 'forgot', forgotOk: 'forgot' }
const mode = ref<Mode>(MODE_OF[s] || 'set')
const TITLE = { set: '设置支付密码', change: '修改支付密码', forgot: '重设支付密码' }
const BTN = { set: '确认设置', change: '确认修改', forgot: '确认重设' }
const SUB = { set: () => t('{n} 位数字，添加收款账户、付款时需要输入', 4), change: () => t('验证码已发送至注册手机号 +{n} ****{n}', 91, 3210), forgot: () => t('验证码已发送至注册手机号 +{n} ****{n}', 91, 3210) }
const needSms = computed(() => mode.value !== 'set') // 12-17：修改也要验证账号手机短信
const fields = computed(() => mode.value === 'set'
  ? [{ k: 'n1', label: '支付密码' }, { k: 'n2', label: '确认支付密码' }]
  : [...(mode.value === 'change' ? [{ k: 'cur', label: '当前支付密码' }] : []), { k: 'n1', label: '新支付密码' }, { k: 'n2', label: '确认新密码' }])
const val = reactive<Record<string, string>>({ cur: '', n1: '', n2: '' })
const err = reactive<Record<string, string>>({ cur: '', n1: '', n2: '' })
const sms = ref(''); const hint = ref(''); const ok = ref(false)
const smsErr = ref(false)
const focus = ref<string>(needSms.value ? 'sms' : fields.value[0].k)
const left = ref(52)
const timer = window.setInterval(() => { if (left.value > 0) left.value-- }, 1000)
onUnmounted(() => clearInterval(timer))

const order = computed(() => [...(needSms.value ? ['sms'] : []), ...fields.value.map((f) => f.k)])
const next = () => { const i = order.value.indexOf(focus.value); const n = order.value.slice(i + 1).find((k) => (k === 'sms' ? sms.value.length < 6 : val[k].length < 4)); focus.value = n || '' }
// 4 位输满自动进入下一格；确认行实时比对
const key = (k: string) => {
  if (focus.value === 'sms') { if (smsErr.value) { sms.value = ''; smsErr.value = false } if (sms.value.length < 6) sms.value += k; if (sms.value.length === 6) next(); return }
  const f = focus.value; if (!f || val[f].length >= 4) return
  val[f] += k; err[f] = ''
  if (val[f].length === 4) {
    if (f === 'n2' && val.n2 !== val.n1) { err.n2 = t('两次输入不一致，请重新输入'); val.n2 = ''; return }
    next()
  }
}
const del = () => { const f = focus.value; if (f === 'sms') { sms.value = sms.value.slice(0, -1); smsErr.value = false } else if (f) val[f] = val[f].slice(0, -1) }
const full = computed(() => fields.value.every((f) => val[f.k].length === 4) && (!needSms.value || (sms.value.length === 6 && !smsErr.value)) && !!hint.value.trim()) // 12-11 #18：提示语必填
// 提交后由后台校验：当前密码错误（原型 0000 演示）、新旧相同
const submit = () => {
  if (!full.value) return
  if (mode.value === 'change' && val.cur === '0000') {
    val.cur = ''; focus.value = ''; const left = pinFail() // 次数用完 → 弹 ③-8（App.vue 里的全局弹框）
    err.cur = left ? t('支付密码错误，还可以输入 {n} 次', left) : ''; return
  }
  if (needSms.value && sms.value === '000000') { smsErr.value = true; return } // 验证码 000000 演示错误
  if (mode.value === 'change' && val.n1 === val.cur) { err.n1 = t('新密码不能和当前密码相同'); val.n1 = ''; val.n2 = ''; return }
  ok.value = true; if (mode.value === 'set') secStep(1); else pinClear()
}
// 完成：回到进来的那一页（账户安全 / 输支付密码的弹层所在页）
const leave = () => (window.history.state?.back ? router.back() : router.replace('/main/securityCenter'))
const go = (m: Mode) => { mode.value = m; Object.assign(val, { cur: '', n1: '', n2: '' }); Object.assign(err, { cur: '', n1: '', n2: '' }); sms.value = ''; smsErr.value = false; focus.value = m !== 'set' ? 'sms' : fields.value[0].k; router.replace(`/main/paymentPwd?s=${m}`) }

const init: Record<string, () => void> = {
  set: () => { if (route.query.s) val.n1 = '12' }, // 从「去设置」走进来是空的，只有状态面板看「填写中」才预填
  mismatch: () => { val.n1 = '1234'; err.n2 = t('两次输入不一致，请重新输入'); focus.value = 'n2' },
  setFilled: () => { val.n1 = '1234'; val.n2 = '1234'; hint.value = '猫的生日'; focus.value = '' },
  setOk: () => { val.n1 = '1234'; val.n2 = '1234'; hint.value = '猫的生日'; focus.value = ''; ok.value = true; secSet(1) },
  change: () => { if (!route.query.s || route.query.from) return; sms.value = '482916'; val.cur = '1234'; val.n1 = '56'; hint.value = '猫的生日'; focus.value = 'n1' },
  smsErr: () => { sms.value = '482016'; smsErr.value = true; val.cur = '1234'; val.n1 = '5678'; val.n2 = '5678'; hint.value = '猫的生日'; focus.value = 'sms' },
  wrong: () => { sms.value = '482916'; pinLock.n = 1; err.cur = t('支付密码错误，还可以输入 {n} 次', 2); val.n1 = '5678'; val.n2 = '5678'; hint.value = '猫的生日'; focus.value = '' },
  same: () => { sms.value = '482916'; val.cur = '1234'; err.n1 = t('新密码不能和当前密码相同'); hint.value = '猫的生日'; focus.value = '' },
  locked: () => { sms.value = '482916'; val.cur = '1234'; val.n1 = '5678'; val.n2 = '5678'; hint.value = '猫的生日'; focus.value = ''; Object.assign(pinLock, { n: 3, on: true, show: true }) },
  changeOk: () => { sms.value = '482916'; val.cur = '1234'; val.n1 = '5678'; val.n2 = '5678'; hint.value = '猫的生日'; focus.value = ''; ok.value = true },
  forgot: () => { sms.value = '482916'; focus.value = 'n1' },
  forgotOk: () => { sms.value = '482916'; val.n1 = '5678'; val.n2 = '5678'; hint.value = '猫的生日'; focus.value = ''; ok.value = true },
}
init[s]?.()
</script>

<style scoped>
.page { min-height: 100vh; display: flex; flex-direction: column; }
.content { padding: 8px 16px 24px; gap: 16px; flex: 1; }
.box { padding: 16px; gap: 12px; }
.pr { padding: 16px 0; gap: 8px; }
.line { border-top: 1px solid var(--border); }
.pc { width: 42px; height: 42px; border-radius: 12px; background: var(--bg-subtle); display: flex; align-items: center; justify-content: center; }
.pc.cur { background: var(--bg-subtle); box-shadow: inset 0 0 0 1.5px var(--brand); }
.pc.err { background: var(--danger-tint); box-shadow: inset 0 0 0 1px var(--danger); }
.pd { width: 10px; height: 10px; border-radius: 5px; background: var(--text-primary); }
.caret { width: 2px; height: 18px; background: var(--brand-text); animation: blink 1s step-end infinite; }
@keyframes blink { 50% { opacity: 0; } }
.hint { height: 32px; padding: 0 12px; gap: 6px; border-radius: 12px; background: var(--bg-subtle); }
.ipt { height: 48px; padding: 0 14px; border-radius: 12px; background: var(--bg-subtle); }
.ipt:focus { background: var(--bg-subtle); box-shadow: inset 0 0 0 1.5px var(--brand); }
.bottom { position: sticky; bottom: 0; background: var(--bg-canvas); }
</style>
