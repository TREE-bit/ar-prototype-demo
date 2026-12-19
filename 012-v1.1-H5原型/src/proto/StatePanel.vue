<!-- 原型工具：右下角「状态」按钮 → 切换本页状态 / 切换语言 / 打开评审页。不是产品界面。 -->
<template>
  <button class="sp-fab" @click="open = !open">{{ open ? '×' : '状态' }}</button>
  <div v-if="open" class="sp-panel">
    <div class="sp-h">{{ page ? `${page.no} ${page.name}` : '原型' }}</div>
    <div class="sp-sec">语言</div>
    <div class="sp-langs">
      <button v-for="l in langs" :key="l.k" :class="{ on: proto.lang === l.k }" @click="proto.lang = l.k">{{ l.n }}</button>
    </div>
    <div class="sp-sec">端（影响扫一扫和右上角按钮）</div>
    <div class="sp-langs">
      <button v-for="e in ends" :key="e.k" :class="{ on: proto.end === e.k }" @click="proto.end = e.k">{{ e.n }}</button>
    </div>
    <template v-if="page?.states?.length">
      <template v-for="g in groupsOf(page)" :key="g.name">
        <div class="sp-sec sp-g">{{ g.name }}</div>
        <button v-for="s in g.items" :key="s.key" class="sp-st" :class="{ on: cur === s.key }" :title="s.raw" @click="go(s.key)"><i v-if="s.code">{{ s.code }}</i>{{ s.title }}</button>
      </template>
    </template>
    <a class="sp-link" href="./review.html">打开评审页（设计说明 + 原型）›</a>
  </div>
</template>
<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { proto } from './store'
import { pageByRoute } from './registry'
import { groupsOf } from './groups'
const route = useRoute(); const router = useRouter()
const open = ref(false)
const page = computed(() => pageByRoute(route.path))
const cur = computed(() => (route.query.s as string) || page.value?.states?.[0]?.key)
const langs = [{ k: 'zh', n: '中文' }, { k: 'en', n: 'English' }, { k: 'hi', n: 'हिन्दी' }] as const
const ends = [{ k: 'h5', n: 'H5' }, { k: 'app', n: 'APP' }] as const
const go = (k: string) => { router.replace({ path: route.path, query: { ...route.query, s: k } }); open.value = false }
</script>
<style scoped lang="scss">
.sp-fab { position: fixed; right: 12px; bottom: 120px; z-index: 200; width: 44px; height: 44px; border-radius: 50%; background: #2F78E8; color: #fff; font-size: 12px; box-shadow: 0 4px 12px rgba(0,0,0,.25); }
.sp-panel { position: fixed; right: 12px; bottom: 172px; z-index: 200; width: 280px; max-height: 70vh; overflow-y: auto; background: #fff; border-radius: 12px; padding: 12px; box-shadow: 0 8px 30px rgba(0,0,0,.25); font-size: 12px; }
.sp-h { font-weight: 700; font-size: 14px; margin-bottom: 8px; }
.sp-sec { color: #6B727C; margin: 10px 0 6px; }
.sp-g { color: #1F262F; font-weight: 700; margin: 14px 0 4px; }
.sp-st i { font-style: normal; color: #A87A00; margin-right: 6px; }
.sp-langs { display: flex; gap: 6px; button { flex: 1; height: 28px; border-radius: 6px; background: #F3F1EB; &.on { background: #2F78E8; color: #fff; } } }
.sp-st { display: block; width: 100%; text-align: left; padding: 7px 8px; border-radius: 6px; &.on { background: #E8F0FD; color: #2F78E8; font-weight: 500; } }
.sp-link { display: block; margin-top: 10px; color: #2F78E8; text-decoration: none; }
</style>
