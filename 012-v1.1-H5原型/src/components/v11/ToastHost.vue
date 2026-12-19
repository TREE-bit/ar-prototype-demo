<!-- v11/Toast：黑底胶囊 40 高，约 2 秒消失；位置：导航栏下方居中 -->
<template>
  <Transition name="fade">
    <div v-if="proto.toast.text" :key="proto.toast.id" class="toast row" :style="{ top: rem(proto.statusBar ? 60 : 16) }">
      <VIcon v-if="proto.toast.icon" name="check-circle" :size="16" color="#fff" />
      <span class="t14m">{{ proto.toast.text }}</span>
    </div>
  </Transition>
</template>
<script setup lang="ts">
import VIcon from './VIcon.vue'
import { proto } from '@/proto/store'
import { rem } from '@/proto/px'
</script>
<style scoped>
.toast { position: absolute; left: 50%; transform: translateX(-50%); height: 40px; padding: 10px 16px; gap: 8px; border-radius: 999px; background: var(--bg-hero); color: #fff; white-space: nowrap; z-index: 90; max-width: 358px; }
.fade-enter-active, .fade-leave-active { transition: opacity .2s; } .fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
