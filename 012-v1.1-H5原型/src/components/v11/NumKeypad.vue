<!-- v11/NumKeypad：页面内数字键盘（支付密码、验证码共用），不调系统键盘 -->
<template>
  <div class="kp">
    <div v-for="(r, ri) in rows" :key="ri" class="kr row">
      <button v-for="k in r" :key="k" class="key" :class="{ blank: k === '', del: k === 'del' }" :disabled="k === ''" @click="press(k)">
        <VIcon v-if="k === 'del'" name="delete" />
        <span v-else class="n22">{{ k }}</span>
      </button>
    </div>
  </div>
</template>
<script setup lang="ts">
import VIcon from './VIcon.vue'
const emit = defineEmits<{ (e: 'key', k: string): void; (e: 'del'): void }>()
const rows = [['1', '2', '3'], ['4', '5', '6'], ['7', '8', '9'], ['', '0', 'del']]
const press = (k: string) => (k === 'del' ? emit('del') : k && emit('key', k))
</script>
<style scoped>
.kp { background: var(--bg-subtle); padding: 6px 6px 28px; display: flex; flex-direction: column; gap: 6px; flex: none; }
.kr { gap: 6px; }
.key { flex: 1; height: 50px; border-radius: 12px; background: #fff; display: flex; align-items: center; justify-content: center; }
.key:active { background: var(--border); }
.key.blank, .key.del { background: transparent; }
</style>
