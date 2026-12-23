<!-- 连接收款账户（OTP）：自动发短信，页面内键盘，填满 6 位自动连接。000000 / 888888 / 999999 演示验证码错误 / 过期 / 没连上（proto/otpErr.ts）；?s=xxxSendFail / xxxErr / xxxExp / xxxVerFail 直接看对应样子（12-17）
     12-12（K 复核 D08）：pass = moneyview / slice 时，验证码下面多一项 4 位 Passcode / PIN（同 021 ⑮-21），两项都填满才连接 -->
<template>
  <BottomSheet :show="show" :closable="false" :mask-close="false" pad="20px 0 0" @close="$emit('close')">
    <div class="col" style="gap:12px;padding:0 16px 8px">
      <div class="row" style="gap:8px;height:24px"><span class="t16b grow" :class="{ ct: center }">{{ title || t('连接收款账户') }}</span><button @click="$emit('close')"><VIcon name="close" :size="20" color="#9EA4AC" /></button></div>
      <div :class="center ? 't12 c2 center' : 't14 c2'">{{ sendFail && upi ? t('{upi} 已断连。点「重新发送」，收到验证码后填满 {n} 位自动连接。', upi, 6) : desc }}</div>
      <div v-if="tip" class="rs row t12m"><VIcon name="refresh" :size="14" /><span class="grow">{{ tip }}</span></div>
      <OtpInput :style="center ? 'justify-content:center' : ''" :value="code" :error="!!err && red && !sendFail" :disabled="sendFail" />
      <div v-if="err" class="row t12 cdanger" style="gap:4px"><VIcon name="alert" :size="14" />{{ err }}</div>
      <template v-if="pass">
        <span class="t14 c3">{{ pass === 'slice' ? t('请输入 Slice PIN 码（{n} 位数字）', 4) : t('请输入 MoneyView Passcode（{n} 位数字）', 4) }}</span>
        <div class="pw row" :class="{ on: code.length === 6 }"><span v-for="i in 4" :key="i" class="pc n22" :class="{ cur: i === pw.length + 1 }">{{ pw[i - 1] || '' }}</span></div>
      </template>
      <!-- 12-16（K1-013）：进页自动弹的重连不自动发短信，点这个按钮才发 -->
      <VButton v-if="unsent" block :glow="false" @click="sendFirst">{{ t('发送验证码') }}</VButton>
      <div v-else class="row t12 c3" :class="{ cc: center }" style="gap:4px">
        <span>{{ t('没收到短信？') }}</span>
        <span v-if="left > 0" class="t12m">{{ t('重新发送（{n}s）', left) }}</span>
        <button v-else class="t12m cbt" @click="resend">{{ t('重新发送') }}</button>
      </div>
    </div>
    <NumKeypad @key="key" @del="pass && pw ? (pw = pw.slice(0, -1)) : (code = code.slice(0, -1), err = '')" />
  </BottomSheet>
</template>
<script setup lang="ts">
import { computed, onUnmounted, ref, watch } from 'vue'
import BottomSheet from './BottomSheet.vue'
import VIcon from './VIcon.vue'
import OtpInput from './OtpInput.vue'
import VButton from './VButton.vue'
import NumKeypad from './NumKeypad.vue'
import { useRoute } from 'vue-router'
import { t } from '@/proto/i18n'
import { OTP_FAIL, otpFail } from '@/proto/otpErr'
import { toast } from '@/proto/store'
const props = withDefaults(defineProps<{ show: boolean; title?: string; desc: string; init?: string; initErr?: string; initLeft?: number; pass?: '' | 'moneyview' | 'slice'; initPass?: string; unsent?: boolean; late?: boolean; center?: boolean; tip?: string }>(), { init: '', initErr: '', initLeft: 60, pass: '', initPass: '', unsent: false, late: false, center: false, tip: '' })
const emit = defineEmits<{ close: []; done: []; sent: []; code: [c: string] }>()
const code = ref(props.init); const err = ref(props.initErr); const left = ref(props.initLeft); const pw = ref(props.initPass)
const sendFail = ref(false)
const red = computed(() => err.value !== t(OTP_FAIL['888888'].text)) // 过期时格子不变红
const upi = computed(() => props.desc.match(/[\w.*]+@\w+/)?.[0] || '') // 短信没发出去时，说明里不能写「已发到…」
// 短信发送失败：没有验证码可填，直接可以点「重新发送」；校验失败的 3 种看 proto/otpErr.ts
const SEND = '短信发送失败，请重新发送'
const DEMO: Record<string, string> = { SendFail: 'send', Err: '000000', Exp: '888888', VerFail: '999999' }
const demo = DEMO[String(useRoute().query.s).match(/(SendFail|VerFail|Err|Exp)$/)?.[1] || ''] || ''
let demoDone = false
let timer = 0
const start = (n: number) => { left.value = n; clearInterval(timer); timer = window.setInterval(() => { if (left.value > 0) left.value-- }, 1000) }
watch(() => props.show, (v) => { if (v) { code.value = props.init; err.value = props.initErr; pw.value = props.initPass; sendFail.value = false; start(props.initLeft); if (demo && !demoDone && !props.initErr && !props.late) { demoDone = true; fail(demo) } } else clearInterval(timer) }, { immediate: true })
onUnmounted(() => clearInterval(timer))
// 用函数声明：上面的 watch 打开时就会用到
function fail(k: string) { sendFail.value = k === 'send'; const f = otpFail(k); code.value = k === 'send' ? '' : code.value.length === 6 ? code.value : '482916'; err.value = t(f ? f.text : SEND); if (!f || f.resend) left.value = 0; else if (!left.value) left.value = 48 }
const sendFirst = () => { start(60); emit('sent'); toast(t('验证码已发送')) }
const resend = () => { start(59); code.value = ''; err.value = ''; sendFail.value = false; toast(t('验证码已重新发送')) }
const key = (k: string) => {
  if (props.unsent) return toast(t('先点「发送验证码」'), false)
  if (sendFail.value) return toast(t(SEND), false)
  // 带 Passcode：验证码满 6 位后，键盘继续填 4 位 Passcode，填满再连接
  if (props.pass && code.value.length === 6 && !err.value) {
    if (pw.value.length >= 4) return
    pw.value += k
    if (pw.value.length === 4) setTimeout(() => emit('done'), 300)
    return
  }
  if (err.value && code.value.length >= 6) code.value = '' // 输错后直接按键 = 清空重填
  if (code.value.length >= 6) return
  err.value = ''; code.value += k
  if (code.value.length === 6) {
    emit('code', code.value)
    if (otpFail(code.value) && !props.late) return fail(code.value)
    if (!props.pass) setTimeout(() => emit('done'), 300)
  }
}
</script>

<style scoped>
/* center：024 转账的短信验证，和支付密码弹层一样居中 */
.ct { text-align: center; padding-left: 28px; } .cc { justify-content: center; color: var(--brand-text); } .cc > :first-child { font-weight: 500; }
/* tip：重连后会继续卖出的卖单（12-22 R03） */
.rs { padding: 8px 12px; gap: 6px; border-radius: 12px; background: var(--sell-tint); color: var(--sell); }
.pw { gap: 8px; }
.pc { width: 46px; height: 54px; flex: none; border-radius: 12px; background: var(--bg-subtle, #F5F6F8); display: flex; align-items: center; justify-content: center; }
.pw.on .pc.cur { box-shadow: inset 0 0 0 1.5px #FFC40B; }
</style>
