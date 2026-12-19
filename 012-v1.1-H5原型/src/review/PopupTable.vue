<!-- 表 7 进页弹窗顺序（和 Figma「000-1 交互流程图」同一份数据） -->
<template>
  <div class="fc">
    <div class="fc-hd"><div class="fc-t">{{ POPUPS.name }}</div><div class="fc-tools"><a :href="`${FIGMA_FILE}?node-id=${POPUPS.figma.replace(':', '-')}`" target="_blank">Figma ↗</a></div></div>
    <p class="fc-sub">{{ POPUPS.sub }}</p>
    <div class="fc-wrap">
      <table class="fc-tb">
        <thead><tr><th v-for="c in POPUPS.cols" :key="c">{{ c }}</th></tr></thead>
        <tbody><tr v-for="(r, i) in POPUPS.rows" :key="i"><td v-for="(v, j) in r" :key="j"><a v-if="j === 5 && v" :href="`${FIGMA_FILE}?node-id=${v.replace(':', '-')}`" target="_blank">{{ v }}</a><template v-else>{{ v || '—' }}</template></td></tr></tbody>
      </table>
    </div>
  </div>
</template>
<script setup lang="ts">
import { FIGMA_FILE } from '@/proto/registry'
import { POPUPS } from '@/proto/flows'
</script>
