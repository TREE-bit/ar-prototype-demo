<!-- v11/GrabFab（12-16）：买入页底部居中的「智能抢单」悬浮按钮，替代原来的墨黑主卡。Figma 1078:24157 -->
<template>
  <button class="fab row" @click="$emit('click')">
    <span class="fab-ic"><VIcon name="spark" :size="22" color="#1F262F" /></span>
    <span class="col grow" style="text-align:left"><span class="t16b cw" style="line-height:22px">{{ t('智能抢单') }}</span><span class="t12 cgold nowrap">{{ t('买入奖励 最高 +{n}%', rate) }}</span></span>
    <span class="fab-go"><VIcon name="chevron-right" :size="16" color="#FFC40B" /></span>
  </button>
</template>
<script setup lang="ts">
import VIcon from './VIcon.vue'
import { t } from '@/proto/i18n'
defineProps<{ rate: string }>()
defineEmits(['click'])
</script>
<style scoped>
/* 12-16 18:05：加长 + 金色渐变边框 + 三层外发光 + 内侧微光，数值同 Figma */
.fab {
  box-sizing: border-box; min-width: 248px; height: 58px;
  padding: 8px 12px 8px 8px; gap: 12px; border-radius: 999px;
  border: 1.5px solid transparent;
  background: linear-gradient(#1F262F, #1F262F) padding-box,
              linear-gradient(90deg, #FFE073, #FFC40B 50%, #FFE073) border-box;
  box-shadow: 0 0 8px rgba(255, 196, 11, .85), 0 0 22px 2px rgba(255, 196, 11, .5),
              0 0 44px 6px rgba(255, 196, 11, .28), 0 12px 24px rgba(31, 38, 47, .1);
  transition: transform .15s;
}
.fab::after { content: ''; position: absolute; inset: 0; border-radius: inherit; box-shadow: inset 0 0 10px rgba(255, 208, 60, .4); pointer-events: none; }
.fab:active { transform: scale(.97); }
.fab-ic { width: 40px; height: 40px; border-radius: 20px; background: linear-gradient(135deg, #FFE073, #FFC40B); display: flex; align-items: center; justify-content: center; flex: none; }
.fab-go { width: 28px; height: 28px; border-radius: 14px; background: var(--bg-hero-raised); display: flex; align-items: center; justify-content: center; flex: none; }
.nowrap { white-space: nowrap; }
</style>
