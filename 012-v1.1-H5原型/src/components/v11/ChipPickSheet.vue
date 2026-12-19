<!-- 单选标签底部弹层（12-11 补：005 ④f 订单状态 / 006 ⑤k-3 奖励类型） -->
<template>
  <BottomSheet :show="show" handle :title="title" :gap="14" @close="$emit('close')">
    <div class="wrap"><VChip v-for="o in options" :key="o" :state="cur === o ? 'sel' : 'off'" @click="cur = o">{{ t(o) }}</VChip></div>
    <span v-if="tip" class="t12 c3">{{ tip }}</span>
    <VButton block @click="$emit('confirm', cur)">{{ t('确定') }}</VButton>
  </BottomSheet>
</template>
<script setup lang="ts">
import { ref, watch } from 'vue'
import BottomSheet from './BottomSheet.vue'
import VButton from './VButton.vue'
import VChip from './VChip.vue'
import { t } from '@/proto/i18n'
const props = defineProps<{ show: boolean; title: string; options: string[]; value: string; tip?: string }>()
defineEmits(['close', 'confirm'])
const cur = ref(props.value)
watch(() => props.show, (v) => v && (cur.value = props.value))
</script>
<style scoped>
.wrap { display: flex; flex-wrap: wrap; gap: 8px; }
</style>
