<!-- 12-18：H5 添加 APP 账户（⑤-9）、更换账号（⑤-15）同线上，要会员注册手机号的短信验证码（reserveFakeApp / rebindFakeApp）。
     原型：000000 演示验证码错误（1004），其他 6 位都算对 -->
<template>
  <div class="col" style="gap:8px;flex:none">
    <span class="t12m c2">{{ sent ? t('会员注册手机号验证码（已发到 {phone}）').replace('{phone}', phone) : t('会员注册手机号验证码') }}</span>
    <div @click="sent && (focus = true)"><OtpInput :value="modelValue" :error="wrong" :disabled="!sent" /></div>
    <span v-if="wrong" class="row t12 cdanger" style="gap:4px"><VIcon name="alert" :size="14" />{{ t('验证码错误，请重新输入') }}</span>
    <div class="row t12">
      <span v-if="sent && left > 0" class="c3">{{ t('重新发送（{n}s）', left) }}</span>
      <button v-else class="t12m cbt" @click="send">{{ sent ? t('重新发送') : t('发送验证码') }}</button>
      <span class="grow" /><span class="row" style="gap:4px"><span class="c2">{{ t('收不到验证码？') }}</span><button class="t12m cbt" @click="toast(t('已打开 LiveChat'))">{{ t('联系客服') }}</button></span>
    </div>
    <NumKeypad v-if="focus" @key="key" @del="emit('update:modelValue', modelValue.slice(0, -1))" />
  </div>
</template>
<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'
import OtpInput from './OtpInput.vue'
import NumKeypad from './NumKeypad.vue'
import VIcon from './VIcon.vue'
import { t } from '@/proto/i18n'
import { toast } from '@/proto/store'
const props = withDefaults(defineProps<{ modelValue: string; phone?: string; presend?: boolean }>(), { phone: '98****1234', presend: false })
const emit = defineEmits<{ (e: 'update:modelValue', v: string): void }>()
const sent = ref(props.presend || props.modelValue.length > 0)
const left = ref(props.presend ? 58 : 0)
const focus = ref(false)
const wrong = computed(() => props.modelValue === '000000')
let tm = 0
const tick = () => { clearInterval(tm); tm = window.setInterval(() => { if (left.value > 0) left.value-- }, 1000) }
if (props.presend) tick()
const send = () => { sent.value = true; left.value = 59; focus.value = true; emit('update:modelValue', ''); tick() }
const key = (k: string) => {
  const v = props.modelValue === '000000' ? '' : props.modelValue
  if (v.length >= 6) return
  const n = v + k
  emit('update:modelValue', n)
  if (n.length === 6 && n !== '000000') setTimeout(() => (focus.value = false), 200)
}
onUnmounted(() => clearInterval(tm))
defineExpose({ ok: computed(() => props.modelValue.length === 6 && !wrong.value) })
</script>
