<template>
  <a-config-provider :locale="localeP" :key="someKey">
    <router-view />
  </a-config-provider>
</template>
<script setup lang="ts">
import { useLanguage } from './hooks/useLanguage.hook';

const { localeP, someKey } = useLanguage()
</script>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
