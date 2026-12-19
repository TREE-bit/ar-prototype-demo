<!-- 12-18 预评审 N42：UPI ID 太长时省略中间，保留 @ 后面（用户靠 @ybl 这类后缀认账户） -->
<template>
  <span class="upi row" :class="cls"><span class="hd">{{ head }}</span><span v-if="tail" class="tl">{{ tail }}</span></span>
</template>
<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps<{ v: string; cls?: string }>()
const i = computed(() => props.v.lastIndexOf('@'))
const head = computed(() => (i.value > 0 ? props.v.slice(0, i.value) : props.v))
const tail = computed(() => (i.value > 0 ? props.v.slice(i.value) : ''))
</script>
<style scoped>
.upi { min-width: 0; max-width: 100%; }
.hd { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; min-width: 0; }
.tl { flex: none; white-space: nowrap; }
</style>
