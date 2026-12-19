<!-- 统一拦截 / 提醒弹框（12-11 补，I #11 #25 #26 #27）：居中弹框宽 326。
     图标圈（tone：danger 浅红 / brand 浅金）+ 标题 + 说明 +（可选大号倒计时）+ 主按钮 +（可选）文字按钮。
     点遮罩不关；关闭只能靠按钮。Figma：各页原稿 + 「弹框汇总 · 7 拦截弹框」快照 -->
<template>
  <CenterDialog :show="show">
    <div class="ic" :class="tone"><VIcon :name="icon" :size="28" :color="tone === 'danger' ? '#E5484D' : '#A87A00'" /></div>
    <div class="col" style="gap:4px;align-items:center;align-self:stretch">
      <div class="t16b center">{{ title }}</div>
      <div class="t12 c2 center lines">{{ desc }}</div>
    </div>
    <slot />
    <div v-if="big" class="big center">{{ big }}</div>
    <VButton v-if="btn" :variant="left > 0 ? 'disabled' : btnVariant" block :glow="btnVariant === 'primary' && left <= 0" @click="left <= 0 && $emit('primary')">{{ left > 0 ? `${btn}（${left}S）` : btn }}</VButton>
    <button v-if="link" class="t12m c2 link" @click="$emit('secondary')">{{ link }}</button>
  </CenterDialog>
</template>
<script setup lang="ts">
import { onUnmounted, ref, watch } from 'vue'
import CenterDialog from './CenterDialog.vue'
import VIcon from './VIcon.vue'
import VButton from './VButton.vue'
const props = withDefaults(defineProps<{
  show: boolean; icon?: string; tone?: 'danger' | 'brand'; title: string; desc?: string; big?: string
  btn?: string; btnVariant?: 'primary' | 'secondary' | 'danger' | 'disabled' | 'sell'; link?: string; wait?: number
}>(), { icon: 'alert', tone: 'brand', desc: '', big: '', btn: '', btnVariant: 'primary', link: '', wait: 0 })
defineEmits(['primary', 'secondary'])
// wait：打开后按钮先置灰倒计时 N 秒（如「我知道了（3S）」「知道了（5S）」）
const left = ref(0); let timer = 0
watch(() => props.show, (v) => { clearInterval(timer); left.value = v ? props.wait : 0; if (v && props.wait) timer = window.setInterval(() => { if (left.value > 0) left.value-- }, 1000) }, { immediate: true })
onUnmounted(() => clearInterval(timer))
</script>
<style scoped>
.ic { width: 56px; height: 56px; border-radius: 28px; display: flex; align-items: center; justify-content: center; flex: none; }
.ic.brand { background: var(--brand-tint); }
.ic.danger { background: var(--danger-tint); }
.lines { white-space: pre-line; }
.link { position: relative; height: 16px; }
.link::after { content: ''; position: absolute; inset: -10px -24px; }
.big { font-family: var(--font-num); font-size: 22px; line-height: 28px; font-weight: 700; color: var(--text-primary); }
</style>
