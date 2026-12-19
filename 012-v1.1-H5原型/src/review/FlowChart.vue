<!-- 一张交互流程图。排法和 Figma「000-1 交互流程图」页一样（列宽 250、泳道、连线规则同一套）。
     点节点：右侧手机切到对应画面；节点里的编号链接去 Figma。当前画面对应的节点高亮。 -->
<template>
  <div class="fc">
    <div class="fc-hd">
      <div class="fc-t">{{ flow.name }}</div>
      <div class="fc-tools">
        <button :class="{ on: fit }" @click="fit = true">适应宽度</button><button :class="{ on: !fit }" @click="fit = false">原始大小</button>
        <a :href="`${FIGMA_FILE}?node-id=${flow.figma.replace(':', '-')}`" target="_blank">Figma ↗</a>
      </div>
    </div>
    <p class="fc-sub">{{ flow.sub }}</p>
    <div ref="wrap" class="fc-wrap">
      <div class="fc-box" :style="{ width: W * k + 'px', height: H * k + 'px' }">
        <div class="fc-cv" :style="{ width: W + 'px', height: H + 'px', transform: `scale(${k})` }">
          <div v-for="(l, i) in flow.lanes" :key="l[0]" class="fc-lane" :class="{ alt: i % 2 }" :style="{ top: LY[l[0]] - 6 + 'px', height: rows[l[0]] * RH + 12 + 'px' }"><b>{{ l[1] }}</b></div>
          <svg class="fc-svg" :width="W" :height="H">
            <defs><marker :id="'ah' + flow.id" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1 L9 5 L1 9" fill="none" stroke="#6B7280" stroke-width="1.6" /></marker></defs>
            <polyline v-for="(e, i) in lines" :key="i" :points="e.pts" fill="none" stroke="#6B7280" stroke-width="1.5" :stroke-dasharray="e.dash ? '5 4' : undefined" :marker-end="`url(#ah${flow.id})`" />
          </svg>
          <button v-for="n in flow.nodes" :key="n[0]" :ref="(el) => (els[n[0]] = el as HTMLElement)" class="fc-n" :class="['k-' + n[4], { go: !!tg[n[0]], on: isOn(n[0]) }]" :style="{ left: x(n) + 'px', top: y(n) + 'px' }" :title="tg[n[0]] ? `点了右侧切到 ${tg[n[0]].page} ${tg[n[0]].key}` : 'Figma 没有对应的画面'" @click="tg[n[0]] && emit('go', tg[n[0]].page, tg[n[0]].key)">
            <span class="fc-nt">{{ n[4] === 'd' ? '◆ ' : '' }}{{ n[5] }}</span>
            <span v-if="n[6]" class="fc-nr">{{ n[6] }}</span>
          </button>
          <span v-for="(e, i) in lines.filter((l) => l.label)" :key="'l' + i" class="fc-lb" :style="{ left: e.lx + 'px', top: e.ly + 'px' }">{{ e.label }}</span>
        </div>
      </div>
    </div>
    <p v-if="flow.foot" class="fc-foot">{{ flow.foot }}</p>
  </div>
</template>
<script setup lang="ts">
import { computed, nextTick, onMounted, onBeforeUnmount, reactive, ref, watch } from 'vue'
import { FIGMA_FILE } from '@/proto/registry'
import { targetOf, idsOf, figmaOf, type Flow, type FlowNode } from '@/proto/flows'
const props = defineProps<{ flow: Flow; page: string; state: string; fitFirst?: boolean }>()
const emit = defineEmits<{ go: [page: string, key: string] }>()
const CW = 250, NW = 210, RH = 150, LW = 120, TOP = 14
const rows = computed(() => { const r: Record<string, number> = {}; props.flow.lanes.forEach((l) => (r[l[0]] = 1)); props.flow.nodes.forEach((n) => (r[n[1]] = Math.max(r[n[1]], n[3] + 1))); return r })
const LY = computed(() => { let y = TOP; const o: Record<string, number> = {}; props.flow.lanes.forEach((l) => { o[l[0]] = y; y += rows.value[l[0]] * RH + 20 }); o._end = y; return o })
const W = computed(() => LW + (Math.max(...props.flow.nodes.map((n) => n[2])) + 1) * CW + 30)
const H = computed(() => LY.value._end)
const x = (n: FlowNode) => LW + n[2] * CW + (CW - NW) / 2
const y = (n: FlowNode) => LY.value[n[1]] + 6 + n[3] * RH
const tg = computed(() => Object.fromEntries(props.flow.nodes.map((n) => [n[0], targetOf(props.flow, n[7], props.page)])))
const curFig = computed(() => figmaOf(props.page, props.state))
const isOn = (id: string) => { const n = props.flow.nodes.find((x) => x[0] === id)!; return !!curFig.value && idsOf(n[7]).includes(curFig.value) }
// 节点高度要等渲染出来才知道，量完再画线
const els: Record<string, HTMLElement> = {}
const hs = ref<Record<string, number>>({})
const measure = () => nextTick(() => { const o: Record<string, number> = {}; for (const n of props.flow.nodes) o[n[0]] = els[n[0]]?.offsetHeight || 48; hs.value = o })
const lines = computed(() => {
  const B: Record<string, { x: number; y: number; w: number; h: number; c: number }> = {}
  for (const n of props.flow.nodes) B[n[0]] = { x: x(n), y: y(n), w: NW, h: hs.value[n[0]] || 48, c: n[2] }
  return props.flow.edges.map(([a, z, label, st = '']) => {
    const A = B[a], Z = B[z]; if (!A || !Z) return null
    const ay = A.y + Math.min(A.h / 2, 24), zy = Z.y + Math.min(Z.h / 2, 24)
    let p: number[][]
    if (st.includes('g')) { const gy = Z.y - 22, mx = Z.x - 16, cx = A.x + A.w / 2; p = [[cx, A.y + A.h], [cx, gy], [mx, gy], [mx, zy], [Z.x, zy]] }
    else if (Z.c > A.c) { const mx = Z.x - 16; p = [[A.x + A.w, ay], [mx, ay], [mx, zy], [Z.x, zy]] }
    else if (Z.c === A.c) { const cx = A.x + A.w / 2; p = Z.y > A.y ? [[cx, A.y + A.h], [cx, Z.y]] : [[cx, A.y], [cx, Z.y + Z.h]] }
    else { const yb = Math.max(A.y + A.h, Z.y + Z.h) + 14; p = [[A.x + A.w / 2, A.y + A.h], [A.x + A.w / 2, yb], [Z.x + Z.w / 2, yb], [Z.x + Z.w / 2, Z.y + Z.h]] }
    p = p.filter((q, i) => i === 0 || q[0] !== p[i - 1][0] || q[1] !== p[i - 1][1])
    const sl = (i: number) => Math.abs(p[i][0] - p[i - 1][0]) + Math.abs(p[i][1] - p[i - 1][1])
    let bi = p.length - 1
    if (p.length > 2) { bi = 1; for (let i = 1; i < p.length; i++) if (sl(i) > sl(bi)) bi = i }
    if (st.includes('g')) bi = 2; else if (p.length === 4 && Z.c > A.c && sl(2) >= 40) bi = 2
    const hz = p[bi][1] === p[bi - 1][1]
    return { pts: p.map((q) => q.join(',')).join(' '), dash: st.includes('d'), label, lx: (p[bi][0] + p[bi - 1][0]) / 2, ly: (p[bi][1] + p[bi - 1][1]) / 2 - (hz && sl(bi) < 110 ? 12 : 0) }
  }).filter(Boolean) as { pts: string; dash: boolean; label?: string; lx: number; ly: number }[]
})
// 适应宽度：按宽度缩小，最小 60%，再小就横向滚动。控制台里默认原始大小，自动滚到右侧正在显示的那个节点
const fit = ref(!!props.fitFirst); const wrap = ref<HTMLElement>(); const room = ref(0)
const k = computed(() => (fit.value && room.value ? Math.max(0.6, Math.min(1, room.value / W.value)) : 1))
let ro: ResizeObserver | null = null
const focus = () => nextTick(() => { const el = wrap.value?.querySelector('.fc-n.on') as HTMLElement | null; if (!el || !wrap.value) return; const left = (parseFloat(el.style.left) + 105) * k.value - wrap.value.clientWidth / 2; wrap.value.scrollTo({ left: Math.max(0, left), behavior: 'smooth' }) })
watch(() => [props.page, props.state, k.value], focus)
onMounted(() => { measure(); focus(); ro = new ResizeObserver(() => { room.value = wrap.value?.clientWidth || 0 }); ro.observe(wrap.value!) })
onBeforeUnmount(() => ro?.disconnect())
watch(() => props.flow.id, measure)
</script>
<style lang="scss">
.fc { margin: 4px 0 28px; }
.fc-hd { display: flex; align-items: center; gap: 12px; } .fc-t { flex: 1; font-size: 15px; font-weight: 700; }
.fc-tools { display: flex; align-items: center; gap: 2px; font-size: 12px; background: #F3F1EB; border-radius: 7px; padding: 2px; }
.rv-app .fc-tools button { padding: 3px 9px; border-radius: 5px; color: #6B727C; } .rv-app .fc-tools button.on { background: #fff; color: #1F262F; box-shadow: 0 1px 2px rgba(31,38,47,.12); }
.fc-tools a { padding: 3px 9px; }
.fc-sub, .fc-foot { margin: 6px 0 10px; color: #6B727C; font-size: 12px; line-height: 1.6; } .fc-foot { margin: 8px 0 0; }
.fc-wrap { overflow-x: auto; border: 1px solid #EAE7DF; border-radius: 12px; background: #fff; }
.fc-box { position: relative; } .fc-cv { position: absolute; left: 0; top: 0; transform-origin: 0 0; }
.fc-lane { position: absolute; left: 0; right: 0; background: #FAFAF6; } .fc-lane.alt { background: #F4F5F7; }
.fc-lane b { position: absolute; left: 14px; top: 14px; width: 96px; font-size: 13px; line-height: 1.4; }
.fc-svg { position: absolute; left: 0; top: 0; overflow: visible; pointer-events: none; }
.rv-app .fc-n { position: absolute; width: 210px; box-sizing: border-box; display: flex; flex-direction: column; gap: 4px; padding: 9px 12px; border-radius: 10px; border: 1px solid; cursor: default; line-height: 1.45; }
.fc-nt { font-size: 13px; font-weight: 500; } .fc-nr { font-size: 11px; }
.rv-app .fc-n.k-c { background: #FFF6DA; border-color: #C9A227; } .fc-n.k-c .fc-nr { color: #8A6D00; }
.rv-app .fc-n.k-n { background: #F2F2F2; border-color: #BDBDBD; } .fc-n.k-n .fc-nr { color: #666; }
.rv-app .fc-n.k-w { background: #FDECEC; border-color: #D9534F; color: #7A1F1C; } .fc-n.k-w .fc-nr { color: #9A4A47; }
.rv-app .fc-n.k-s { background: #1F2633; border-color: #1F2633; color: #fff; border-radius: 20px; } .fc-n.k-s .fc-nr { color: #C9CED8; }
.rv-app .fc-n.k-d { background: #fff; border: 1.5px dashed #1F2633; }
.rv-app .fc-n.go { cursor: pointer; } .rv-app .fc-n.go:hover { box-shadow: 0 0 0 3px rgba(255,196,11,.45); }
.rv-app .fc-n.on { box-shadow: 0 0 0 3px #2F78E8; }
.fc-lb { position: absolute; transform: translate(-50%, -50%); padding: 0 4px; border-radius: 4px; background: #fff; color: #4B5563; font-size: 11px; font-weight: 500; white-space: nowrap; pointer-events: none; }
/* 弹窗顺序表 */
.fc-tb { width: 100%; border-collapse: collapse; font-size: 12px; line-height: 1.55; } .fc-tb th { text-align: left; background: #1F262F; color: #fff; font-weight: 500; padding: 7px 10px; } .fc-tb td { padding: 7px 10px; border-bottom: 1px solid #F0EDE4; vertical-align: top; } .fc-tb td:nth-child(3) { font-weight: 500; } .fc-tb tr:nth-child(even) td { background: #FAFAF6; }
</style>
