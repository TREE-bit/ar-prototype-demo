<!-- v11/OrderRow：只用在首页。Buy / Sell × Collapsed / Expanded。头部 = 图标 + 金额 + 状态标签（+ 申诉 / 冻结）+ 说明 + 展开箭头
     点卡片只展开 / 收起操作按钮，不进详情；没有操作的不放箭头、点了没反应（12-16）。direct = 待支付：没有详情页，点整张卡直接去收银台，箭头朝右（12-17）。nested = 「卖出订单 N 笔」里带边框的小卡 -->
<template>
  <div class="or" :class="{ nested }">
    <div class="head row" :class="{ can: !!action, nh: nested }" @click="direct ? $emit('action') : action && (open = !open)">
      <div class="ic" :class="[type, { sm: nested }]"><VIcon :name="type" :size="20" /></div>
      <div class="info col grow">
        <div class="row wrap"><span class="n17">{{ type === 'buy' ? '₹ ' : '' }}{{ amount }}</span><VTag :tone="tag.tone">{{ tag.text }}</VTag><FlagTag v-if="appeal" kind="appeal" /><FlagTag v-if="frozen" kind="frozen" /></div>
        <div class="t12 c2 ellipsis">{{ sub }}</div>
        <div v-if="sub2" class="t12 c2 ellipsis">{{ sub2 }}</div>
      </div>
      <VIcon v-if="action" :name="direct ? 'chevron-right' : open ? 'chevron-up' : 'chevron-down'" :size="16" color="#6B727C" />
    </div>
    <div v-if="open && (countdown !== undefined || action)" class="detail col">
      <div v-if="countdown !== undefined" class="cd row">
        <VIcon name="hourglass" :size="18" />
        <span class="t12m grow">{{ t('收银台剩余时间') }}</span>
        <span class="n22">{{ mmss }}</span>
      </div>
      <VButton v-if="action" :variant="action.variant" size="M" block @click.stop="$emit('action')">{{ action.text }}</VButton>
    </div>
  </div>
</template>
<script setup lang="ts">
import { computed, onUnmounted, ref, watch } from 'vue'
import VIcon from './VIcon.vue'
import VTag from './VTag.vue'
import VButton from './VButton.vue'
import FlagTag from './FlagTag.vue'
import { t } from '@/proto/i18n'
const props = defineProps<{ type: 'buy' | 'sell'; amount: string; sub: string; tag: { tone: any; text: string }; expanded?: boolean; countdown?: number; action?: { variant: any; text: string }; sub2?: string; appeal?: boolean; frozen?: boolean; nested?: boolean; direct?: boolean }>()
defineEmits(['action'])
const open = ref(!!props.expanded)
watch(() => props.expanded, (v) => (open.value = !!v))
const left = ref(props.countdown ?? 0)
const timer = props.countdown !== undefined ? window.setInterval(() => { if (left.value > 0) left.value-- }, 1000) : 0
onUnmounted(() => clearInterval(timer))
const mmss = computed(() => `${String(Math.floor(left.value / 60)).padStart(2, '0')}:${String(left.value % 60).padStart(2, '0')}`)
</script>
<style scoped lang="scss">
.nested { border-radius: 12px; box-shadow: inset 0 0 0 1px var(--border); background: #fff; }
.head { padding: 16px; gap: 12px; }
.head.can { cursor: pointer; }
.head.nh { gap: 10px; }
.wrap { flex-wrap: wrap; gap: 4px 6px; }
.ic { width: 40px; height: 40px; border-radius: 999px; display: flex; align-items: center; justify-content: center; flex: none; }
.ic.sm { width: 36px; height: 36px; }
.ic.buy { background: var(--brand-tint-strong); color: var(--brand-text); }
.ic.sell { background: var(--sell-tint); color: var(--sell); }
.info { gap: 2px; min-width: 0; }
.detail { padding: 0 16px 16px; gap: 12px; }
.cd { padding: 10px 14px; gap: 8px; border-radius: 12px; background: var(--danger-tint); color: var(--danger); }
</style>
