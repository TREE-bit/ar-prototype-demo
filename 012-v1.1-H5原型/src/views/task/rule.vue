<!-- 006-5 任务规则（12-16 K3-021）。/task/rule：任务清单标题旁「规则」进入。
     沿用线上：内容是后台富文本（getTaskRule），只换 v1.1 皮肤，下面是示意内容 -->
<template>
  <div class="page">
    <StatusBar />
    <NavBar type="sub" :title="t('任务规则')" @back="$router.back()" @refresh="toast(t('已刷新'))" @close="$router.push('/task')" />
    <div class="content col">
      <div class="card col box">
        <span v-for="(r, i) in RULES" :key="i" class="t14 c2">{{ i + 1 }}. {{ t(r) }}</span>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import StatusBar from '@/components/v11/StatusBar.vue'
import NavBar from '@/components/v11/NavBar.vue'
import { t } from '@/proto/i18n'
import { toast } from '@/proto/store'
const RULES = ['新手任务只能完成一次。VIP 任务在活动时间内有效，每个任务只能领一次。', '任务完成后要手动领取，奖励存入可用余额。', '发现刷单等异常行为，平台有权取消奖励。']
</script>
<style scoped>
.page { min-height: 100vh; display: flex; flex-direction: column; }
.content { padding: 8px 16px 32px; gap: 16px; flex: 1; }
.box { padding: 16px; gap: 12px; }
</style>
