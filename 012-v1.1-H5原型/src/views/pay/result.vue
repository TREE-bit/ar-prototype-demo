<!-- 024 ⑱-12 付款成功（12-19：会员转账 ⑱-5 本期不做）。/scan/result（&n=数量）。「查看账变记录」→ 014（类型：转出方「支付」/ 收款方「到账」，同线上） -->
<template>
  <div class="page">
    <StatusBar />
    <NavBar type="sub" :title="isOrder ? t('付款结果') : t('转账结果')" @back="$router.push('/home')" @refresh="toast(t('已刷新'))" @close="$router.push('/home')" />
    <div class="content col">
      <div class="card top col">
        <span class="ok"><VIcon name="check-circle" :size="30" color="#1F262F" /></span>
        <span class="t20b">{{ isOrder ? t('付款成功') : t('转账成功') }}</span>
        <span class="n30">{{ fmt(n) }} ARB</span>
        <span class="t12 c2">{{ isOrder ? t('已付给商户 {name}', ORDER.merchant) : t('已转给 {name}（{addr}）', PEER.name, short(PEER.id)) }}</span>
      </div>
      <div class="card info col">
        <div class="row"><span class="t12 c2 grow">{{ isOrder ? t('付款单号') : t('转账单号') }}</span><span class="t12m row" style="gap:4px">{{ TX.no }}<button @click="toast(t('已复制'))"><VIcon name="copy" :size="14" color="#A87A00" /></button></span></div>
        <div class="row"><span class="t12 c2 grow">{{ isOrder ? t('订单号') : t('收款人') }}</span><span class="t12m">{{ isOrder ? ORDER.no : `${PEER.name} · ${short(PEER.id)}` }}</span></div>
        <div class="row"><span class="t12 c2 grow">{{ isOrder ? t('付款数量') : t('转账数量') }}</span><span class="t12m">{{ fmt(n) }} ARB</span></div>
        <div class="row"><span class="t12 c2 grow">{{ isOrder ? t('付款时间') : t('转账时间') }}</span><span class="t12m">{{ TX.at }}</span></div>
      </div>
    </div>
    <div class="bottom col">
      <button class="t12m cbt" style="height:16px" @click="$router.push('/main/transaction')">{{ t('查看账变记录 ›') }}</button>
      <!-- 12-16（K2-277）：商户付款单多一个「前往商户」→ 回商户页面（同线上） -->
      <div v-if="isOrder" class="row" style="gap:10px"><VButton variant="secondary" style="width:120px" @click="$router.push('/home')">{{ t('完成') }}</VButton><VButton class="grow" glow @click="toast(t('已打开商户页面'))">{{ t('前往商户') }}</VButton></div>
      <VButton v-else block glow @click="$router.push('/home')">{{ t('完成') }}</VButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import StatusBar from '@/components/v11/StatusBar.vue'
import NavBar from '@/components/v11/NavBar.vue'
import VIcon from '@/components/v11/VIcon.vue'
import VButton from '@/components/v11/VButton.vue'
import { ORDER, PEER, TX, short } from '@/mock/pay'
import { t } from '@/proto/i18n'
import { fmt } from '@/proto/fmt'
import { toast } from '@/proto/store'
const q = useRoute().query
const isOrder = q.m !== 'member' // 12-19：会员转账本期不做，只有付款成功
const n = Number(q.n || (isOrder ? 1000 : 500))
</script>

<style scoped>
.page { min-height: 100vh; display: flex; flex-direction: column; }
.content { padding: 8px 16px 24px; gap: 16px; flex: 1; }
.top { border-radius: 20px; padding: 28px 16px 24px; gap: 12px; align-items: center; text-align: center; }
.ok { width: 64px; height: 64px; border-radius: 32px; background: var(--brand); display: flex; align-items: center; justify-content: center; }
.info { padding: 12px 16px; }
.info > .row { height: 36px; gap: 8px; }
.bottom { position: sticky; bottom: 0; background: #fff; border-top: 1px solid var(--border); padding: 12px 16px 28px; gap: 8px; z-index: 10; }
</style>
