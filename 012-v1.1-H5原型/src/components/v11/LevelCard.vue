<!-- v11/LevelCardBg + LevelBadge + LevelPath：等级渐变底 + 右上徽章（徽章上的等级字由这里叠加）。
     path = 显示 LV0–LV10 路线；默认插槽放卡片下半部分 -->
<template>
  <div class="lc col" :style="{ backgroundImage: `url(${lvBg(lv)})`, '--ink': lvInk(lv) }">
    <span class="bdg"><img :src="BADGE[lv]" alt="" /><b :style="{ color: lvBadgeInk(lv) }">LV{{ lv }}</b></span>
    <slot name="head" />
    <div v-if="path" class="path">
      <span class="ln" :style="{ width: pct(lv) }" />
      <span v-for="i in 11" :key="i" class="pt" :class="cls(i - 1)" :style="{ left: pct(i - 1) }" />
      <span v-for="i in labels" :key="'l' + i" class="lb n12" :class="{ cur: i === lv }" :style="{ left: pct(i), transform: i === 0 ? 'none' : i === 10 ? 'translateX(-100%)' : i === 9 ? 'translateX(-75%)' : 'translateX(-50%)' }">LV{{ i }}</span>
    </div>
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { BADGE, lvBg, lvInk, lvBadgeInk } from '@/mock/task'
const props = withDefaults(defineProps<{ lv: number; path?: boolean }>(), { path: false })
// 路线两端留出大圆点的位置
const pct = (i: number) => `calc(${i * 10}% + ${(5 - i) * 1.6}px)`
const cls = (i: number) => (i < props.lv ? 'done' : i === props.lv ? 'cur' : i === props.lv + 1 ? 'next' : '')
const labels = computed(() => [...new Set([0, props.lv, Math.min(props.lv + 1, 10), 10])])
</script>

<style scoped>
.lc { position: relative; padding: 20px; gap: 0; border-radius: 20px; background-size: 100% 100%; overflow: hidden; box-shadow: var(--shadow-card); }
.bdg { position: absolute; right: -4px; top: 4px; width: 113px; height: 96px; }
.bdg img { width: 100%; height: 100%; display: block; }
.bdg b { position: absolute; left: 0; right: 0; top: 60px; text-align: center; font-family: var(--font-num); font-size: 8px; line-height: 10px; font-weight: 700; }
.path { position: relative; height: 44px; margin: 12px 0; }
.ln, .path::before { position: absolute; left: 8px; top: 10px; height: 2px; content: ''; }
.path::before { right: 8px; background: rgba(31, 38, 47, .12); }
.ln { background: var(--ink); }
.pt { position: absolute; top: 11px; width: 6px; height: 6px; margin: -3px 0 0 5px; border-radius: 50%; background: rgba(31, 38, 47, .18); }
.pt.done { width: 8px; height: 8px; margin: -4px 0 0 4px; background: var(--ink); }
.pt.cur { width: 22px; height: 22px; margin: -11px 0 0 -3px; background: var(--ink); }
.pt.next { width: 14px; height: 14px; margin: -7px 0 0 1px; background: transparent; border: 1.5px dashed var(--ink); }
.lb { position: absolute; top: 26px; color: var(--ink); white-space: nowrap; font-size: 11px; line-height: 14px; font-weight: 500; }
.lb.cur { font-weight: 700; }
</style>
