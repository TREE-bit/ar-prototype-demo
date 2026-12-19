<!-- 收银台付完后的订单详情（021 ⑮-17 确认中 / ⑮-18 成功 / ⑮-19 失败），样式沿用 005 订单详情；005 做好后可直接复用 -->
<template>
  <div class="page">
    <StatusBar />
    <NavBar type="sub" :title="t('订单详情')" @back="$router.back()" @refresh="toast(t('已刷新'))" @close="$router.push('/home')" />
    <div class="content col">
      <OrderTicket type="buy" :title="t('买入订单 · ' + channel)" :status="t(meta.tag)" :tone="meta.tone" :amount="'₹ ' + fmt(amount)" :gold="status !== 'fail'"
        :desc="status === 'confirm' ? t('买入可得 {n} ARB（含奖励 +{n}%）', fmt(amount + reward), rate) : status === 'success' ? t('{n} ARB 已到账（含奖励 {n} ARB）', fmt(amount + reward), fmt(reward)) : t('订单失败')" />

      <div class="card col box">
        <span class="t14m">{{ t('订单进度') }}</span>
        <div class="row steps">
          <template v-for="(st, i) in STEPS" :key="st">
            <span v-if="i" class="ln" :class="{ on: i <= reached }" />
            <span class="row st" style="gap:4px">
              <span class="dot" :class="dotCls(i)" />
              <span class="t12 nowrap" :class="{ c3: i > reached, cdanger: status === 'fail' && i === 2, t12m: status === 'confirm' && i === 2 }">{{ t(st) }}</span>
            </span>
          </template>
        </div>
        <div class="tip row" :class="status === 'fail' ? 'tip-f' : 'tip-ok'">
          <VIcon :name="status === 'fail' ? 'info' : 'check-circle'" :size="16" :color="status === 'fail' ? '#A87A00' : undefined" />
          <span class="t12 grow">{{ meta.tip }}</span>
        </div>
      </div>

      <div class="card col box">
        <span class="t14m">{{ t('订单信息') }}</span>
        <div v-for="f in ORDER_INFO(channel, wallet, reward)" :key="f.k" class="row" style="height:20px;gap:8px">
          <span class="t12 c2 grow">{{ t(f.k) }}</span>
          <span class="t12m row" style="gap:4px">{{ /[一-龥]/.test(f.v) ? t(f.v) : f.v }}<button v-if="f.copy" class="row" @click="toast(t('已复制'))"><VIcon name="copy" :size="14" color="#A87A00" /></button></span>
        </div>
      </div>

      <div v-if="status !== 'fail'" class="row t12 c3" style="justify-content:center;gap:4px">{{ t('遇到问题？') }}<button class="row t12m cbt" style="gap:2px" @click="$router.push('/helpCenter')">{{ t('联系客服') }}<VIcon name="chevron-right" :size="14" /></button></div>
    </div>
    <div v-if="status === 'fail'" class="bottom col">
      <!-- 12-17 23:03：看后端 canSubmitAppeal，同 005-1。这里演示银行直接返回失败（不能申诉）；能申诉时底部换成「发起申诉」 -->
      <span class="t12 c3 center">{{ t('这笔订单不能申诉，有疑问请联系客服。') }}</span>
      <VButton block glow @click="$router.push('/helpCenter')">{{ t('联系客服') }}</VButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import StatusBar from '@/components/v11/StatusBar.vue'
import NavBar from '@/components/v11/NavBar.vue'
import VIcon from '@/components/v11/VIcon.vue'
import OrderTicket from '@/components/v11/OrderTicket.vue'
import VButton from '@/components/v11/VButton.vue'
import { t } from '@/proto/i18n'
import { fmt } from '@/proto/fmt'
import { toast } from '@/proto/store'
import { ORDER_INFO } from '@/mock/cashier'

const props = defineProps<{ status: 'confirm' | 'success' | 'fail'; channel: string; wallet: string; amount: number }>()
const rate = props.channel === 'UPI 栏目' ? 5 : props.channel === 'BANK' ? 2 : 3 // 同买入页各栏目的奖励
const reward = Math.round(props.amount * rate / 100)
const STEPS = ['创建订单', '付款', '系统确认', '完成']
const reached = computed(() => (props.status === 'success' ? 3 : 2))
const meta = computed(() => ({
  confirm: { tag: '确认中', tone: 'info' as const, tip: t('平台正在确认你的付款，请耐心等待，不需要操作。') },
  success: { tag: '已完成', tone: 'success' as const, tip: t('买入成功，你已经完成了本次交易。') },
  fail: { tag: '失败', tone: 'neutral' as const, tip: t('失败原因：银行返回的原因写在这里') },
}[props.status]))
const dotCls = (i: number) => {
  if (props.status === 'fail' && i === 2) return 'd-fail'
  if (props.status === 'confirm' && i === 2) return 'd-cur'
  return i <= reached.value ? 'd-on' : ''
}
</script>

<style scoped lang="scss">
.page { min-height: 100vh; display: flex; flex-direction: column; }
.content { padding: 8px 16px 32px; gap: 16px; flex: 1; }
.box { padding: 16px; gap: 12px; }
.steps { gap: 6px; }
.ln { flex: 1; min-width: 12px; height: 2px; background: var(--border); }
.ln.on { background: var(--brand); }
.st { flex: none; }
.nowrap { white-space: nowrap; }
.dot { width: 10px; height: 10px; border-radius: 5px; background: var(--border); flex: none; }
.dot.d-on { background: var(--brand); }
.dot.d-cur { background: #fff; box-shadow: inset 0 0 0 2.5px var(--brand); }
.dot.d-fail { background: var(--danger); }
.tip { padding: 10px 12px; gap: 8px; border-radius: 12px; align-items: flex-start; }
.tip-ok { background: var(--success-tint); color: var(--success); }
.tip-f { background: var(--bg-subtle); color: var(--text-secondary); }
.bottom { position: sticky; bottom: 0; background: #fff; padding: 12px 16px 28px; gap: 12px; border-top: 1px solid var(--border); }
</style>
