<!-- 居中弹框：宽 326，圆角 20 -->
<template>
  <Teleport to="#phone-layer">
    <Transition name="fade"><div v-if="show" class="mask" @click="$emit('close')" /></Transition>
    <Transition name="pop"><div v-if="show" class="dlg col" :class="{ sys, tight }"><slot /></div></Transition>
  </Teleport>
</template>
<script setup lang="ts">
defineProps<{ show: boolean; sys?: boolean; tight?: boolean }>() // sys = 浏览器系统弹框的示意样子
defineEmits(['close'])
</script>
<style scoped>
.mask { position: absolute; inset: 0; background: var(--bg-overlay); z-index: 52; pointer-events: auto; }
.dlg { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); width: 326px; background: #fff; border-radius: 20px; padding: 24px 20px 20px; gap: 16px; align-items: center; z-index: 53; pointer-events: auto; }
.dlg.tight { gap: 12px; }
.dlg.sys { border-radius: 8px; padding: 20px; }
.fade-enter-active, .fade-leave-active, .pop-enter-active, .pop-leave-active { transition: opacity .2s; }
.fade-enter-from, .fade-leave-to, .pop-enter-from, .pop-leave-to { opacity: 0; }
</style>
