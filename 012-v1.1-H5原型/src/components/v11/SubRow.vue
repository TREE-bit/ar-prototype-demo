<!-- v11/SubOrderRow（12-16 16:06）：003-1 卖出详情的子单行，和卖出页母单行（SellRow）同一风格：
     金额 + 状态标签（+ 冻结）→ 原因（需要你处理才有）→ 子单号 · 时间 + 复制图标；右边小按钮 + 朝右箭头。整行点进子单详情，按钮、复制单独响应 -->
<template>
  <div class="card sr row sub" role="button" @click="$emit('open')">
    <div class="col grow" style="gap:4px;min-width:0">
      <div class="row wrap"><span class="n17" :class="{ c2: mute }">₹ {{ fmt(amount) }}</span><VTag :tone="tone">{{ t(status) }}</VTag><FlagTag v-if="frozen" kind="frozen" /></div>
      <div class="col"><span v-if="reason" class="t12 c2">{{ t(reason) }}</span><span class="t12 c2">{{ ln[0] }}<span style="white-space:nowrap">{{ ln[1] }}<CopyNo class="ci" :no="no" /></span></span></div>
    </div>
    <VButton v-if="btn" :variant="primary ? 'primary' : 'secondary'" size="S" @click.stop="$emit('act')">{{ t(btn) }}</VButton>
    <VIcon name="chevron-right" :size="16" color="#6B727C" />
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue'
import VIcon from './VIcon.vue'
import VTag from './VTag.vue'
import VButton from './VButton.vue'
import FlagTag from './FlagTag.vue'
import CopyNo from './CopyNo.vue'
import { t } from '@/proto/i18n'
import { fmt } from '@/proto/fmt'
const props = defineProps<{ amount: number; status: string; tone: 'pending' | 'neutral' | 'danger' | 'info' | 'success'; no: string; time: string; frozen?: boolean; reason?: string; btn?: string; primary?: boolean; mute?: boolean }>()
defineEmits<{ open: []; act: [] }>()
// 时间和复制图标不拆行
const ln = computed(() => { const s = t('子单 {id} · {n}', props.no, props.time); const i = s.lastIndexOf(' ') + 1; return [s.slice(0, i), s.slice(i)] })
</script>
<style scoped>
.sr { padding: 12px 16px; gap: 12px; cursor: pointer; }
.wrap { flex-wrap: wrap; gap: 4px 6px; }
.ci { display: inline-flex; vertical-align: -2px; margin: -6px -6px -6px -2px; } /* 跟在文字后面，换行也不会跑到右边 */
</style>
