<!-- v11/TabBar：浮动黑金胶囊（首页 / 订单 / 权益 / 我的），只用于一级页。未选中图标 = 浅灰墨线 + 金色点睛 -->
<template>
  <div class="tabbar-wrap">
    <div class="tabbar row">
      <button v-for="it in items" :key="it.key" class="tab row" :class="{ on: active === it.key }" @click="go(it)">
        <span class="ic"><VIcon :name="it.icon" :size="active === it.key ? 20 : 22" :color="active === it.key ? '#1F262F' : '#A9B0BA'" />
          <span v-if="it.badge" class="badge num">{{ it.badge }}</span><i v-if="it.dot" class="rd" /></span>
        <span v-if="active === it.key" class="t14m">{{ t(it.label) }}</span>
      </button>
    </div>
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import VIcon from './VIcon.vue'
import { t } from '@/proto/i18n'
const props = withDefaults(defineProps<{ active: 'home' | 'order' | 'task' | 'main'; orderBadge?: number; mainDot?: boolean }>(), { orderBadge: 12 })
const router = useRouter()
const items = computed(() => [
  { key: 'home', label: '首页', icon: 'g-home', to: '/home' },
  { key: 'order', label: '订单', icon: 'g-orders', to: '/order', badge: props.orderBadge },
  { key: 'task', label: '权益', icon: 'g-rights', to: '/task' },
  { key: 'main', label: '我的', icon: 'g-user', to: '/main', dot: props.mainDot },
])
const go = (it: { key: string; to: string }) => { if (it.key !== props.active) router.push(it.to) }
</script>
<style scoped lang="scss">
.tabbar-wrap { position: sticky; bottom: 0; padding: 8px 16px 24px; z-index: 20; pointer-events: none; }
.tabbar { height: 60px; padding: 6px; border-radius: 999px; background: var(--bg-hero); box-shadow: var(--shadow-float); justify-content: space-between; pointer-events: auto; }
.tab { height: 48px; min-width: 56px; justify-content: center; border-radius: 999px; gap: 6px; }
.tab.on { background: var(--brand); padding: 0 20px; color: var(--text-primary); }
.ic { position: relative; display: flex; }
.badge { position: absolute; top: -9px; left: 15px; min-width: 17px; height: 18px; padding: 0 5px; border-radius: 999px; background: var(--danger); color: #fff; font-size: 11px; line-height: 18px; font-weight: 500; text-align: center; box-shadow: 0 0 0 2px var(--bg-hero); }
.rd { position: absolute; top: -3px; right: -4px; width: 8px; height: 8px; border-radius: 4px; background: var(--danger); box-shadow: 0 0 0 2px var(--brand); }
/* 选中的图标整个用墨色：金色点睛在金底上看不见（同 Figma） */
.tab.on :deep(.v-icon path) { stroke: #1F262F; }
/* 选中时角标放到胶囊右上角，不盖住文字（同 Figma） */
.tab.on { position: relative; }
.tab.on .ic:has(.badge) { position: static; }
.tab.on .badge { top: -8px; left: auto; right: 2px; }
</style>
