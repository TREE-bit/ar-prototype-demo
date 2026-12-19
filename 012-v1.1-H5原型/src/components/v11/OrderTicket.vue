<!-- v11/OrderTicket（12-16 17:42，Figma 1072:1276）：买入订单 / 卖出子单的主卡。居中票据样式，状态是大号实色标签；
     和卖出母单详情（左对齐状态条 + 进度条）故意不一样，一眼能分清。冻结的子单：失败 · 冻结 + 雪花 -->
<template>
  <div class="tk col">
    <span class="row t12m ty"><VIcon :name="type" :size="14" /><span>{{ title }}</span></span>
    <span class="pl row" :class="`p-${tone}`"><VIcon :name="icon || IC[tone]" :size="20" color="#fff" /><span>{{ status }}</span></span>
    <i class="cut" />
    <span class="am">{{ amount }}</span>
    <span class="t12 ds" :class="gold ? 'cgold' : 'ch2'">{{ desc }}</span>
  </div>
</template>
<script setup lang="ts">
import VIcon from './VIcon.vue'
withDefaults(defineProps<{ type: 'buy' | 'sell'; title: string; status: string; tone: 'info' | 'pending' | 'danger' | 'success' | 'neutral'; amount: string; desc: string; gold?: boolean; icon?: string }>(), { icon: '' })
const IC = { info: 'refresh', pending: 'hourglass', danger: 'alert', success: 'check', neutral: 'close' }
</script>
<style scoped>
.tk { position: relative; background: var(--bg-hero); border-radius: 20px; padding: 14px 20px 18px; align-items: center; overflow: hidden; text-align: center; }
.ty { gap: 4px; color: var(--text-on-hero-2); justify-content: center; }
.pl { margin-top: 8px; min-height: 42px; padding: 6px 20px 6px 16px; gap: 8px; border-radius: 999px; color: #fff; font-size: 20px; line-height: 28px; font-weight: 700; justify-content: center; }
.p-info { background: var(--info); } .p-pending { background: var(--pending); } .p-danger { background: var(--danger); } .p-success { background: var(--success); } .p-neutral { background: var(--text-secondary); }
.cut { align-self: stretch; margin: 12px 0 12px; border-top: 1.5px dashed #4A5663; position: relative; }
.cut::before, .cut::after { content: ''; position: absolute; top: -9px; width: 16px; height: 16px; border-radius: 8px; background: var(--bg-canvas); }
.cut::before { left: -28px; } .cut::after { right: -28px; }
.am { font-family: var(--font-num); font-size: 30px; line-height: 36px; font-weight: 700; color: #fff; }
.ds { margin-top: 2px; }
</style>
