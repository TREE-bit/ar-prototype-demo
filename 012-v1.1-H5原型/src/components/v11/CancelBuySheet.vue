<!-- 取消买入订单 · 选原因（022 ⑯-10，收银台「取消」/ 匹配成功「取消订单」进入；样式同 003 撤单）。只有待支付能取消 -->
<template>
  <BottomSheet :show="show" handle :closable="false" pad="12px 16px 28px" :gap="12" @close="$emit('close')">
    <div class="row" style="gap:8px;height:24px;flex:none"><span class="t16b grow">{{ t('取消订单') }}</span><button @click="$emit('close')"><VIcon name="close" :size="20" color="#9EA4AC" /></button></div>
    <div class="cx col">
      <div class="row" style="gap:8px"><span class="t14 c2 grow ellipsis">{{ t('取消这笔买入订单') }}</span><span class="n14">₹ {{ fmt(amount) }}</span></div>
      <div class="row t12 cpend" style="gap:6px;align-items:flex-start"><VIcon name="hourglass" :size="14" style="margin-top:1px" /><span>{{ t('如果你已经把钱转给对方，请不要取消订单，避免造成损失。取消后不能重新买入这笔。') }}</span></div>
    </div>
    <span class="t14m" style="flex:none">{{ t('取消原因（必选）') }}</span>
    <div class="col" style="gap:8px;flex:none">
      <button v-for="r in REASONS" :key="r" class="rs row" :class="{ on: reason === r }" @click="reason = r">
        <span class="rd" :class="{ on: reason === r }" /><span class="grow ellipsis" :class="reason === r ? 't14m' : 't14'" style="text-align:left">{{ t(r) }}</span>
      </button>
    </div>
    <div v-if="reason === '其他'" class="col" style="gap:6px;flex:none">
      <span class="t12m c2">{{ t('其他原因（必填）') }}</span>
      <input v-model="other" class="ipt t14" maxlength="60" />
      <span class="n12 c3">{{ other.length }}/60</span>
    </div>
    <!-- 12-11 二次确认 #14（K-Q12）：后台开关 cfCertificationFlag=1 时，确认取消前先过人机校验（Figma ⑯-10b 905:22051） -->
    <button v-if="human" class="cf row" @click="passed = !passed">
      <span class="cb" :class="{ on: passed }"><VIcon v-if="passed" name="check" :size="16" color="#fff" /></span>
      <span class="t14 grow" style="text-align:left">{{ passed ? t('验证成功') : t('确认您是真人') }}</span>
      <span class="col" style="align-items:flex-end"><b class="cfl">CLOUDFLARE</b><span class="t11 c3">{{ t('隐私 · 条款') }}</span></span>
    </button>
    <VButton :variant="ok ? 'danger' : 'disabled'" block @click="ok && $emit('done')">{{ t('确认取消') }}</VButton>
    <button class="t14m c2" style="height:32px;flex:none" @click="$emit('close')">{{ t('再想想') }}</button>
  </BottomSheet>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import BottomSheet from './BottomSheet.vue'
import VIcon from './VIcon.vue'
import VButton from './VButton.vue'
import { t } from '@/proto/i18n'
import { fmt } from '@/proto/fmt'
const props = withDefaults(defineProps<{ show: boolean; amount: number; init?: string; human?: boolean }>(), { init: '', human: false })
defineEmits(['close', 'done'])
const REASONS = ['对方 UPI 限制转入', 'UPI 账号错误', '银行系统维护', '我不想买了', '其他']
const reason = ref(props.init); const other = ref('')
watch(() => props.show, (v) => { if (v) { reason.value = props.init; other.value = ''; passed.value = false } })
const passed = ref(false)
const ok = computed(() => !!reason.value && (reason.value !== '其他' || !!other.value.trim()) && (!props.human || passed.value))
</script>

<style scoped>
.cx { padding: 12px 16px; gap: 6px; border-radius: 12px; background: var(--bg-subtle); flex: none; }
.cpend { color: var(--pending); }
.rs { height: 46px; padding: 0 15px; gap: 10px; border-radius: 12px; background: #fff; box-shadow: inset 0 0 0 1px var(--border); flex: none; }
.rs.on { background: var(--brand-tint); box-shadow: inset 0 0 0 1.5px var(--brand); }
.rd { width: 18px; height: 18px; border-radius: 9px; background: #fff; box-shadow: inset 0 0 0 1.5px var(--text-tertiary); flex: none; }
.rd.on { box-shadow: inset 0 0 0 5px var(--brand); }
.ipt { height: 48px; padding: 0 14px; border-radius: 12px; background: var(--bg-subtle); width: 100%; }
.cf { height: 64px; padding: 0 16px; gap: 12px; border-radius: 12px; background: #FAF9F6; box-shadow: inset 0 0 0 1px #E6E2DA; flex: none; }
.cb { width: 24px; height: 24px; border-radius: 4px; box-shadow: inset 0 0 0 2px #B3B3B3; background: #fff; display: flex; align-items: center; justify-content: center; flex: none; }
.cb.on { background: var(--sell); box-shadow: none; }
.cfl { font-family: var(--font-num); font-size: 11px; line-height: 14px; color: #F48120; }
</style>
