<!-- v11/NavBar：Root（一级页：字标 + 扫码（H5、APP 都有）+ 公告铃铛 + 容器胶囊（只有 H5 有））/ Sub（二级页：返回 + 居中标题 + 容器胶囊），高 52 -->
<template>
  <div class="nav row" :class="type">
    <template v-if="type === 'root'">
      <img :src="logo" class="logo" alt="AR Wallet" />
      <div class="grow" />
      <button class="circle" aria-label="scan" @click="$emit('scan')"><VIcon name="g-scan" :size="20" /></button>
      <template v-if="!plain">
      <button class="circle" @click="$emit('bell')">
        <VIcon name="g-bell" :size="20" />
        <span v-if="bell" class="badge num">{{ bell > 99 ? '99+' : bell }}</span>
      </button>
      </template>
    </template>
    <template v-else>
      <div class="side row"><button @click="$emit('back')"><VIcon name="back" /></button></div>
      <div class="t16b grow center ellipsis">{{ title }}</div>
      <div class="side row" style="justify-content:flex-end" />
    </template>
    <!-- 12-16 23:34：APP 里没有刷新 / 关闭这两个按钮，只有 H5 有 -->
    <div v-if="proto.end !== 'app'" class="capsule row">
      <button @click="$emit('refresh')"><VIcon name="refresh" :size="16" /></button>
      <button @click="$emit('close')"><VIcon name="close" :size="16" /></button>
    </div>
  </div>
</template>
<script setup lang="ts">
import VIcon from './VIcon.vue'
import { proto } from '@/proto/store'
import logo from '@/assets/svg/logo.svg'
withDefaults(defineProps<{ type?: 'root' | 'sub'; title?: string; bell?: number; plain?: boolean }>(), { type: 'root' })
defineEmits(['scan', 'bell', 'back', 'refresh', 'close'])
</script>
<style scoped lang="scss">
.nav { height: 52px; padding: 0 16px; gap: 10px; position: relative; }
.logo { width: 94.3px; height: 17.3px; }
.circle { width: 36px; height: 36px; border-radius: 999px; background: #fff; box-shadow: inset 0 0 0 1px var(--border); display: flex; align-items: center; justify-content: center; position: relative; }
.badge { position: absolute; top: -4px; right: -4px; min-width: 18px; height: 18px; padding: 0 5px; border-radius: 999px; background: var(--danger); color: #fff; font-size: 11px; line-height: 18px; font-weight: 500; box-shadow: 0 0 0 1.5px #fff; text-align: center; }
.capsule { height: 30px; padding: 6px 10px; gap: 12px; border-radius: 999px; background: #fff; box-shadow: inset 0 0 0 1px var(--border); }
.sub { gap: 0; }
.sub .side { width: 84px; }
.sub .capsule { position: absolute; right: 16px; }
</style>
