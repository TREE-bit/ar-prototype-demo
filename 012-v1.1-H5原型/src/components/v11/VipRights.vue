<!-- VIP 权益：VIP 栏目 3 种样子都有 -->
<template>
  <div class="card col rt">
    <span class="t16b" style="margin-bottom:2px">{{ t('VIP 权益') }}</span>
    <span v-for="r in RIGHTS" :key="r" class="row t12" style="gap:8px"><VIcon name="check" :size="14" color="#17A05A" />{{ t(r) }}</span>
  </div>
</template>
<script setup lang="ts">
import VIcon from '@/components/v11/VIcon.vue'
import { t } from '@/proto/i18n'
const RIGHTS = ['等级越高，单笔额度越高', 'VIP 专属任务，奖励更高', '专线客服，问题优先处理']
</script>
<style scoped>
.rt { padding: 16px; gap: 8px; }
</style>
