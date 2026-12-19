<!-- v11/SellOrderRow（12-16）：005 我卖出的（进行中 + 历史）、003 卖出页共用。整行可点，进卖出详情。
     和首页的卖单卡（OrderRow nested）故意不一样：箭头朝右（005 打开 icon：金额前放绿色卖出图标，不加圆底；003 不放，12-16 18:26）；首页点了只展开 / 收起操作按钮 -->
<template>
  <div class="sr row" role="button" @click="$emit('open')">
    <div class="col grow" style="gap:4px;min-width:0">
      <div class="row wrap"><VIcon v-if="icon" name="sell" :size="18" color="#17A05A" /><span class="n17">{{ o.amount }}</span><VTag :tone="o.tone">{{ t(o.status) }}</VTag><FlagTag v-if="o.appeal" kind="appeal" /><FlagTag v-if="o.frozen" kind="frozen" /></div>
      <div class="col"><span class="t12 c2 ellipsis">{{ sellLine1(o) }}</span><span class="t12 c2" style="overflow-wrap:anywhere">{{ sellLine2(o) }}</span></div>
    </div>
    <VButton v-if="sellAct(o) === 'reOtp'" size="S" @click.stop="$emit('act', 'reOtp')">{{ t('重连 OTP') }}</VButton>
    <VButton v-if="sellAct(o) === 'reApp'" size="S" @click.stop="$emit('act', 'reApp')">{{ t('重连 APP') }}</VButton>
    <VButton v-if="sellAct(o) === 'resell'" variant="secondary" size="S" @click.stop="$emit('act', 'resell')">{{ t('重新卖出') }}</VButton>
    <VIcon name="chevron-right" :size="16" color="#6B727C" />
  </div>
</template>
<script setup lang="ts">
import VIcon from './VIcon.vue'
import VTag from './VTag.vue'
import VButton from './VButton.vue'
import FlagTag from './FlagTag.vue'
import { t } from '@/proto/i18n'
import { sellLine1, sellLine2 } from '@/proto/sellLine'
import { sellAct, type SellMom } from '@/mock/sell'
defineProps<{ o: SellMom; icon?: boolean }>()
defineEmits<{ open: []; act: [a: 'reOtp' | 'reApp' | 'resell'] }>()
</script>
<style scoped>
.sr { padding: 12px 16px; gap: 12px; cursor: pointer; }
.wrap { flex-wrap: wrap; gap: 4px 6px; }
</style>
