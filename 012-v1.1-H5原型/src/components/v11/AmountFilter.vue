<!-- v11/AmountFilter（12-16）：买入页金额范围，一行放不下可以左右滑；选中的自动滑到看得全；刷新按钮固定。Figma 1078:24213 -->
<template>
  <div class="row" style="gap:8px">
    <div ref="el" class="sc row grow" :class="{ l: left, r: right }" @scroll="upd" @pointerdown="down">
      <VChip v-for="(o, i) in options" :key="o" :state="value === i ? 'ink' : 'off'" @click="!moved && $emit('pick', i)">{{ t(o) }}</VChip>
    </div>
    <button class="ib" @click="$emit('refresh')"><VIcon name="refresh" :size="16" /></button>
  </div>
</template>
<script setup lang="ts">
import { nextTick, onMounted, ref, watch } from 'vue'
import VChip from './VChip.vue'
import VIcon from './VIcon.vue'
import { t } from '@/proto/i18n'
const props = defineProps<{ options: string[]; value: number }>()
defineEmits<{ pick: [i: number]; refresh: [] }>()
const el = ref<HTMLElement>(); const left = ref(false); const right = ref(true)
const upd = () => { const e = el.value!; left.value = e.scrollLeft > 2; right.value = e.scrollLeft + e.clientWidth < e.scrollWidth - 2 }
const show = (smooth: boolean) => nextTick(() => { const e = el.value!, c = e.children[props.value] as HTMLElement; e.scrollTo({ left: c.offsetLeft - e.offsetLeft - (e.clientWidth - c.offsetWidth) / 2, behavior: smooth ? 'smooth' : 'auto' }); upd() })
watch(() => props.value, () => show(true)); onMounted(() => show(false))
// 电脑上用鼠标也能拖（手机走系统滑动）
const moved = ref(false)
const down = (ev: PointerEvent) => {
  moved.value = false; if (ev.pointerType !== 'mouse') return
  const e = el.value!, x = ev.clientX, s = e.scrollLeft
  const mv = (m: PointerEvent) => { if (Math.abs(m.clientX - x) > 4) moved.value = true; e.scrollLeft = s - (m.clientX - x) }
  const up = () => { window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up) }
  window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up)
}
</script>
<style scoped>
.sc { gap: 8px; overflow-x: auto; min-width: 0; scrollbar-width: none; user-select: none; }
.sc::-webkit-scrollbar { display: none; }
.sc.r { -webkit-mask-image: linear-gradient(90deg, #000 calc(100% - 28px), transparent); mask-image: linear-gradient(90deg, #000 calc(100% - 28px), transparent); }
.sc.l { -webkit-mask-image: linear-gradient(90deg, transparent, #000 28px); mask-image: linear-gradient(90deg, transparent, #000 28px); }
.sc.l.r { -webkit-mask-image: linear-gradient(90deg, transparent, #000 28px, #000 calc(100% - 28px), transparent); mask-image: linear-gradient(90deg, transparent, #000 28px, #000 calc(100% - 28px), transparent); }
.ib { width: 32px; height: 32px; border-radius: 999px; background: #fff; box-shadow: inset 0 0 0 1px var(--border); display: flex; align-items: center; justify-content: center; flex: none; }
</style>
