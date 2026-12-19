<!-- 025 登录页「忘记密码？」→ 忘记密码流程（12-16 K4-357：合成一页，同线上一步完成）。/login/forgot?s=
     otp ②-7 一页：手机号（从登录页带过来，可改）+ 验证码（点了才发）+ 新密码 + 确认 / otpErr 验证码错误（000000 演示）/ filled 已填好
     done ②-9 重置成功：底部上滑弹框（12-17）→ 重新登录。原 ②-8 并到这一页 -->
<template>
  <div class="page">
    <StatusBar />
    <NavBar type="sub" :title="t('忘记密码')" @back="$router.back()" @refresh="toast(t('已刷新'))" @close="$router.push('/login')" />
    <div class="content col">
      <div class="col" style="gap:4px;margin-top:8px"><span class="t20b">{{ t('忘记密码') }}</span><span class="t14 c2">{{ t('用注册手机号收验证码，设置新的登录密码') }}</span></div>
      <div class="card box col">
        <div class="fg"><span class="t12m c2">{{ t('手机号') }}</span>
        <label class="pw row"><img :src="flag" alt="" style="width:22px;height:16px;flex:none" /><span class="t14m">+91</span><span style="width:1px;height:18px;background:var(--border);flex:none" /><input v-model="phone" class="grow inp" inputmode="numeric" maxlength="11" :placeholder="t('请输入注册手机号')" @input="phone = fp(phone)" /></label>
        </div><div class="fg"><span class="t12m c2">{{ t('短信验证码') }}</span>
        <label class="pw row" :class="{ err }"><input v-model="code" class="grow inp" inputmode="numeric" maxlength="6" :placeholder="t('请输入 {n} 位验证码', 6)" @input="code = code.replace(/\D/g, ''); err = false" />
          <button class="t12m nowrap" :class="left > 0 || !phoneOk ? 'c3' : 'cbt'" @click.prevent="send">{{ left > 0 ? t('重新发送（{n}s）', left) : sent ? t('重新发送') : t('发送验证码') }}</button></label>
        <span v-if="err" class="t12 cdanger">{{ t('验证码错误，请重新输入') }}</span></div>
        <div class="row" style="justify-content:flex-end"><button class="t12m cbt" @click="$router.push('/helpCenter?s=guest')">{{ t('收不到验证码？联系客服') }}</button></div>
      </div>
      <div class="card box col">
        <div class="fg"><span class="t12m c2">{{ t('新密码') }}</span>
        <label class="pw row"><input v-model="pwd" :type="s1 ? 'text' : 'password'" class="grow inp" maxlength="32" /><button @click.prevent="s1 = !s1"><VIcon :name="s1 ? 'eye' : 'eye-off'" :size="20" color="#9EA4AC" /></button></label>
        <div class="row" style="gap:14px;margin-top:2px"><span v-for="r in rules" :key="r.k[0]" class="row t12" style="gap:4px;white-space:nowrap" :class="r.ok ? 'cok' : 'c3'"><VIcon name="check-circle" :size="14" />{{ t(...(r.k as [string, number?])) }}</span></div>
        </div><div class="fg"><span class="t12m c2">{{ t('确认新密码') }}</span>
        <label class="pw row" :class="{ err: pwd2 && pwd2 !== pwd }"><input v-model="pwd2" :type="s2 ? 'text' : 'password'" class="grow inp" maxlength="32" :placeholder="t('再次输入新密码')" /><button @click.prevent="s2 = !s2"><VIcon :name="s2 ? 'eye' : 'eye-off'" :size="20" color="#9EA4AC" /></button></label>
        <span v-if="pwd2 && pwd2 !== pwd" class="t12 cdanger">{{ t('两次输入的密码不一致') }}</span></div>
      </div>
    </div>
    <div class="bottom"><div class="col" style="padding:12px 16px 28px;gap:8px"><span class="t12 c3 center">{{ t('修改成功后需要重新登录') }}</span>
      <VButton :variant="canOk ? 'primary' : 'disabled'" block :glow="canOk" @click="submit">{{ t('确认') }}</VButton></div></div>

    <ResultSheet :show="done" :title="t('登录密码已重置')" :desc="t('为了账户安全，请用新密码重新登录')" :btn="t('重新登录')" @primary="router.replace('/login')" />
  </div>
</template>

<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import flag from '@/assets/svg/flag-in.svg'
import StatusBar from '@/components/v11/StatusBar.vue'
import NavBar from '@/components/v11/NavBar.vue'
import VIcon from '@/components/v11/VIcon.vue'
import VButton from '@/components/v11/VButton.vue'
import ResultSheet from '@/components/v11/ResultSheet.vue'
import { t } from '@/proto/i18n'
import { toast } from '@/proto/store'

const router = useRouter()
const s = (useRoute().query.s as string) || 'otp'
const full = s === 'filled' || s === 'otpErr' || s === 'done'
const done = ref(s === 'done')
const fp = (v: string) => { const d = v.replace(/\D/g, '').slice(0, 10); return d.length > 5 ? `${d.slice(0, 5)} ${d.slice(5)}` : d }
const phone = ref('98765 43210')
const phoneOk = computed(() => phone.value.replace(/\D/g, '').length === 10)
const code = ref(s === 'otpErr' ? '000000' : full ? '482916' : '')
const err = ref(s === 'otpErr'); const sent = ref(full); const left = ref(full ? 52 : 0)
const send = () => { if (left.value > 0 || !phoneOk.value) return; sent.value = true; left.value = 60; toast(t('验证码已发送')) }
const timer = setInterval(() => { if (left.value > 0) left.value-- }, 1000)
onUnmounted(() => clearInterval(timer))
const pwd = ref(full ? 'arjun2026' : ''); const pwd2 = ref(full ? 'arjun2026' : '')
const s1 = ref(false); const s2 = ref(false)
const rules = computed(() => [
  { k: ['至少 {n} 位', 8], ok: pwd.value.length >= 8 },
  { k: ['含英文字母'], ok: /[A-Za-z]/.test(pwd.value) },
  { k: ['含数字'], ok: /\d/.test(pwd.value) },
])
const canOk = computed(() => phoneOk.value && sent.value && code.value.length === 6 && !err.value && rules.value.every((r) => r.ok) && pwd.value === pwd2.value)
const submit = () => { if (!canOk.value) return; if (code.value === '000000') { err.value = true; return } done.value = true }
</script>

<style scoped>
.page { min-height: 100vh; display: flex; flex-direction: column; }
.content { padding: 8px 16px 24px; gap: 16px; flex: 1; }
.box { padding: 16px; gap: 16px; }
.pw { height: 48px; padding: 0 14px; gap: 8px; border-radius: 12px; background: var(--bg-subtle); }
.pw.err { box-shadow: inset 0 0 0 1px var(--danger); background: var(--danger-tint); }
.inp { min-width: 0; height: 100%; background: transparent; border: 0; outline: 0; font-size: 14px; color: var(--text-primary); }
.inp::placeholder { color: var(--text-tertiary); font-size: 14px; }
.cok { color: var(--success); }
.center { text-align: center; }
.bottom { position: sticky; bottom: 0; background: #fff; border-top: 1px solid var(--border); z-index: 10; }
</style>
