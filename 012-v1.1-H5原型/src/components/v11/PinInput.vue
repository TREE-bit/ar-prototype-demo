<!-- v11/PinInput：4 位支付密码（56×56，间距 16），只显示圆点 -->
<template>
  <div class="pin row">
    <div v-for="i in 4" :key="i" class="cell" :class="{ cur: !error && i - 1 === value.length, err: error }">
      <span v-if="value[i - 1]" class="dot" />
      <span v-else-if="!error && i - 1 === value.length" class="caret" />
    </div>
  </div>
</template>
<script setup lang="ts">defineProps<{ value: string; error?: boolean }>()</script>
<style scoped>
.pin { gap: 16px; justify-content: center; }
.cell { width: 56px; height: 56px; border-radius: 12px; background: var(--bg-subtle); display: flex; align-items: center; justify-content: center; }
.cell.cur { background: var(--bg-subtle); box-shadow: inset 0 0 0 1.5px var(--brand); }
.cell.err { background: var(--danger-tint); box-shadow: inset 0 0 0 1px var(--danger); }
.dot { width: 12px; height: 12px; border-radius: 6px; background: var(--text-primary); }
.err .dot { background: var(--danger); }
.caret { width: 2px; height: 22px; background: var(--brand-text); animation: blink 1s step-end infinite; }
@keyframes blink { 50% { opacity: 0; } }
</style>
