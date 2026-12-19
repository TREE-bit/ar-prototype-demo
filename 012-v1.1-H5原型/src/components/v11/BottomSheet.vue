<!-- 底部弹层：遮罩 50% 墨色 + 白底上圆角 20。handle = 选择类弹层的把手；title 行右侧 × -->
<template>
  <Teleport to="#phone-layer">
    <Transition name="fade"><div v-if="show" class="mask" @click="maskClose && $emit('close')" /></Transition>
    <Transition name="up">
      <div v-if="show" class="sheet" :style="{ padding: pad.replace(/(\d+)px/g, (_m, n) => rem(+n)), gap: rem(gap) }">
        <div v-if="handle" class="handle" />
        <div v-if="title !== undefined || closable" class="title-row row" :style="{ height: rem(titleH) }">
          <div class="t16b grow" :style="{ lineHeight: rem(titleH) }">{{ title }}</div>
          <button v-if="closable" @click="$emit('close')"><VIcon name="close" :size="20" color="#9EA4AC" /></button>
        </div>
        <slot />
      </div>
    </Transition>
  </Teleport>
</template>
<script setup lang="ts">
import VIcon from './VIcon.vue'
import { rem } from '@/proto/px'
withDefaults(defineProps<{ show: boolean; title?: string; handle?: boolean; closable?: boolean; maskClose?: boolean; pad?: string; titleH?: number; gap?: number }>(), { closable: true, maskClose: true, pad: '12px 20px 34px', titleH: 28, gap: 16 })
defineEmits(['close'])
</script>
<style scoped lang="scss">
.mask { position: absolute; inset: 0; background: var(--bg-overlay); z-index: 50; pointer-events: auto; }
.sheet { position: absolute; left: 0; right: 0; bottom: 0; background: #fff; border-radius: 20px 20px 0 0; z-index: 51; display: flex; flex-direction: column; max-height: 92%; overflow-y: auto; pointer-events: auto; }
.handle { width: 36px; height: 4px; border-radius: 2px; background: var(--border); margin: 0 auto; flex: none; }
.title-row { gap: 8px; flex: none; }
.fade-enter-active, .fade-leave-active { transition: opacity .2s; } .fade-enter-from, .fade-leave-to { opacity: 0; }
.up-enter-active, .up-leave-active { transition: transform .25s ease; } .up-enter-from, .up-leave-to { transform: translateY(100%); }
</style>
