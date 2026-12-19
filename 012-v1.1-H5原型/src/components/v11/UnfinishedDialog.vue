<!-- 12-11 二次确认 #3（K-Q09）：路由守卫「未完成订单」弹窗。进首页 / 订单 / 我的 / 权益 / 买入列表时，
     有未完成的买入单就弹（跟线上 getOrderJumpStatus），样式同 022 ⑯-9，支持多笔。Figma 001 ①v 905:27655。
     原型：这 5 个页面带 ?s=unfinished 时演示 -->
<template>
  <CenterDialog tight :show="show && !cancelFor" @close="show = false">
    <div class="row" style="align-self:stretch;gap:8px"><span class="t16b grow">{{ t('你有未完成的买入订单') }}</span><button @click="show = false"><VIcon name="close" :size="20" color="#9EA4AC" /></button></div>
    <span class="t12 c2" style="align-self:stretch">{{ t('你有 {n} 笔订单还没完成', LIST.length) }}</span>
    <div class="col" style="gap:8px;align-self:stretch">
      <div v-for="o in LIST" :key="o.id" class="lm col">
        <div class="row" style="gap:6px"><span class="n17">₹ {{ o.amt }}</span><VTag :tone="o.pay ? 'pending' : 'info'">{{ o.pay ? t('待支付') : t('确认中') }}</VTag><span class="grow" />
          <span class="t12m nowrap" :class="o.pay ? 'cdanger' : 'c2'">{{ o.pay ? t('剩余 {n}', o.left) : t('自动确认中') }}</span></div>
        <div class="row" style="gap:8px"><span class="t12 c3 grow ellipsis">{{ t(`${o.w} · ${o.ch} · {n} 下单`, o.at) }}</span>
          <VButton v-if="!o.pay" variant="secondary" size="S" @click="go(o)">{{ t('查看') }}</VButton></div>
        <!-- 12-16（K1-017 / K1-169）：待支付的能在这里取消；取消后留在当前页 -->
        <div v-if="o.pay" class="row" style="gap:8px"><VButton variant="secondary" size="S" class="grow" @click="cancelFor = o">{{ t('取消') }}</VButton><VButton size="S" class="grow" @click="go(o)">{{ t('去支付') }}</VButton></div>
      </div>
    </div>
    <span class="t11 c3">{{ t('按下单时间从早到晚 · 一次最多显示 {n} 笔，更多上下滑动', 3) }}</span>
  </CenterDialog>
  <CancelBuySheet :show="!!cancelFor" :amount="cancelFor ? +cancelFor.amt.replace(/,/g, '') : 0" @close="cancelFor = null" @done="cancelled" />
</template>
<script setup lang="ts">
import { reactive, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import CenterDialog from './CenterDialog.vue'
import CancelBuySheet from './CancelBuySheet.vue'
import VIcon from './VIcon.vue'
import VTag from './VTag.vue'
import VButton from './VButton.vue'
import { t } from '@/proto/i18n'
import { cashierUrl } from '@/proto/grab'
import { nav, toast } from '@/proto/store'
const route = useRoute(); const router = useRouter()
const PAGES = ['/home', '/order', '/main', '/task', '/home/buy']
const show = ref(false)
watch(() => route.fullPath, () => { show.value = !nav.back && route.query.s === 'unfinished' && PAGES.includes(route.path) }, { immediate: true })
const LIST = reactive([
  // 按下单时间从早到晚（12-12 O22）
  { id: 'u3', amt: '16,000', pay: false, w: 'MobiKwik', ch: 'OTP-UPI', at: '10:58', left: '', acc: '' },
  { id: 'u1', amt: '2,500', pay: true, w: 'MobiKwik', ch: 'OTP-UPI', at: '11:20', left: '12:30', acc: '' },
  { id: 'u2', amt: '5,000', pay: true, w: 'PhonePe', ch: 'Bank', at: '11:32', left: '14:05', acc: 'a1' }, // 付款账户是 APP 协议 → 进 APP 银行收银台,
])
const cancelFor = ref<typeof LIST[number] | null>(null)
const cancelled = () => { LIST.splice(LIST.indexOf(cancelFor.value!), 1); cancelFor.value = null; toast(t('订单已取消')); if (!LIST.some((o) => o.pay)) show.value = false }
const go = (o: typeof LIST[number]) => { show.value = false; router.push(o.pay ? cashierUrl(o.ch === 'Bank' ? 'BANK' : 'OTP-UPI', Number(o.amt.replace(',', '')), { acc: o.acc }) : '/order/detail?s=g5&amt=' + o.amt.replace(',', '')) }
</script>
<style scoped>
.lm { padding: 12px; gap: 6px; border-radius: 12px; box-shadow: inset 0 0 0 1px var(--border); }
</style>
