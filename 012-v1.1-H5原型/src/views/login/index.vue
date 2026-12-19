<!-- 025 登录 / 注册（Figma 025 ⑲-1 ~ ⑲-4、⑲-6）。白色底，输入框直接放在页面上。
     /login?s=  login ⑲-1 / wrong ⑲-2 手机号或密码错误 / lang ⑲-6 切换语言 / logout 从「退出登录」过来（Toast）
     /register?s= reg ⑲-8 填写中（12-11：验证码 / 邀请码开关都开 + 协议勾选）/ regOff 后台两个开关都关 / noAgree 没勾协议 / invite ⑲-4 从邀请链接打开（邀请码带入并锁定）/ codeErr 验证码错误
     原型：登录密码 00000000 演示错误，验证码 000000 演示错误，其他按成功处理 -->
<template>
  <div class="page">
    <StatusBar />
    <div class="top row" :class="{ lg1: !reg }">
      <img :src="logo" class="logo" alt="AR Wallet" />
      <span class="grow" />
      <button class="lg row t12m" @click="sheet = 'lang'"><VIcon name="g-globe" :size="16" />{{ LANGS.find((l) => l.k === proto.lang)!.name }}<VIcon name="chevron-down" :size="14" /></button>
    </div>

    <div class="content col">
      <div class="col" style="gap:4px"><span class="t22b">{{ reg ? t('注册') : t('登录') }}</span><span class="t14 c2">{{ reg ? t('注册后用手机号和登录密码登录') : t('用手机号和登录密码登录') }}</span></div>

      <div class="fd col">
        <span class="t12m c2">{{ t('手机号') }}</span>
        <label class="ip row">
          <img :src="flag" class="flag" alt="" /><span class="t14m">+91</span><span class="sep" />
          <input v-model="phone" class="grow inp num" inputmode="numeric" :placeholder="t('输入手机号')" @input="fmtPhone" />
        </label>
      </div>

      <!-- 12-11 二次确认 #25（K-Q26）：短信验证码、邀请码必填都按后台开关（getRegConfig），跟线上；regOff = 两个开关都关 -->
      <div v-if="reg && smsOn" class="fd col">
        <span class="t12m c2">{{ t('短信验证码') }}</span>
        <label class="ip row" :class="{ err: codeErr }">
          <input v-model="code" class="grow inp num" inputmode="numeric" maxlength="6" :placeholder="t('{n} 位验证码', 6)" @input="code = code.replace(/\D/g, ''); codeErr = false" />
          <span v-if="left > 0" class="t12 cbt">{{ t('重新发送（{n}s）', left) }}</span>
          <button v-else class="t12m cbt" @click.prevent="send">{{ t('发送验证码') }}</button>
        </label>
        <span v-if="codeErr" class="t12 cdanger">{{ t('验证码错误，请重新输入') }}</span>
      </div>

      <div class="fd col">
        <span class="t12m c2">{{ t('登录密码') }}</span>
        <label class="ip row" :class="{ err: pwdErr }">
          <input v-model="pwd" :type="show ? 'text' : 'password'" class="grow inp" maxlength="32" :placeholder="reg ? t('{n}–{n} 位，含字母和数字', 8, 32) : t('输入登录密码')" @input="pwdErr = false" />
          <button @click.prevent="show = !show"><VIcon :name="show ? 'eye' : 'eye-off'" :size="20" color="#9EA4AC" /></button>
        </label>
        <span v-if="pwdErr" class="t12 cdanger">{{ t('手机号或登录密码不对，请重新输入') }}</span>
        <div v-if="reg" class="row" style="gap:14px;margin-top:2px">
          <span v-for="r in rules" :key="r.k[0]" class="row t12" style="gap:4px;white-space:nowrap" :class="r.ok ? 'cok' : 'c3'"><VIcon name="check-circle" :size="14" />{{ t(...(r.k as [string, number?])) }}</span>
        </div>
        <button v-else class="t12m cbt" style="align-self:flex-end;height:28px" @click="go('/login/forgot')">{{ t('忘记密码？') }}</button>
      </div>

      <!-- 12-11（G #22）：注册补「确认密码」，两次一致 -->
      <div v-if="reg" class="fd col">
        <span class="t12m c2">{{ t('确认密码') }}</span>
        <label class="ip row" :class="{ err: pwd2 && pwd2 !== pwd }">
          <input v-model="pwd2" :type="show ? 'text' : 'password'" class="grow inp" maxlength="32" :placeholder="t('再输一次登录密码')" />
        </label>
        <span v-if="pwd2 && pwd2 !== pwd" class="t12 cdanger">{{ t('两次密码不一致') }}</span>
      </div>

      <div v-if="reg" class="fd col">
        <span class="t12m c2">{{ invRequired ? t('邀请码') : t('邀请码（选填）') }}</span>
        <label class="ip row" :class="{ lock: fromLink }"><input v-model="inv" class="grow inp num" maxlength="12" :readonly="fromLink" :placeholder="t('填写好友的邀请码')" /><VIcon v-if="fromLink" name="lock" :size="16" color="#9EA4AC" /></label>
        <span v-if="fromLink" class="t12 c3">{{ t('来自好友的邀请链接，已自动填好') }}</span>
      </div>

      <!-- 12-15 同线上：人机验证无感，不放校验框；接口返回 10006 才弹 Cloudflare 验证 -->
    </div>

    <div class="bottom col">
      <!-- 12-11 二次确认 #26（K-Q27）：注册保留协议勾选框，不勾不能注册（找回密码不要） -->
      <button v-if="reg" class="agree row t12 c3" @click="agree = !agree"><span class="cb sm" :class="{ on: agree }"><VIcon v-if="agree" name="check" :size="12" color="#1F2630" /></span><span>{{ t('我已阅读并同意') }}<b class="cbt">{{ t('《用户协议》') }}</b>{{ t('和') }}<b class="cbt">{{ t('《隐私政策》') }}</b></span></button>
      <span v-else class="t12 c3 center">{{ t('还没有账号？') }}<button class="t12m cbt" @click="go('/register')">{{ t('去注册') }}</button></span>
      <VButton :variant="ok ? 'primary' : 'disabled'" block :glow="ok" @click="ok && submit()">{{ reg ? t('注册') : t('登录') }}</VButton>
      <span v-if="reg" class="t12 c3 center">{{ t('已有账号？') }}<button class="t12m cbt" @click="go('/login')">{{ t('去登录') }}</button></span>
      <span v-else class="t12 c3 center">{{ t('遇到问题？') }}<button class="t12m cbt" @click="go('/helpCenter?s=guest')">{{ t('客服中心 ›') }}</button></span>
    </div>

    <!-- ⑲-6 切换语言（同 004 ⑥e） -->
    <BottomSheet :show="sheet === 'lang'" handle :closable="false" pad="10px 20px 28px" :gap="16" @close="sheet = ''">
      <div class="col" style="gap:2px;flex:none;align-items:center"><span class="t16b">{{ t('切换语言') }}</span><span class="t12 c2">{{ t('选择后立即生效') }}</span></div>
      <button v-for="l in LANGS" :key="l.k" class="lo row" :class="{ on: proto.lang === l.k }" @click="proto.lang = l.k; sheet = ''">
        <span class="t14m grow" style="text-align:left">{{ l.name }}</span><VIcon v-if="proto.lang === l.k" name="check" :size="20" color="#A87A00" />
      </button>
      <button class="t14m c2" style="height:32px;flex:none" @click="sheet = ''">{{ t('取消') }}</button>
    </BottomSheet>
  </div>
</template>

<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import StatusBar from '@/components/v11/StatusBar.vue'
import VIcon from '@/components/v11/VIcon.vue'
import VButton from '@/components/v11/VButton.vue'
import BottomSheet from '@/components/v11/BottomSheet.vue'
import logo from '@/assets/svg/logo.svg'
import flag from '@/assets/svg/flag-in.svg'
import { t } from '@/proto/i18n'
import { proto, toast } from '@/proto/store'

const route = useRoute(); const router = useRouter()
const reg = route.path === '/register'
const s = (route.query.s as string) || (reg ? 'reg' : 'login')
const go = (p: string) => router.push(p)
const LANGS = [{ k: 'zh' as const, name: '中文' }, { k: 'en' as const, name: 'English' }, { k: 'hi' as const, name: 'हिन्दी' }]
const sheet = ref(s === 'lang' ? 'lang' : '')
if (s === 'logout') setTimeout(() => toast(t('已退出登录')), 300)

const fill = !reg || s !== 'invite'
const phone = ref(fill ? '98765 43210' : '')
const code = ref(reg && fill ? (s === 'codeErr' ? '000000' : '482916') : '')
const pwd = ref(fill ? (s === 'wrong' ? '00000000' : 'arjun2026') : '')
const inv = ref(s === 'invite' || (reg && fill && s !== 'regOff') ? 'ARBN1JU' : '')
const fromLink = s === 'invite'
const show = ref(false)
const pwdErr = ref(s === 'wrong')
const codeErr = ref(s === 'codeErr')

const fmtPhone = () => { const d = phone.value.replace(/\D/g, '').slice(0, 10); phone.value = d.length > 5 ? `${d.slice(0, 5)} ${d.slice(5)}` : d }
const left = ref(reg && fill ? 52 : 0)
const timer = setInterval(() => { if (left.value > 0) left.value-- }, 1000)
onUnmounted(() => clearInterval(timer))
const send = () => { if (phone.value.replace(/\D/g, '').length !== 10) { toast(t('请输入 {n} 位号码', 10), false); return } left.value = 60; toast(t('验证码已发送')) }

const rules = computed(() => [
  { k: ['至少 {n} 位', 8], ok: pwd.value.length >= 8 },
  { k: ['含英文字母'], ok: /[A-Za-z]/.test(pwd.value) },
  { k: ['含数字'], ok: /\d/.test(pwd.value) },
])
const pwd2 = ref(fill && reg ? pwd.value : '')
// 12-15：人机验证无感，不再用表单校验框
const smsOn = s !== 'regOff'; const invRequired = s !== 'regOff'
const agree = ref(fill && s !== 'noAgree')
const ok = computed(() => phone.value.replace(/\D/g, '').length === 10 && (reg ? (!smsOn || code.value.length === 6) && rules.value.every((r) => r.ok) && pwd2.value === pwd.value && (!invRequired || !!inv.value) && agree.value : pwd.value.length > 0))
function submit() {
  if (reg) {
    if (code.value === '000000') { codeErr.value = true; return }
    toast(t('注册成功')); go('/home'); return
  }
  if (pwd.value === '00000000') { pwdErr.value = true; return }
  toast(t('登录成功')); go('/home')
}
</script>

<style scoped>
.page { min-height: 100vh; display: flex; flex-direction: column; background: #fff; }
.top { height: 68px; padding: 28px 16px 0; }
.top.lg1 { height: 88px; padding-top: 28px; }
.logo { width: 104px; height: 19px; }
.lg { height: 32px; padding: 0 10px; gap: 4px; border-radius: 999px; background: var(--bg-subtle); box-shadow: inset 0 0 0 1px var(--border); }
.content { padding: 28px 16px 24px; gap: 16px; flex: 1; }
.t22b { font-size: 20px; line-height: 28px; font-weight: 700; }
.fd { gap: 6px; }
.ip { height: 48px; padding: 0 14px; gap: 8px; border-radius: 12px; background: var(--bg-subtle); cursor: text; }
.ip:focus-within { background: var(--bg-subtle); box-shadow: inset 0 0 0 1.5px var(--brand); }
.ip.err { box-shadow: inset 0 0 0 1px var(--danger); background: var(--danger-tint); }
.flag { width: 22px; height: 16px; flex: none; }
.sep { width: 1px; height: 18px; background: var(--border); flex: none; margin: 0 4px; }
.inp { min-width: 0; height: 100%; background: transparent; border: 0; outline: 0; font-size: 14px; color: var(--text-primary); }
.inp.num { font-family: var(--font-num); }
.inp::placeholder { color: var(--text-tertiary); font-family: var(--font-zh); font-size: 14px; }
.cok { color: var(--success); }
.center { text-align: center; }
.bottom { position: sticky; bottom: 0; background: #fff; border-top: 1px solid var(--border); padding: 12px 16px 28px; gap: 8px; z-index: 10; }
.lo { height: 52px; padding: 0 16px; border-radius: 12px; box-shadow: inset 0 0 0 1px var(--border); flex: none; }
.lo + .lo { margin-top: -8px; }
.lo.on { background: var(--brand-tint); box-shadow: inset 0 0 0 1.5px var(--brand); }
.cf { height: 64px; padding: 0 16px; gap: 12px; border-radius: 12px; background: var(--bg-canvas); box-shadow: inset 0 0 0 1px var(--border); }
.cb { width: 24px; height: 24px; border-radius: 6px; box-shadow: inset 0 0 0 2px var(--text-on-hero-2); background: #fff; display: flex; align-items: center; justify-content: center; flex: none; }
.cb.on { background: var(--sell); box-shadow: none; }
.cb.sm { width: 16px; height: 16px; }
.agree { gap: 6px; justify-content: center; align-self: stretch; }
.agree .cb.on { background: var(--brand); box-shadow: none; } /* 同 Figma ⑲-8：金底深色勾 */
.agree .cbt { margin: 0 3px; }
.lock { opacity: .8; }
.cfl { font-family: var(--font-num); font-size: 11px; line-height: 14px; color: #F48120; }
</style>
