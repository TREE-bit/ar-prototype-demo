<!-- v11/OtpInput：6 格短信验证码（46×54，间距 8），Typing / Full / Error / Empty -->
<template>
  <div class="otp row" :class="{ empty: disabled }">
    <div v-for="i in len" :key="i" class="cell" :class="{ cur: !error && !disabled && i - 1 === value.length, err: error }">
      <span v-if="value[i - 1]" class="n22">{{ value[i - 1] }}</span>
      <span v-else-if="!error && !disabled && i - 1 === value.length" class="caret" />
    </div>
  </div>
</template>
<script setup lang="ts">
withDefaults(defineProps<{ value: string; len?: number; error?: boolean; disabled?: boolean }>(), { len: 6 })
</script>
<style scoped>
.otp { gap: 8px; }
.otp.empty { opacity: .4; }
.cell { width: 46px; height: 54px; border-radius: 12px; background: var(--bg-subtle); display: flex; align-items: center; justify-content: center; }
.cell.cur { background: var(--bg-subtle); box-shadow: inset 0 0 0 1.5px var(--brand); }
.cell.err { background: var(--danger-tint); box-shadow: inset 0 0 0 1px var(--danger); color: var(--danger); }
.caret { width: 2px; height: 22px; background: var(--brand-text); animation: blink 1s step-end infinite; }
@keyframes blink { 50% { opacity: 0; } }
</style>
