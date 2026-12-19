<!-- 015-2 申诉已结束 · 详情（Figma 015 ⑨-6 ~ ⑨-9；属于 005 订单交易详情，加「申诉结果」卡）。/main/appeal/detail?s=
     buyOk ⑨-6 买入申诉成功 / buyFail ⑨-7 买入申诉失败 / subOk ⑨-8 子单买家申诉成功 / subFail ⑨-9 子单申诉失败 -->
<template>
  <div class="page">
    <StatusBar />
    <NavBar type="sub" :title="buy ? t('订单详情') : t('子单详情')" @back="$router.back()" @refresh="toast(t('已刷新'))" @close="$router.push('/main/appeal')" />
    <div class="content col">
      <OrderTicket :gold="buy && ok" :type="buy ? 'buy' : 'sell'" :title="buy ? t('买入订单 · UPI 栏目') : t('卖出子单')" :status="ok ? (buy ? t('申诉成功') : t('买家申诉成功')) : t('申诉失败')" :tone="ok ? 'success' : 'neutral'" :amount="buy ? '₹ 16,000' : '₹ 8,000'"
        :desc="buy ? (ok ? t('{n} ARB 已到账（含奖励 {n} ARB）', '16,800', 800) : t('订单失败')) : (ok ? t('子单已完成 · 奖励 {n} ARB 已发放', 9) : t('{n} ARB 已退回卖单', '8,000'))" />

      <!-- 申诉结果：进度走完 + 处理说明（失败用浅红卡） -->
      <div class="card col box">
        <span class="t14m">{{ t('申诉结果') }}</span>
        <div class="pg row">
          <span class="st row t12m"><i class="dt" />{{ buy ? t('提交申诉') : t('买家申诉') }}</span><span class="ln" />
          <span class="st row t12m"><i class="dt" />{{ t('客服处理') }}</span><span class="ln" />
          <span class="st row t12m"><i class="dt" :class="ok ? 'ok' : 'bad'" />{{ ok ? t('申诉成功') : t('申诉失败') }}</span>
        </div>
        <div class="rs row" :class="{ bad: !ok }">
          <VIcon :name="ok ? 'info' : 'alert'" :size="16" :color="ok ? '#6B727C' : '#E5484D'" />
          <span class="t12 grow" :class="ok ? 'c2' : 'cdanger'">{{ t(RESULT) }}</span>
        </div>
      </div>

      <!-- 申诉材料（买入，不能再上传） -->
      <div v-if="buy" class="card col box">
        <span class="row" style="gap:8px"><span class="t14m">{{ t('申诉材料') }}</span><span class="t12 c3">{{ t('你提交的') }}</span></span>
        <div class="row" style="gap:8px"><MediaThumb :src="M_PAY" /><MediaThumb :src="M_BANK" /><MediaThumb :src="M_VIDEO" video /></div>
      </div>

      <div class="card col box" style="gap:0">
        <span class="t14m" style="margin-bottom:4px">{{ t('订单信息') }}</span>
        <div v-for="r in ROWS" :key="r[0]" class="ir row">
          <span class="t12 c2 grow">{{ t(r[0]) }}</span><span class="n12 tp">{{ r[1] }}</span>
          <button v-if="r[2]" style="margin-left:6px" @click="toast(t('已复制'))"><VIcon name="copy" :size="14" color="#A87A00" /></button>
        </div>
        <!-- 12-12：去掉「所属卖单 · 查看卖出详情」跳转（同 005-2，#10） -->
      </div>

      <VButton variant="secondary" block @click="$router.push('/helpCenter')">{{ t('联系客服') }}</VButton>
      <div v-if="buy" class="row t12" style="gap:6px;justify-content:center"><span class="c3">{{ t('遇到问题？') }}</span><button class="row t12m cbt" style="gap:2px" @click="$router.push('/helpCenter')">{{ t('联系客服') }}<VIcon name="chevron-right" :size="14" /></button></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import StatusBar from '@/components/v11/StatusBar.vue'
import NavBar from '@/components/v11/NavBar.vue'
import VIcon from '@/components/v11/VIcon.vue'
import MediaThumb from '@/components/v11/MediaThumb.vue'
import OrderTicket from '@/components/v11/OrderTicket.vue'
import VButton from '@/components/v11/VButton.vue'
import M_PAY from '@/assets/appeal/m-pay-16000.png'
import M_BANK from '@/assets/appeal/m-bank.png'
import M_VIDEO from '@/assets/appeal/m-video.png'
import { t } from '@/proto/i18n'
import { toast } from '@/proto/store'
import { UPI_ADDR } from '@/mock/cashier'

const s = (useRoute().query.s as string) || 'buyOk'
const buy = s.startsWith('buy'); const ok = s.endsWith('Ok')
// 12-16（K2-322）：按申诉结果显示固定文案，不显示后台原文
const RESULT = buy
  ? (ok ? '处理结果：付款已核实，申诉成功，ARB 已到账。' : '处理结果：没有查到这笔付款，申诉失败，订单失败。有疑问请联系客服。')
  : (ok ? '处理结果：买家付款已核实，子单按买家申诉成功处理，视为已到账。' : '处理结果：买家付款未核实，申诉失败，子单失败，数量退回卖单。')
const ROWS = computed<[string, string, boolean?][]>(() => buy
  ? [['订单号', 'MS2563024152623', true], ['买入通道', t('UPI 栏目')], ['收款方式', 'UPI'], ...UPI_ADDR, ['UTR', '2023112700023', true], ['交易奖励', '+800 ARB'],
     ['创建时间', '2026-11-29 13:40:12'], ['支付时间', '2026-11-29 13:44:50'], ['申诉时间', '2026-11-29 14:30:05'], ['处理时间', '2026-12-01 18:20:41']]
  : [['子单号', 'MS2563024152627', true], ['收款账户', 'rahul.k@ybl · OTP'], ['UTR', '2023112700023', true], ['奖励', '9 ARB'],
     ['创建时间', '2026-11-29 14:58:30'], ['处理时间', '2026-12-01 18:20:41']])
</script>

<style scoped>
.page { min-height: 100vh; display: flex; flex-direction: column; }
.content { padding: 8px 16px 24px; gap: 16px; flex: 1; }
.box { padding: 16px; gap: 12px; }
.pg { gap: 6px; }
.st { gap: 4px; white-space: nowrap; flex: none; }
.ln { flex: 1; height: 2px; background: var(--brand); border-radius: 1px; }
.dt { width: 10px; height: 10px; border-radius: 5px; background: var(--brand); flex: none; }
.dt.ok { background: var(--success); } .dt.bad { background: var(--danger); }
.rs { padding: 10px 12px; gap: 8px; border-radius: 12px; background: var(--bg-subtle); align-items: flex-start; }
.rs.bad { background: var(--danger-tint); }
.ir { height: 32px; }
.tp { color: var(--text-primary); font-weight: 500; }
</style>
