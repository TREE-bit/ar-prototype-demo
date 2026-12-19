<!-- 一个模块的 PRD 原文（按「## 节」折叠）。状态表（第一列是「原型状态」）的行可以点：右侧手机切到那个画面；正在显示的那行高亮。 -->
<template>
  <div class="md">
    <div class="md-top">
      <div class="md-meta"><b>{{ doc.title || file }}</b><span v-if="doc.meta['版本']">{{ doc.meta['版本'] }}</span><span v-if="doc.meta['状态']" class="md-st">{{ doc.meta['状态'] }}</span><span v-if="doc.meta['日期']">{{ doc.meta['日期'] }}</span></div>
      <div class="md-nav">
        <button v-for="(s, i) in doc.sections" :key="i" :class="{ on: open[i] }" @click="toggle(i, true)">{{ s.h.replace(/（.*）/, '') }}</button>
        <button class="md-all" @click="setAll(!allOpen)">{{ allOpen ? '全部收起' : '全部展开' }}</button>
      </div>
    </div>
    <div ref="root" class="md-body" @click="onClick">
      <div v-if="doc.intro" class="md-intro" v-html="doc.intro" />
      <section v-for="(s, i) in doc.sections" :key="file + i" class="md-sec" :class="{ open: open[i] }" :data-i="i">
        <button class="md-h" :aria-expanded="!!open[i]" @click="toggle(i)"><span>{{ s.h }}</span><span class="rv-ar" :class="{ open: open[i] }" /></button>
        <div v-if="open[i]" class="md-c" v-html="s.html" />
      </section>
    </div>
  </div>
</template>
<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { PAGES } from '@/proto/registry'
import { parsePrd } from './md'
const props = defineProps<{ md: string; file: string; page?: string; state?: string; openAll?: boolean }>()
const emit = defineEmits<{ go: [page: string, key: string] }>()
const doc = computed(() => parsePrd(props.md))
// 默认展开「0 一眼看懂」和「2 状态表」
const open = ref<Record<number, boolean>>({})
const reset = () => { const o: Record<number, boolean> = {}; doc.value.sections.forEach((s, i) => (o[i] = !!props.openAll || /^[02]\s/.test(s.h))); open.value = o; deco() }
const allOpen = computed(() => doc.value.sections.every((_, i) => open.value[i]))
const setAll = (b: boolean) => { doc.value.sections.forEach((_, i) => (open.value[i] = b)); deco() }
const root = ref<HTMLElement>()
const toggle = (i: number, jump = false) => {
  if (jump) { open.value[i] = true; nextTick(() => root.value?.querySelector(`[data-i="${i}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })) }
  else open.value[i] = !open.value[i]
  deco()
}
// 状态表的行 → 原型状态。小节标题里写了路由（`/order/detail`）就按路由找页面，否则在本模块的页面里找
const mod = computed(() => props.file.slice(0, 3))
const modPages = computed(() => PAGES.filter((p) => p.no.slice(0, 3) === mod.value).sort((a, b) => (a.no === props.page ? -1 : b.no === props.page ? 1 : 0)))
function deco() {
  nextTick(() => {
    const el = root.value; if (!el) return
    let route = ''
    for (const n of Array.from(el.querySelectorAll('h3, table')) as HTMLElement[]) {
      if (n.tagName === 'H3') { route = n.querySelector('code')?.textContent?.trim() || ''; continue }
      const th = n.querySelector('th')?.textContent?.trim()
      if (th !== '原型状态') continue
      const byRoute = PAGES.find((p) => p.route === route)
      for (const tr of Array.from(n.querySelectorAll('tbody tr')) as HTMLElement[]) {
        const key = tr.querySelector('td')?.textContent?.trim() || ''
        const pg = [byRoute, ...modPages.value].find((p) => p?.states?.some((s) => s.key === key))
        if (!pg) continue
        tr.dataset.page = pg.no; tr.dataset.key = key; tr.classList.add('md-go'); tr.title = '点了右侧切到这个画面'
      }
    }
    mark()
  })
}
function mark() {
  const el = root.value; if (!el) return
  let hit: HTMLElement | null = null
  for (const tr of Array.from(el.querySelectorAll('tr.md-go')) as HTMLElement[]) { const on = tr.dataset.page === props.page && tr.dataset.key === props.state; tr.classList.toggle('on', on); if (on && !hit) hit = tr }
  hit?.scrollIntoView({ block: 'nearest' })
}
const onClick = (e: MouseEvent) => {
  const a = (e.target as HTMLElement).closest('a'); if (a) return
  const tr = (e.target as HTMLElement).closest('tr.md-go') as HTMLElement | null
  if (tr) emit('go', tr.dataset.page!, tr.dataset.key!)
}
onMounted(reset)
watch(() => props.file, reset)
watch(() => [props.page, props.state], () => nextTick(mark))
</script>
<style lang="scss">
.md-top { position: sticky; top: -8px; z-index: 2; background: #fff; padding: 8px 0 8px; margin-top: -8px; border-bottom: 1px solid #F3F1EB; }
.md-meta { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 12px; color: #9EA4AC; font-size: 12px; } .md-meta b { color: #1F262F; font-size: 14px; } .md-st { padding: 0 6px; border-radius: 4px; background: #F3F1EB; color: #6B727C; }
.md-nav { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
.rv-app .md-nav button { padding: 3px 9px; border-radius: 6px; background: #F3F1EB; font-size: 12px; color: #454C56; } .rv-app .md-nav button.on { background: #FFF1C2; color: #1F262F; } .rv-app .md-nav .md-all { background: none; color: #2F78E8; }
.md-body { padding-top: 8px; font-size: 13px; line-height: 1.7; color: #1F262F; }
.md-intro blockquote { margin: 4px 0 8px; }
.md-sec { border: 1px solid #EAE7DF; border-radius: 12px; margin-bottom: 8px; scroll-margin-top: 90px; }
.rv-app .md-h { width: 100%; display: flex; align-items: center; gap: 8px; min-height: 42px; padding: 8px 16px; box-sizing: border-box; font-weight: 700; font-size: 14px; } .md-h span:first-child { flex: 1; } .md-sec.open .md-h { background: #F8F7F3; border-radius: 12px 12px 0 0; }
.md-c { padding: 4px 16px 12px; overflow-x: auto; }
.md-c h3 { font-size: 14px; margin: 16px 0 6px; } .md-c h4 { font-size: 13px; margin: 12px 0 4px; }
.md-c p { margin: 6px 0; } .md-c hr { border: 0; border-top: 1px solid #F0EDE4; margin: 12px 0; }
.md-body blockquote { margin: 8px 0; padding: 6px 12px; border-left: 3px solid #FFC40B; background: #FFFBEA; color: #454C56; }
.md-c ul { margin: 6px 0; padding-left: 20px; } .md-c li.sub { margin-left: 18px; list-style: circle; } .md-c li.ol { list-style: none; } .md-c li.ol::before { content: attr(data-n) ' '; color: #A87A00; }
.md-body code { padding: 0 4px; border-radius: 4px; background: #F3F1EB; font-size: 12px; color: #6B4E00; }
.md-body s { color: #B4B8BE; }
.md-tw { overflow-x: auto; margin: 8px 0; }
.md-body table { border-collapse: collapse; font-size: 12px; line-height: 1.55; min-width: 100%; }
.md-body th { text-align: left; white-space: nowrap; background: #F3F1EB; padding: 6px 8px; font-weight: 500; }
.md-body td { padding: 6px 8px; border-bottom: 1px solid #F0EDE4; vertical-align: top; min-width: 48px; }
.md-body tr.md-go { cursor: pointer; } .md-body tr.md-go:hover td { background: #FFFBEA; } .md-body tr.md-go td:first-child { color: #A87A00; font-family: Roboto, monospace; white-space: nowrap; }
.md-body tr.md-go.on td { background: #FFF1C2; } .md-body tr.md-go.on td:first-child { box-shadow: inset 3px 0 0 #2F78E8; }
</style>
