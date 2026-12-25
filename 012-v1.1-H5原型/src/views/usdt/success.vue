<!-- 023 ⑰-12 USDT 买入成功（12-25 保留，同线上）。收银台到账后进来；「返回订单列表」→ 买入记录 -->
<template>
  <div class="page">
    <StatusBar />
    <NavBar type="sub" :title="t('买入成功##结果')" @back="$router.push('/usdt/record')" @refresh="toast(t('已刷新'))" @close="$router.push('/home')" />
    <div class="content col">
      <div class="card top col">
        <span class="ok"><VIcon name="check-circle" :size="30" color="#1F262F" /></span>
        <span class="t20b">{{ t('买入成功##结果') }}</span>
        <span class="t12 c2">{{ t('买入成功，ARB 已到你的可用余额。') }}</span>
      </div>
      <VButton block glow @click="$router.push('/usdt/record')">{{ t('返回订单列表') }}</VButton>
    </div>
  </div>
</template>
<script setup lang="ts">
import StatusBar from '@/components/v11/StatusBar.vue'
import NavBar from '@/components/v11/NavBar.vue'
import VIcon from '@/components/v11/VIcon.vue'
import VButton from '@/components/v11/VButton.vue'
import { t } from '@/proto/i18n'
import { toast } from '@/proto/store'
</script>
<style scoped>
.page { min-height: 100vh; display: flex; flex-direction: column; }
.content { padding: 8px 16px 32px; gap: 16px; }
.top { padding: 32px 16px; gap: 12px; align-items: center; text-align: center; }
.ok { width: 64px; height: 64px; border-radius: 32px; background: var(--brand); display: flex; align-items: center; justify-content: center; }
</style>
