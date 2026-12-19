<!-- v11/Protocol：收款 / 付款账户的协议小标（12-17 升级：同一套浅底 + 图标 + 文字，没有描边）。APP 浅金底、手机打勾；OTP 浅灰底、短信气泡 -->
<template>
  <span class="pt row" :class="[type.toLowerCase(), { dark }]">
    <svg v-if="type === 'APP'" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"><rect x="2.6" y=".9" width="6.8" height="10.2" rx="1.7" /><path d="M4.45 6.1L5.55 7.2L7.65 4.95" /></svg>
    <svg v-else width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 1.5C8.7 1.5 10.75 3.2 10.75 5.4C10.75 7.6 8.7 9.3 6 9.3C5.45 9.3 4.95 9.23 4.45 9.1L2.1 10.4L2.5 8.05C1.7 7.35 1.25 6.45 1.25 5.4C1.25 3.2 3.3 1.5 6 1.5Z" stroke="currentColor" stroke-width="1.15" stroke-linejoin="round" /><g fill="currentColor"><circle cx="3.95" cy="5.45" r=".65" /><circle cx="6" cy="5.45" r=".65" /><circle cx="8.05" cy="5.45" r=".65" /></g></svg>
    <span>{{ type }}</span>
  </span>
</template>
<script setup lang="ts">
defineProps<{ type: 'APP' | 'OTP'; dark?: boolean }>()
</script>
<style scoped>
.pt { height: 18px; padding: 0 6px 0 5px; gap: 3px; border-radius: 6px; font-family: var(--font-num); font-size: 11px; line-height: 14px; font-weight: 500; flex: none; width: fit-content; }
.app { color: var(--brand-text); background: rgba(255, 196, 11, .26); }
.app.dark { color: var(--brand); background: rgba(255, 196, 11, .22); }
.otp { color: var(--text-secondary); background: rgba(31, 38, 47, .07); }
.otp.dark { color: #E5E7EA; background: rgba(255, 255, 255, .14); }
</style>
