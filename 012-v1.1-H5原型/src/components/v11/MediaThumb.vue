<!-- 申诉材料缩略图：底部写明「图片」/「视频 00:03」（005 ④g-4、015-2、申诉页共用） -->
<template>
  <span class="mt"><img :src="src" alt="" /><span class="lb">{{ video ? t('视频 {n}', '00:03') : t('图片') }}</span>
    <button v-if="removable" class="x" @click="$emit('remove')"><VIcon name="close" :size="12" color="#fff" /></button>
  </span>
</template>
<script setup lang="ts">
import VIcon from './VIcon.vue'
import { t } from '@/proto/i18n'
defineProps<{ src: string; video?: boolean; removable?: boolean }>()
defineEmits(['remove'])
</script>
<style scoped>
.mt { position: relative; width: 72px; height: 72px; border-radius: 12px; overflow: hidden; flex: none; display: block; }
.mt img { width: 72px; height: 72px; display: block; }
.lb { position: absolute; left: 0; right: 0; bottom: 0; height: 18px; line-height: 18px; font-size: 11px; font-weight: 500; text-align: center; color: #fff; background: #1F262F; white-space: nowrap; }
.x { position: absolute; right: 4px; top: 4px; width: 20px; height: 20px; border-radius: 10px; background: rgba(31, 38, 47, .72); display: flex; align-items: center; justify-content: center; }
</style>
