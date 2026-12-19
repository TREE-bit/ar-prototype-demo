<!-- v11/StateView：空状态 / 加载中 / 断网 -->
<template>
  <div class="sv col">
    <template v-if="type === 'loading'">
      <div class="spin" /><div class="t14 c2 center">{{ title || t('加载中…') }}</div>
    </template>
    <template v-else>
      <div class="ill"><VIcon :name="icon || (type === 'offline' ? 'g-link' : 'g-orders')" :size="40" /></div>
      <div style="height:4px" />
      <div class="t16b center">{{ title }}</div>
      <div class="t14 c2 center">{{ desc }}</div>
      <VButton v-if="btn" variant="secondary" size="M" @click="$emit('action')">{{ btn }}</VButton>
    </template>
  </div>
</template>
<script setup lang="ts">
import VIcon from './VIcon.vue'
import VButton from './VButton.vue'
import { t } from '@/proto/i18n'
withDefaults(defineProps<{ type?: 'empty' | 'loading' | 'offline'; title?: string; desc?: string; btn?: string; icon?: string }>(), { type: 'empty' })
defineEmits(['action'])
</script>
<style scoped>
.sv { align-items: center; gap: 12px; padding: 40px 24px; }
.ill { width: 88px; height: 88px; border-radius: 44px; background: var(--brand-tint); display: flex; align-items: center; justify-content: center; }
.spin { width: 36px; height: 36px; border-radius: 50%; border: 4px solid var(--bg-subtle); border-top-color: var(--brand); animation: r 1s linear infinite; }
@keyframes r { to { transform: rotate(360deg); } }
</style>
