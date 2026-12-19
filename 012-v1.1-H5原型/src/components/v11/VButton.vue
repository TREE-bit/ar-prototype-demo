<!-- v11/Button：Primary / Sell / Secondary / Soft / OnHero / Disabled / Danger × L48 / M40 / S32，胶囊 -->
<template>
  <button class="vb" :class="[`v-${variant}`, `s-${size}`, { block, glow: glow ?? (variant === 'primary' && size === 'L') }]" :disabled="variant === 'disabled'" @click="$emit('click', $event)">
    <slot />
  </button>
</template>
<script setup lang="ts">
withDefaults(defineProps<{ variant?: 'primary' | 'sell' | 'secondary' | 'soft' | 'onhero' | 'disabled' | 'danger'; size?: 'L' | 'M' | 'S'; block?: boolean; glow?: boolean }>(), { variant: 'primary', size: 'L', glow: undefined }) // Boolean 参数不写默认值会变成 false，L 主按钮就没有金色投影
defineEmits(['click'])
</script>
<style scoped lang="scss">
.vb { display: inline-flex; align-items: center; justify-content: center; border-radius: 999px; font-weight: 500; white-space: nowrap; flex: none; transition: filter .15s; }
.vb:active:not(:disabled) { filter: brightness(.95); }
.block { display: flex; width: 100%; }
.grow { flex: 1 1 0; }
.s-L { height: 48px; padding: 0 24px; font-size: 16px; line-height: 24px; }
.s-M { height: 40px; padding: 0 20px; font-size: 14px; line-height: 20px; }
.s-S { height: 32px; padding: 0 14px; font-size: 12px; line-height: 16px; }
.v-primary { background: var(--brand); color: var(--text-primary); }
.v-primary.glow { box-shadow: var(--shadow-primary); }
.v-sell { background: var(--sell); color: #fff; }
.v-secondary { background: #fff; color: var(--text-primary); box-shadow: inset 0 0 0 1px var(--border); }
.v-soft { background: var(--brand-tint-strong); color: var(--brand-text); }
.v-onhero { background: var(--bg-hero-raised); color: #fff; }
.v-disabled { background: var(--bg-subtle); color: var(--text-tertiary); cursor: not-allowed; }
.v-danger { background: var(--danger); color: #fff; }
</style>
