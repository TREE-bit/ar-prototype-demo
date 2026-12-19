<!-- 按 key 显示统一拦截弹框（配置见 proto/blocks.ts）。v-model = 当前弹框 key，'' = 不显示 -->
<template>
  <BlockDialog v-if="b" :show="!!modelValue" :icon="b.icon" :tone="b.tone" :title="t(b.title)" :desc="t(b.desc, ...(b.args || []))" :big="b.big"
    :btn="b.btn && t(b.btn)" :btn-variant="b.btnVariant" :link="b.link && t(b.link)" :wait="b.wait" @primary="act(b.act1)" @secondary="act(b.act2)" />
</template>
<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import BlockDialog from './BlockDialog.vue'
import { BLOCKS } from '@/proto/blocks'
import { t } from '@/proto/i18n'
import { toast } from '@/proto/store'
const props = defineProps<{ modelValue: string }>()
const emit = defineEmits(['update:modelValue', 'action'])
const router = useRouter()
const b = computed(() => BLOCKS[props.modelValue])
const act = (a?: string) => {
  emit('update:modelValue', '')
  if (!a || a === 'close') return
  if (a === 'cs') return toast(t('已打开 LiveChat'))
  if (a === 'merchant') return toast(t('已跳转到商户充值'))
  if (a.startsWith('/')) return router.push(a)
  emit('action', a)
}
</script>
