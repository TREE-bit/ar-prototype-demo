<!-- 账户安全进度（12-17）：和 004「我的」展开后的账户安全卡同一套内容（proto/security.ts 的 SEC），用在 007 实名成功、009 支付密码设置成功 -->
<template>
  <div class="sp col">
    <div class="row" style="gap:8px"><VIcon name="shield" :size="20" /><span class="t14m grow">{{ t('账户安全') }}</span><span class="n17 cok">{{ sec.have.length }}/3</span></div>
    <div class="row" style="gap:4px"><span v-for="i in 3" :key="i" class="seg" :class="{ on: i <= sec.have.length }" /></div>
    <div v-if="nx" class="todo row"><VIcon name="alert" :size="18" color="#B46A00" /><span class="col grow" style="gap:2px;min-width:0"><span class="t14m">{{ t('下一步：' + nx.title) }}</span><span class="t12 c2">{{ t(nx.desc) }}</span></span></div>
    <div class="row" style="gap:6px;flex-wrap:wrap"><span v-for="i in sec.have" :key="i" class="okc row t11m"><VIcon name="check" :size="12" />{{ t(SEC[i - 1].chip) }}</span></div>
  </div>
</template>
<script setup lang="ts">
import VIcon from './VIcon.vue'
import { t } from '@/proto/i18n'
import { computed } from 'vue'
import { SEC, sec, secNext } from '@/proto/security'
const nx = computed(() => SEC[secNext() - 1])
</script>
<style scoped>
.sp { padding: 16px; gap: 12px; border-radius: 16px; background: #fff; flex: none; }
.cok { color: var(--success); }
.seg { flex: 1; height: 6px; border-radius: 3px; background: var(--bg-subtle); }
.seg.on { background: var(--success); }
.todo { padding: 12px; gap: 10px; border-radius: 12px; background: var(--pending-tint); }
.okc { height: 20px; padding: 3px 8px; gap: 4px; border-radius: 999px; background: var(--success-tint); color: var(--success); }
</style>
