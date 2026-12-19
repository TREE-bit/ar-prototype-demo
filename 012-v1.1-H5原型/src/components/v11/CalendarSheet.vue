<!-- 月历底部弹层（12-11 补：005 ④e 选择日期 / 006 ⑤k-4 日期区间）。range = 选开始 / 结束；不能选未来日期；dots = 有记录的日子 -->
<template>
  <BottomSheet :show="show" handle :title="title" :gap="16" @close="$emit('close')">
    <div v-if="range" class="row" style="gap:8px">
      <button class="seg grow t14m" :class="{ on: side === 0 }" @click="side = 0">{{ t('开始 {n}', label(a)) }}</button>
      <button class="seg grow t14m" :class="{ on: side === 1 }" @click="side = 1">{{ t('结束 {n}', label(b)) }}</button>
    </div>
    <div class="row" style="gap:8px">
      <button class="t16b c2" @click="mon--">‹</button>
      <span class="t16b grow center">{{ t('{n} 年 {n} 月', yy, mm + 1) }}</span>
      <button class="t16b" :class="mon < 0 ? 'c2' : 'c3'" @click="mon < 0 && mon++">›</button>
    </div>
    <div class="grid">
      <span v-for="w in WEEK" :key="w" class="t12 c3 wk">{{ t(w) }}</span>
      <span v-for="i in lead" :key="'e' + i" />
      <button v-for="d in days" :key="d" class="day col" :class="{ sel: isSel(d), mid: inRange(d), off: future(d) }" @click="!future(d) && pick(d)">
        <span class="n14">{{ d }}</span><i v-if="mon === 0 && dots.includes(d) && !isSel(d)" />
      </button>
    </div>
    <span class="t12 c3">{{ range ? t('先选开始日期，再选结束日期；最长 {n} 个月，不能选未来日期', 3) : (ledger ? t('金色小点 = 这天有账变；只能选今天及以前') : t('金色小点 = 这天有订单；只能选今天及以前')) }}</span>
    <div class="row" style="gap:12px">
      <VButton variant="secondary" class="grow" @click="$emit('confirm', null)">{{ range ? t('本月') : t('全部日期') }}</VButton>
      <VButton class="grow" @click="$emit('confirm', range ? [label(a), label(b)] : label(a))">{{ t('确定') }}</VButton>
    </div>
  </BottomSheet>
</template>
<script setup lang="ts">
import { computed, ref } from 'vue'
import BottomSheet from './BottomSheet.vue'
import VButton from './VButton.vue'
import { t } from '@/proto/i18n'
const props = withDefaults(defineProps<{ show: boolean; title: string; range?: boolean; dots?: number[]; ledger?: boolean }>(), { range: false, ledger: false, dots: () => [1, 3, 5, 8, 9, 10] })
defineEmits(['close', 'confirm'])
const WEEK = ['日', '一', '二', '三', '四', '五', '六']
const TODAY = { y: 2026, m: 11, d: 11 } // 原型「今天」= 2026-12-11
const mon = ref(0) // 0 = 本月，-1 = 上个月…
const yy = computed(() => TODAY.y + Math.floor((TODAY.m + mon.value) / 12))
const mm = computed(() => ((TODAY.m + mon.value) % 12 + 12) % 12)
const lead = computed(() => new Date(yy.value, mm.value, 1).getDay())
const days = computed(() => new Date(yy.value, mm.value + 1, 0).getDate())
const future = (d: number) => mon.value === 0 && d > TODAY.d
type D = { m: number; d: number }
const a = ref<D>(props.range ? { m: 0, d: 1 } : { m: 0, d: TODAY.d }); const b = ref<D>({ m: 0, d: TODAY.d }); const side = ref(0)
const key = (x: D) => x.m * 100 + x.d
const label = (x: D) => { const m = ((TODAY.m + x.m) % 12 + 12) % 12 + 1; return `${String(m).padStart(2, '0')}-${String(x.d).padStart(2, '0')}` }
const isSel = (d: number) => [a.value, ...(props.range ? [b.value] : [])].some((x) => x.m === mon.value && x.d === d)
const inRange = (d: number) => props.range && key(a.value) < mon.value * 100 + d && mon.value * 100 + d < key(b.value)
const pick = (d: number) => {
  const x = { m: mon.value, d }
  if (!props.range) { a.value = x; return }
  if (side.value === 0) { a.value = x; if (key(x) > key(b.value)) b.value = x; side.value = 1 } else { if (key(x) < key(a.value)) a.value = x; else b.value = x }
}
</script>
<style scoped>
.seg { height: 40px; border-radius: 999px; background: #fff; box-shadow: inset 0 0 0 1px var(--border); color: var(--text-secondary); }
.seg.on { background: var(--brand-tint); box-shadow: inset 0 0 0 1.5px var(--brand); color: var(--text-primary); }
.grid { display: grid; grid-template-columns: repeat(7, 1fr); row-gap: 4px; }
.wk { height: 36px; line-height: 36px; text-align: center; }
.day { position: relative; z-index: 0; height: 40px; align-items: center; justify-content: center; gap: 2px; border-radius: 20px; }
.day i { width: 4px; height: 4px; border-radius: 2px; background: var(--brand); }
.day.sel::before { content: ''; position: absolute; z-index: -1; left: 50%; top: 50%; width: 36px; height: 36px; margin: -18px 0 0 -18px; border-radius: 18px; background: var(--brand-tint); box-shadow: inset 0 0 0 1.5px var(--brand); }
.day.sel .n14 { font-weight: 700; }
.day.sel { color: var(--text-primary); font-weight: 700; }
.day.mid { background: var(--brand-tint); border-radius: 0; }
.day.off { color: #D0D0D0; }
</style>
