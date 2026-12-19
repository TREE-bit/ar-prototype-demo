<!-- 008 重置登录密码（12-15 改同线上：只需 1 次短信验证，不验支付密码）。/main/resetPwd?s=
     fill ②-10 短信验证 · 填写中 / smsErr ②-11 验证码错误 / pwd ②-12 设新密码 / done ②-9b 重置成功（底部弹框，12-17）
     线上：安全中心 → 安全验证（验证码发注册手机）→ 设新密码（signUp/resetPwd 带验证码）→ 重新登录 -->
<template>
  <div class="page">
    <StatusBar />
    <NavBar type="sub" :title="t('重置密码')" @back="$router.back()" @refresh="toast(t('已刷新'))" @close="$router.push('/main/securityCenter')" />

      <div class="content col">
        <div class="col" style="gap:4px;margin-top:8px"><span class="t20b">{{ t('重置密码') }}</span><span class="t14 c2">{{ step === 1 ? t('先验证注册手机号，再设置新登录密码') : t('设置新登录密码') }}</span></div>

        <!-- 第 1 步：短信验证（同线上，只验 1 次） -->
        <div v-if="step === 1" class="card box col">
          <span class="t12 c2 center">{{ t('验证码已发送至注册手机号 +{n} ****{n}', 91, 3210) }}</span>
          <OtpInput style="justify-content:center" :value="code" :error="codeErr" />
          <span v-if="codeErr" class="t12 cdanger">{{ t('验证码错误或已过期，请重新输入') }}</span>
          <div class="row"><span class="t12 c3">{{ t('重新发送（{n}s）', left) }}</span><span class="grow" /><button class="t12m cbt" @click="$router.push('/helpCenter')">{{ t('收不到验证码？联系客服') }}</button></div>
        </div>

        <!-- 第 2 步：新密码 -->
        <template v-else>
          <div class="card box col">
            <div class="row" style="gap:8px"><span class="t14m grow">{{ t('身份验证') }}</span><VTag tone="success">{{ t('已通过短信验证') }}</VTag></div>
          </div>
          <div class="card box col" style="gap:16px">
            <div class="fg"><span class="t12m c2">{{ t('新密码') }}</span>
            <label class="pw row"><input v-model="pwd" :type="show1 ? 'text' : 'password'" class="t14 grow" maxlength="32" /><button @click.prevent="show1 = !show1"><VIcon :name="show1 ? 'eye' : 'eye-off'" :size="20" color="#9EA4AC" /></button></label>
            <div class="row" style="gap:14px;margin-top:2px">
              <span v-for="r in rules" :key="r.k[0]" class="row t12" style="gap:4px" :class="r.ok ? 'cok' : 'c3'"><VIcon name="check-circle" :size="14" />{{ t(...(r.k as [string, number?])) }}</span>
            </div>
            </div><div class="fg"><span class="t12m c2">{{ t('确认新密码') }}</span>
            <label class="pw row" :class="{ err: pwd2 && pwd2 !== pwd }"><input v-model="pwd2" :type="show2 ? 'text' : 'password'" class="t14 grow" maxlength="32" :placeholder="t('再次输入新密码')" /><button @click.prevent="show2 = !show2"><VIcon :name="show2 ? 'eye' : 'eye-off'" :size="20" color="#9EA4AC" /></button></label>
            <span v-if="pwd2 && pwd2 !== pwd" class="t12 cdanger">{{ t('两次输入的密码不一致') }}</span></div>
          </div>
          <div class="tip row t12 c2"><VIcon name="lock" :size="14" />{{ t('重置成功后需要重新登录') }}</div>
        </template>
      </div>

      <div class="bottom">
        <template v-if="step === 1">
          <div style="padding:12px 16px 8px"><VButton :variant="code.length === 6 ? 'primary' : 'disabled'" block @click="next">{{ t('下一步') }}</VButton></div>
          <NumKeypad @key="code.length < 6 && (code += $event, codeErr = false)" @del="code = code.slice(0, -1)" />
        </template>
        <div v-else style="padding:12px 16px 28px"><VButton :variant="canSubmit ? 'primary' : 'disabled'" block @click="submit">{{ t('确认重置') }}</VButton></div>
      </div>

    <!-- ②-9b 重置成功：底部上滑弹框（12-17） -->
    <ResultSheet :show="done" :title="t('登录密码已重置')" :desc="t('为了账户安全，请用新密码重新登录')" :btn="t('重新登录')" @primary="$router.replace('/login')" />
  </div>
</template>

<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import StatusBar from '@/components/v11/StatusBar.vue'
import NavBar from '@/components/v11/NavBar.vue'
import VIcon from '@/components/v11/VIcon.vue'
import VTag from '@/components/v11/VTag.vue'
import VButton from '@/components/v11/VButton.vue'
import NumKeypad from '@/components/v11/NumKeypad.vue'
import ResultSheet from '@/components/v11/ResultSheet.vue'
import OtpInput from '@/components/v11/OtpInput.vue'
import { t } from '@/proto/i18n'
import { toast } from '@/proto/store'

const s = (useRoute().query.s as string) || 'fill'
const step = ref(s === 'pwd' || s === 'done' ? 2 : 1); const done = ref(s === 'done')
const code = ref(s === 'fill' ? '4829' : s === 'smsErr' ? '000000' : ''); const codeErr = ref(s === 'smsErr')
const pwd = ref(s === 'pwd' ? 'abc12' : s === 'done' ? 'arjun2026' : ''); const pwd2 = ref(s === 'done' ? 'arjun2026' : ''); const show1 = ref(false); const show2 = ref(false)
const left = ref(52)
const timer = window.setInterval(() => { if (left.value > 0) left.value-- }, 1000)
onUnmounted(() => clearInterval(timer))
// 登录密码规则：8–32 位、至少 1 个字母和 1 个数字
const rules = computed(() => [
  { k: ['至少 {n} 位', 8], ok: pwd.value.length >= 8 },
  { k: ['含英文字母'], ok: /[a-zA-Z]/.test(pwd.value) },
  { k: ['含数字'], ok: /\d/.test(pwd.value) },
])
// 原型：验证码 000000 演示错误
const next = () => { if (code.value.length < 6) return; if (code.value === '000000') { codeErr.value = true; code.value = ''; return } step.value = 2; toast(t('短信验证通过')) }
const canSubmit = computed(() => rules.value.every((r) => r.ok) && pwd.value === pwd2.value)
const submit = () => { if (canSubmit.value) done.value = true }
</script>

<style scoped>
.page { min-height: 100vh; display: flex; flex-direction: column; }
.content { padding: 8px 16px 24px; gap: 16px; flex: 1; }
.box { padding: 16px; gap: 12px; }
.pc { width: 42px; height: 42px; border-radius: 12px; background: var(--bg-subtle); display: flex; align-items: center; justify-content: center; }
.pc.cur { background: var(--bg-subtle); box-shadow: inset 0 0 0 1.5px var(--brand); }
.pc.err { background: var(--danger-tint); box-shadow: inset 0 0 0 1px var(--danger); }
.pd { width: 10px; height: 10px; border-radius: 5px; background: var(--text-primary); }
.caret { width: 2px; height: 18px; background: var(--brand-text); animation: blink 1s step-end infinite; }
@keyframes blink { 50% { opacity: 0; } }
.hint { height: 28px; padding: 0 10px; gap: 4px; border-radius: 999px; background: var(--bg-subtle); }
.pw { height: 48px; padding: 0 14px; gap: 8px; border-radius: 12px; background: var(--bg-subtle); }
.pw:focus-within { background: var(--bg-subtle); box-shadow: inset 0 0 0 1.5px var(--brand); }
.pw.err { background: var(--danger-tint); box-shadow: inset 0 0 0 1px var(--danger); }
.cok { color: var(--success); }
.tip { padding: 10px 12px; gap: 6px; border-radius: 12px; background: var(--bg-subtle); }
.bottom { position: sticky; bottom: 0; background: var(--bg-canvas); }
.lk { width: 56px; height: 56px; border-radius: 28px; background: var(--danger-tint); display: flex; align-items: center; justify-content: center; }
</style>
