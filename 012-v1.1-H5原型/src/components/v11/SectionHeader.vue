<!-- v11/SectionHeader：区块标题 16 粗 + 右侧「查看全部 ›」 -->
<template>
  <div class="sh row">
    <div class="t16b grow"><slot /></div>
    <button v-if="more" class="row more t12 c2" @click="$emit('more')">{{ more }}<VIcon name="chevron-right" :size="14" /></button>
  </div>
</template>
<script setup lang="ts">
import VIcon from './VIcon.vue'
defineProps<{ more?: string }>()
defineEmits(['more'])
</script>
<style scoped>.sh { height: 24px; } .more { gap: 2px; }</style>
