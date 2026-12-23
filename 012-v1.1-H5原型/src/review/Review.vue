<!-- 评审页。三栏：左 = 按业务模块分的页面导航；中 = 控制台（画面状态 / 交互说明 / 改动记录）；右 = 预览（上面一排预览设置 + 手机）。
     分类配置在 proto/groups.ts，机型在 devices.ts。「有手机壳 / 无手机壳」只控制外壳，其他都不变 -->
<template>
  <div class="rv-app">
    <header class="rv-top">
      <div class="rv-brand"><i class="rv-logo">AR</i><span>AR Wallet<b>H5 原型评审</b></span><em class="rv-ver">v1.1 · RC1</em></div>
      <div class="rv-seg"><button v-for="m in modes" :key="m.k" :class="{ on: mode === m.k }" @click="setMode(m.k)">{{ m.n }}</button></div>
      <div class="rv-sp" />
      <div class="rv-tipw">
        <button class="rv-tb" :class="{ on: tip }" @click="tip = !tip">原型约定</button>
        <template v-if="tip">
          <div class="rv-mask" @click="tip = false" />
          <div class="rv-tip">
            <h3>演示用的输入</h3>
            <dl><dt>短信验证码 000000 / 888888 / 999999</dt><dd>连接账户时分别演示：错误、过期、没连上；其他 6 位都算通过</dd><dt>APP 断连 / 添加弹框</dt><dd>直接点「已登录，继续」「已登录，检测一下」= 登录好了（12-19：不走控制台一路顺利）；没检测到、没装、唤醒失败等异常在控制台选对应状态复现</dd><dt>添加收款账户选银行</dt><dd>都能选；维护中、iPhone 不支持在控制台选对应状态复现</dd><dt>输入收款地址</dt><dd>默认带商户付款单地址，一路能付；输入会员地址的后端提示在控制台选「会员地址」复现</dd><dt>支付密码 0000</dt><dd>演示「密码错误」，其他都算通过</dd><dt>登录密码 00000000</dt><dd>演示「手机号或密码错误」</dd><dt>实名姓名 FAIL / APP / LIMIT</dt><dd>分别演示：失败退回自拍、转去下载 APP、当天次数已满</dd></dl>
            <h3>数据和文案</h3>
            <p>金额、订单、账户都是示意数据。英文和印地语是机翻初稿，印地语待同事校对。</p>
            <h3>技术</h3>
            <p>沿用线上 ar_wallet 的技术栈和路由名，设计稿宽 390。</p>
          </div>
        </template>
      </div>
      <button class="rv-tb" :class="{ on: allPrd }" @click="allPrd = !allPrd; allFlows = false">PRD 总纲</button>
      <button class="rv-tb" :class="{ on: allFlows }" @click="allFlows = !allFlows; allPrd = false">全部流程图</button>
      <a class="rv-tb" :href="FIGMA_FILE" target="_blank">Figma 设计稿 ↗</a>
    </header>

    <div class="rv-body">
      <!-- 导航 -->
      <nav class="rv-nav">
        <div class="rv-navh"><span>页面目录</span><em>{{ PAGES.length }} 页</em><button v-if="!kw.trim()" class="rv-navx" @click="toggleAll">{{ allShut ? '全部展开' : '全部收起' }}</button></div>
        <div class="rv-find"><svg class="rv-mag" viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.5" /><path d="M10.5 10.5 14 14" /></svg><input v-model="kw" placeholder="搜页面、状态或编号" aria-label="搜页面、状态或编号" /><button v-if="kw" aria-label="清空" @click="kw = ''">×</button></div>
        <div class="rv-navl">
          <template v-if="kw.trim()">
            <div v-if="!found.length" class="rv-none">没有找到「{{ kw }}」</div>
            <div v-else class="rv-fcount">找到 {{ found.length }} 页</div>
            <div v-for="f in found" :key="f.p.no">
              <button class="rv-pg" :class="{ on: cur.no === f.p.no }" @click="openPage(f.p)"><span class="rv-no">{{ f.p.no }}</span><span class="rv-nm">{{ nm(f.p) }}</span></button>
              <button v-for="s in f.hit" :key="s.key" class="rv-hit" :class="{ on: cur.no === f.p.no && state === s.key }" :title="s.raw" @click="openPage(f.p, s.key)"><i>{{ s.code }}</i>{{ s.title }}</button>
            </div>
          </template>
          <div v-for="m in MODULES" v-else :key="m.name" class="rv-mod">
            <button class="rv-mh" :aria-expanded="!shut[m.name]" @click="shut[m.name] = !shut[m.name]"><span class="rv-mn">{{ m.name }}</span><em>{{ m.pages.length }}</em><span class="rv-ar" :class="{ open: !shut[m.name] }" /></button>
            <template v-if="!shut[m.name]">
              <template v-for="no in m.pages" :key="no">
                <button class="rv-pg" :class="{ on: cur.no === no, par: cur.no !== no && parentNo(cur.no) === no }" @click="openPage(byNo(no))">
                  <span class="rv-no">{{ no }}</span><span class="rv-nm">{{ nm(byNo(no)) }}</span><span class="rv-cnt">{{ cnt(byNo(no)) }}</span><span v-if="childrenOf(no).length" class="rv-ar sm" :class="{ open: parentNo(cur.no) === no }" />
                </button>
                <div v-if="parentNo(cur.no) === no" class="rv-kids">
                  <button v-for="c in childrenOf(no)" :key="c.no" class="rv-pg sub" :class="{ on: cur.no === c.no }" @click="openPage(c)"><span class="rv-no">{{ c.no.slice(3) }}</span><span class="rv-nm">{{ nm(c) }}</span><span class="rv-cnt">{{ cnt(c) }}</span></button>
                </div>
              </template>
            </template>
          </div>
        </div>
      </nav>

      <!-- 控制台 -->
      <section v-show="mode !== 'proto'" class="rv-con">
        <div class="rv-hd">
          <div class="rv-crumb">{{ moduleName }}<template v-if="cur.no !== parentNo(cur.no)"> › {{ nm(byNo(parentNo(cur.no))) }}</template></div>
          <h1><span class="rv-h1no">{{ cur.no }}</span>{{ nm(cur) }}<small v-if="cur.no === '017'">本期不做，画面保留</small></h1>
          <div class="rv-meta"><span class="rv-chip"><b>路由</b><code>#{{ cur.route }}</code></span><span class="rv-chip"><b>画面</b>{{ flat.length }} 个</span><span v-if="myFlows.length" class="rv-chip"><b>流程图</b>{{ myFlows.length }} 张</span><a v-if="cur.figmaPage" class="rv-chip lk" :href="`${FIGMA_FILE}?node-id=${cur.figmaPage}`" target="_blank">本页 Figma ↗</a></div>
          <div class="rv-now">
            <span class="rv-now-l"><i class="rv-live" />右侧显示</span>
            <span class="rv-now-t" :title="now?.raw"><i v-if="now?.code">{{ now.code }}</i>{{ now?.title || '页面默认样子' }}</span>
            <a v-if="now?.figma" :href="`${FIGMA_FILE}?node-id=${now.figma}`" target="_blank">看设计稿 ↗</a>
            <span v-if="flat.length > 1" class="rv-step"><button aria-label="上一个画面" title="上一个画面" @click="step(-1)"><span class="rv-ar l" /></button>{{ idx + 1 || '–' }}/{{ flat.length }}<button aria-label="下一个画面" title="下一个画面" @click="step(1)"><span class="rv-ar" /></button></span>
          </div>
          <div class="rv-tabs" role="tablist">
            <button v-for="x in TABS" :key="x.k" role="tab" :aria-selected="tab === x.k" :class="{ on: tab === x.k }" @click="setTab(x.k)">{{ x.n }}<em>{{ x.c }}</em></button>
          </div>
        </div>

        <div ref="pane" class="rv-pane">
          <!-- 画面状态 -->
          <template v-if="tab === 'state'">
            <section v-for="g in groups" :key="g.name" class="rv-g" :class="g.tone">
              <button class="rv-gh" :aria-expanded="!shutG[cur.no + g.name]" @click="shutG[cur.no + g.name] = !shutG[cur.no + g.name]"><span class="rv-dot" :class="g.tone" /><span class="rv-gn">{{ g.name }}</span><span class="rv-tone" :class="g.tone">{{ TONE[g.tone] }}</span><em>{{ g.items.length }}</em><span class="rv-ar" :class="{ open: !shutG[cur.no + g.name] }" /></button>
              <div v-if="!shutG[cur.no + g.name]" class="rv-ss">
                <button v-for="s in g.items" :key="s.key" class="rv-s" :class="{ on: state === s.key }" :title="s.raw" @click="openState(s.key)">
                  <i>{{ s.code || '·' }}</i><span>{{ s.title }}</span><b v-if="s.isNew" title="12-16、12-17 新增或改动">新</b><u v-if="s.noFigma" :title="s.noFigma">无稿</u>
                </button>
              </div>
            </section>
            <p class="rv-lg"><b>新</b>12-16、12-17 新增或改动　<u>无稿</u>Figma 没有单独画，鼠标停上去看说明</p>
          </template>

          <!-- PRD 原文：打包时读 003 v1.1 PRD/A版-7段 -->
          <template v-else-if="tab === 'prd' && myPrd">
            <PrdView :md="myPrd.md" :file="myPrd.name" :page="cur.no" :state="state" @go="goPrd" />
          </template>

          <!-- 流程图：和 Figma「000-1 交互流程图」同一份数据 -->
          <template v-else-if="tab === 'flow'">
            <div class="rv-nbar"><span>点节点，右侧切到那个画面；蓝框 = 右侧正在显示的画面</span><button @click="allFlows = true">看全部流程图</button></div>
            <FlowChart v-for="f in myFlows" :key="f.id" :flow="f" :page="cur.no" :state="state" @go="goFlow" />
            <PopupTable v-if="myPopups" />
          </template>

          <!-- 交互说明 / 改动记录 -->
          <template v-else>
            <div v-if="!notes.length" class="rv-none">{{ tab === 'rule' ? '这一页没有单独的交互说明' : '这一页还没有改动记录' }}</div>
            <div v-else class="rv-nbar"><span>{{ tab === 'rule' ? '点文中带底色的编号，右侧会切到那个画面' : '新的在上面' }}</span><button v-if="notes.length > 1" @click="allOpen = !allOpen; openN = {}">{{ allOpen ? '全部收起' : '全部展开' }}</button></div>
            <section v-for="(n, i) in notes" :key="cur.no + n.title" class="rv-n" :class="{ open: isOpen(i) }">
              <button class="rv-nh" :aria-expanded="isOpen(i)" @click="openN[i] = !isOpen(i)"><span v-if="n.date" class="rv-date">{{ n.date }}</span><span class="rv-nt-t">{{ n.title }}</span><em>{{ n.body.length }} 条</em><span class="rv-ar" :class="{ open: isOpen(i) }" /></button>
              <div v-if="isOpen(i)" class="rv-nb"><NoteText v-for="(b, j) in n.body" :key="j" :text="b" :codes="codes" @go="openState" /></div>
            </section>
          </template>
        </div>
      </section>

      <!-- PRD 总纲 / 附录（盖在控制台和预览上面） -->
      <section v-if="allPrd" class="rv-all">
        <div class="rv-all-hd"><b>PRD</b><div class="rv-seg lt"><button v-for="d in globalDocs" :key="d.k" :class="{ on: gdoc === d.k }" @click="gdoc = d.k">{{ d.n }}</button></div><span>各模块的 PRD 在控制台「PRD」页签；这里是总纲和附录（后端改动、删除的功能、后台配置、待定汇总）</span><button aria-label="关闭" @click="allPrd = false">×</button></div>
        <div class="rv-all-b"><PrdView v-if="PRD[gdoc]" :key="gdoc" :md="PRD[gdoc].md" :file="PRD[gdoc].name" /></div>
      </section>

      <!-- 全部流程图（盖在控制台和预览上面） -->
      <section v-if="allFlows" class="rv-all">
        <div class="rv-all-hd"><b>交互流程图</b><span>只画 v1.1 交互关系改动大的流程；金色 = 新增或改了，灰色 = 同线上，红色 = 拦截或异常。点节点会关掉这里、跳到那个画面</span><nav><a v-for="f in FLOWS" :key="f.id" :href="'#' + f.id" @click.prevent="jump(f.id)">{{ f.name.split('（')[0].split(' · ')[0] }}</a><a href="#t7" @click.prevent="jump('t7')">表 7</a></nav><button aria-label="关闭" @click="allFlows = false">×</button></div>
        <div ref="allPane" class="rv-all-b">
          <div v-for="f in FLOWS" :id="f.id" :key="f.id"><FlowChart fit-first :flow="f" :page="cur.no" :state="state" @go="(p, s) => { allFlows = false; goFlow(p, s) }" /></div>
          <div id="t7"><PopupTable /></div>
        </div>
      </section>

      <!-- 预览 -->
      <section v-show="mode !== 'doc'" class="rv-proto">
        <div class="rv-set">
          <div class="rv-seg lt"><button v-for="l in langs" :key="l.k" :class="{ on: lang === l.k }" @click="setLang(l.k)">{{ l.n }}</button></div>
          <div class="rv-seg lt" title="扫一扫：APP 打开相机（⑱-1），H5 打开输入收款地址（⑱-13）；右上角刷新 / 关闭只有 H5 有；「没装银行 APP」只有 APP 有，「没打开银行 APP」只有 H5 有"><button v-for="e in ends" :key="e.k" :class="{ on: end === e.k }" @click="setEnd(e.k)">{{ e.n }}</button></div>
          <div class="rv-seg lt" title="只控制手机外壳，其他都不变"><button :class="{ on: shell }" @click="setShell(true)">有手机壳</button><button :class="{ on: !shell }" @click="setShell(false)">无手机壳</button></div>
          <div class="rv-ibs"><button title="重新加载当前画面" aria-label="重新加载当前画面" @click="load">↻</button><a :href="openSrc" target="_blank" title="新窗口打开原型" aria-label="新窗口打开原型">↗</a></div>
        </div>
        <div class="rv-dev">
          <label>机型<select :value="device.key" @change="setDevice(($event.target as HTMLSelectElement).value)"><option v-for="d in DEVICES" :key="d.key" :value="d.key">{{ d.name }}</option></select></label>
          <span v-if="device.res">{{ device.inch }} 英寸 · 分辨率 {{ device.res }} · 页面宽高 {{ device.width }} × {{ device.height }}<template v-if="scale < 0.995"> · 缩放 {{ Math.round(scale * 100) }}%</template></span>
          <span v-else>设计稿尺寸，不对应具体机型</span>
        </div>
        <div ref="stage" class="rv-stage"><div :style="box"><div class="rv-phone" :class="{ noshell: !shell }" :style="phone"><iframe ref="frame" :src="src" title="原型" /><i v-if="shell && device.cut" class="rv-cut" :class="device.cut" /></div></div></div>
      </section>
    </div>
  </div>
</template>
<script setup lang="ts">
import { computed, nextTick, onMounted, reactive, ref, watch } from 'vue'
import { PAGES, FIGMA_FILE, type ProtoPage } from '@/proto/registry'
import { MODULES, childrenOf, parentNo, groupsOf, viewState } from '@/proto/groups'
import { appOnly, h5Only, scanEnd } from '@/proto/appConnect'
import { DEVICES } from './devices'
import NoteText from './NoteText.vue'
import FlowChart from './FlowChart.vue'
import PrdView from './PrdView.vue'
import { PRD, prdOf } from './prd'
import PopupTable from './PopupTable.vue'
import { FLOWS, flowsOf, hasPopups } from '@/proto/flows'
const modes = [{ k: 'doc', n: '只看控制台' }, { k: 'split', n: '控制台 + 原型' }, { k: 'proto', n: '只看原型' }]
const langs = [{ k: 'zh', n: '中文' }, { k: 'en', n: 'English' }, { k: 'hi', n: 'हिन्दी' }]
const ends = [{ k: 'h5', n: 'H5' }, { k: 'app', n: 'APP' }]
const byNo = (no: string) => PAGES.find((p) => p.no === no)!
// 登记表里的页面名带「（12-16 新做）」这类备注，展示时去掉
const nm = (p: ProtoPage) => p.name.replace(/（[^）]*）/g, '')
const first = (p: ProtoPage) => groupsOf(p)[0]?.items[0]?.key || ''
const cnt = (p: ProtoPage) => groupsOf(p).reduce((a, g) => a + g.items.length, 0)
const TONE: Record<string, string> = { main: '主画面', step: '流程', sheet: '弹层', done: '结果', warn: '异常 / 拦截', empty: '空状态' }

const q = new URLSearchParams(location.search)
const mode = ref(q.get('mode') || 'split')
const tab = ref(q.get('tab') || 'state')
const shell = ref(q.get('shell') !== '0')
const device = ref(DEVICES.find((d) => d.key === q.get('device')) || DEVICES[0])
// 有壳 / 无壳时屏幕的大小和位置一样，切换不重新加载原型
// 默认机型：窗口不够高时截短；具体机型：保持真机比例，放不下就整体缩小
const stage = ref<HTMLElement>(); const room = ref(0)
const full = computed(() => { const [t, , b] = device.value.bezel; return device.value.height + t + b })
const scale = computed(() => (device.value.cut && room.value ? Math.min(1, (room.value - 8) / full.value) : 1))
const phone = computed(() => { const d = device.value; const [t, x, b] = d.bezel; return { width: `${d.width}px`, height: d.cut ? `${d.height}px` : `min(${d.height}px, calc(100vh - 156px))`, borderWidth: `${t}px ${x}px ${b}px`, borderColor: d.color, borderRadius: `${d.radius + x}px`, transform: scale.value < 1 ? `scale(${scale.value})` : undefined } })
const box = computed(() => { const d = device.value; return d.cut ? { width: `${(d.width + d.bezel[1] * 2) * scale.value}px`, height: `${full.value * scale.value}px` } : {} })
onMounted(() => { const f = () => { room.value = stage.value?.clientHeight || 0 }; f(); new ResizeObserver(f).observe(stage.value!) })
const lang = ref(q.get('lang') || 'zh')
const end = ref(q.get('end') || 'h5')
const cur = ref<ProtoPage>(PAGES.find((p) => p.no === q.get('page')) || PAGES[0])
const state = ref(q.get('s') ?? first(cur.value))
const nonce = ref(0); const tip = ref(false); const kw = ref('')
const frame = ref<HTMLIFrameElement>(); const pane = ref<HTMLElement>()

// ---- 控制台内容
const moduleName = computed(() => MODULES.find((m) => m.pages.includes(parentNo(cur.value.no)))?.name)
const groups = computed(() => groupsOf(cur.value))
const flat = computed(() => groups.value.flatMap((g) => g.items))
const idx = computed(() => flat.value.findIndex((s) => s.key === state.value))
const now = computed(() => flat.value[idx.value])
const codes = computed(() => { const o: Record<string, string> = {}; for (const s of flat.value) if (s.code) o[s.code] ??= s.key; return o })
const step = (d: number) => { const n = flat.value.length; openState(flat.value[idx.value < 0 ? 0 : (idx.value + d + n) % n].key) }
// 说明按标题分：日期开头的是改动记录（新的在上），其他是现在的交互规则
const DATE = /^(\d{2}-\d{2})\s*(.*)$/
const rules = computed(() => (cur.value.notes || []).filter((n) => !DATE.test(n.title)).map((n) => ({ ...n, date: '' })))
const logs = computed(() => (cur.value.notes || []).filter((n) => DATE.test(n.title)).map((n) => { const m = n.title.match(DATE)!; return { title: m[2] || '改动', date: m[1], body: n.body } }).sort((a, b) => b.date.localeCompare(a.date)))
const notes = computed(() => (tab.value === 'rule' ? rules.value : logs.value))
const myFlows = computed(() => flowsOf(cur.value.no)); const myPopups = computed(() => hasPopups(cur.value.no))
const nFlow = computed(() => myFlows.value.length + (myPopups.value ? 1 : 0))
const myPrd = computed(() => prdOf(cur.value.no))
const TABS = computed(() => [{ k: 'state', n: '画面状态', c: flat.value.length }, ...(myPrd.value ? [{ k: 'prd', n: 'PRD', c: '' }] : []), { k: 'rule', n: '交互说明', c: rules.value.length }, { k: 'log', n: '改动记录', c: logs.value.length }, ...(nFlow.value ? [{ k: 'flow', n: '流程图', c: nFlow.value }] : [])])
// 换到没有流程图的页面时，回到「画面状态」
watch(nFlow, (n) => { if (!n && tab.value === 'flow') tab.value = 'state' })
watch(myPrd, (m) => { if (!m && tab.value === 'prd') tab.value = 'state' })
const allPrd = ref(false); const globalDocs = [{ k: '000', n: '总纲' }, { k: '900', n: '附录' }]; const gdoc = ref('000')
const goPrd = (p: string, s: string) => { if (mode.value === 'doc') mode.value = 'split'; openPage(byNo(p), s); syncUrl() }
const allFlows = ref(q.get('flows') === '1'); const allPane = ref<HTMLElement>()
const jump = (id: string) => allPane.value?.querySelector('#' + id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
const goFlow = (p: string, s: string) => { if (mode.value === 'doc') mode.value = 'split'; openPage(byNo(p), s); tab.value = nFlow.value ? 'flow' : 'state'; syncUrl() }
const allOpen = ref(false); const openN = ref<Record<number, boolean>>({})
const isOpen = (i: number) => openN.value[i] ?? (allOpen.value || i === 0)
const shut = reactive<Record<string, boolean>>({}); const shutG = reactive<Record<string, boolean>>({})
const allShut = computed(() => MODULES.every((m) => shut[m.name]))
const toggleAll = () => { const v = !allShut.value; for (const m of MODULES) shut[m.name] = v }
const found = computed(() => {
  const k = kw.value.trim().toLowerCase()
  return PAGES.map((p) => ({ p, hit: (p.states || []).map(viewState).filter((s) => s.code.toLowerCase() === k || (s.title.toLowerCase().includes(k))), me: `${p.no} ${p.name}`.toLowerCase().includes(k) })).filter((x) => x.me || x.hit.length)
})

// ---- 预览
const build = () => `./index.html?embed=1&lang=${lang.value}&end=${end.value}&n=${nonce.value}#${cur.value.route}${state.value ? `?s=${state.value}` : ''}`
// 12-16：只有在左侧点页面 / 状态时才重新加载原型；在原型里点击跳转只更新左侧目录
// （以前会按该页第一个状态重新加载，首页点「全部订单」就弹出了订单状态筛选）
const only = () => scanEnd(cur.value.no, state.value) || (appOnly(state.value) ? 'app' : h5Only(state.value) ? 'h5' : '')
end.value = only() || end.value
const src = ref(build())
const openSrc = computed(() => build().replace('embed=1&', ''))
const syncUrl = () => history.replaceState(null, '', `?mode=${mode.value}&tab=${tab.value}&page=${cur.value.no}&s=${state.value}&lang=${lang.value}&end=${end.value}${shell.value ? '' : '&shell=0'}${device.value.key === 'default' ? '' : `&device=${device.value.key}`}`)
const setShell = (b: boolean) => { shell.value = b; syncUrl() }
const setDevice = (k: string) => { device.value = DEVICES.find((d) => d.key === k) || DEVICES[0]; syncUrl() }
const setMode = (m: string) => { mode.value = m; syncUrl() }
const setTab = (k: string) => { tab.value = k; resetPane(); syncUrl() }
const setLang = (l: string) => { lang.value = l; frame.value?.contentWindow?.postMessage({ type: 'proto-lang', lang: l }, '*'); syncUrl() }
const setEnd = (e: string) => { was = ''; end.value = e; if (e === 'h5' && cur.value.no === '024') return openPage(byNo('024-4'), 'h5'); if (e === 'app' && cur.value.no === '024-4' && scanEnd(cur.value.no, state.value) === 'h5') return openPage(byNo('024')); frame.value?.contentWindow?.postMessage({ type: 'proto-end', end: e }, '*'); syncUrl() }
// 只有一个端有的画面（没装银行 APP、没打开银行 APP、扫一扫、H5 输入收款地址）自动切到那个端；离开后恢复原来的端
let was = ''
const fitEnd = () => { const o = only(); if (o) { if (end.value !== o) { was = was || end.value; end.value = o } } else if (was) { end.value = was; was = '' } }
const load = () => { fitEnd(); nonce.value++; src.value = build(); syncUrl() }
const resetPane = () => { openN.value = {}; allOpen.value = false; pane.value?.scrollTo(0, 0) }
const toPage = (p: ProtoPage) => { if (p.no !== cur.value.no) { cur.value = p; resetPane(); const m = MODULES.find((x) => x.pages.includes(parentNo(p.no))); if (m) shut[m.name] = false } }
const openPage = (p: ProtoPage, s?: string) => { toPage(p); state.value = s ?? first(p); load() }
const openState = (k: string) => { state.value = k; load() }
// 选中的状态和页面滚到看得见的地方
const reveal = () => nextTick(() => { document.querySelector('.rv-s.on')?.scrollIntoView({ block: 'nearest' }); document.querySelector('.rv-navl .rv-pg.on')?.scrollIntoView({ block: 'nearest' }) })
onMounted(reveal); watch([cur, state, tab], reveal)
// 原型里点击跳转时，左侧导航和控制台跟着走
window.addEventListener('message', (e) => {
  const d = e.data || {}
  if (d.type !== 'proto-route') return
  const p = PAGES.find((x) => x.route === d.path)
  if (p && (p.no !== cur.value.no || d.s)) { toPage(p); state.value = d.s || ''; syncUrl() }
})
</script>
<style lang="scss">
body { margin: 0; font-family: 'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif; color: #1F262F; background: #F3F1EB; }
.rv-app { height: 100vh; display: flex; flex-direction: column; font-size: 13px; }
.rv-app button { font: inherit; color: inherit; border: 0; background: none; cursor: pointer; padding: 0; text-align: left; }
.rv-app a { text-decoration: none; color: #2F78E8; }
.rv-app em, .rv-app i, .rv-app u { font-style: normal; text-decoration: none; }
.rv-app :focus-visible { outline: 2px solid #2F78E8; outline-offset: 1px; }
/* 箭头 */
.rv-ar { width: 6px; height: 6px; border: solid #9EA4AC; border-width: 0 1.5px 1.5px 0; transform: rotate(-45deg); flex: none; display: inline-block; transition: transform .15s; }
.rv-ar.open { transform: rotate(45deg); } .rv-ar.l { transform: rotate(135deg); }
/* 顶部（12-19 重做：品牌区 + 分隔 + 工具按钮） */
.rv-top { height: 56px; display: flex; align-items: center; gap: 14px; padding: 0 18px 0 16px; background: #161B22; color: #fff; flex: none; border-bottom: 1px solid #000; }
.rv-brand { display: flex; align-items: center; gap: 10px; white-space: nowrap; padding-right: 16px; margin-right: 2px; border-right: 1px solid #2C3440; height: 32px; }
.rv-logo { width: 30px; height: 30px; border-radius: 8px; display: grid; place-items: center; background: linear-gradient(135deg, #FFD54A, #E5A800); color: #161B22; font: 800 12px/1 Roboto, sans-serif; letter-spacing: .5px; }
.rv-brand > span { display: flex; flex-direction: column; font-size: 14px; font-weight: 700; line-height: 17px; } .rv-brand > span b { font-size: 11px; font-weight: 400; color: #8B939E; }
.rv-ver { padding: 2px 8px; border-radius: 999px; background: rgba(255,196,11,.14); color: #FFC40B; font-size: 11px; font-weight: 500; }
.rv-sp { flex: 1; }
.rv-seg { display: flex; background: #222A34; border-radius: 9px; padding: 3px; flex: none; }
.rv-seg button { color: #A9B0BA; padding: 5px 12px; border-radius: 6px; white-space: nowrap; transition: background .15s, color .15s; } .rv-seg button:hover { color: #fff; }
.rv-seg button.on { background: #FFC40B; color: #161B22; font-weight: 600; }
.rv-seg.lt { background: #ECE9E1; } .rv-seg.lt button { color: #6B727C; padding: 4px 10px; font-size: 12px; } .rv-seg.lt button:hover { color: #1F262F; } .rv-seg.lt button.on { background: #fff; color: #1F262F; box-shadow: 0 1px 2px rgba(31,38,47,.14); }
.rv-app .rv-tb { color: #C9CED5; padding: 6px 11px; border-radius: 7px; white-space: nowrap; border: 1px solid transparent; } .rv-app .rv-tb:hover { background: #222A34; color: #fff; } .rv-app .rv-tb.on { background: #222A34; color: #FFC40B; border-color: #3A4350; }
.rv-tipw { position: relative; } .rv-mask { position: fixed; inset: 0; z-index: 9; }
.rv-tip { position: absolute; right: 0; top: 42px; z-index: 10; width: 360px; padding: 6px 20px 18px; border-radius: 12px; background: #fff; color: #1F262F; box-shadow: 0 16px 48px rgba(22,27,34,.28); line-height: 1.6; }
.rv-tip h3 { font-size: 13px; margin: 14px 0 6px; } .rv-tip p { margin: 0; color: #6B727C; } .rv-tip dl { margin: 0; } .rv-tip dt { font-weight: 500; } .rv-tip dd { margin: 0 0 6px; color: #6B727C; }
.rv-body { flex: 1; display: flex; min-height: 0; }
/* 导航（12-19 重做：目录头 + 模块小标题 + 左侧金条选中 + 子页树线 + 每页画面数） */
.rv-nav { width: 236px; flex: none; display: flex; flex-direction: column; background: #FAFAF7; border-right: 1px solid #E9E6DE; }
.rv-navh { display: flex; align-items: center; gap: 6px; padding: 14px 14px 0 16px; font-size: 12px; font-weight: 700; color: #1F262F; } .rv-navh em { color: #9EA4AC; font-weight: 400; flex: 1; }
.rv-app .rv-navx { font-size: 11px; color: #8B939E; padding: 2px 6px; border-radius: 5px; } .rv-app .rv-navx:hover { background: #EFECE4; color: #1F262F; }
.rv-find { position: relative; padding: 10px 12px 10px; flex: none; border-bottom: 1px solid #EFECE4; }
.rv-mag { position: absolute; left: 22px; top: 19px; width: 14px; height: 14px; fill: none; stroke: #9EA4AC; stroke-width: 1.6; stroke-linecap: round; pointer-events: none; }
.rv-find input { box-sizing: border-box; width: 100%; height: 32px; padding: 0 26px 0 30px; border: 1px solid #E3DFD5; border-radius: 8px; background: #fff; font: inherit; font-size: 12px; outline: 0; transition: border-color .15s, box-shadow .15s; }
.rv-find input:focus { border-color: #FFC40B; box-shadow: 0 0 0 3px rgba(255,196,11,.18); } .rv-app .rv-find button { position: absolute; right: 18px; top: 15px; width: 20px; height: 22px; text-align: center; color: #9EA4AC; font-size: 15px; }
.rv-navl { flex: 1; overflow-y: auto; padding: 6px 8px 20px; scrollbar-width: thin; }
.rv-fcount { padding: 6px 10px 4px; font-size: 11px; color: #9EA4AC; }
.rv-mod { margin-top: 6px; } .rv-mod + .rv-mod { padding-top: 6px; border-top: 1px dashed #ECE9E1; }
.rv-app .rv-mh { width: 100%; height: 28px; display: flex; align-items: center; gap: 6px; padding: 0 8px; font-size: 11px; font-weight: 600; letter-spacing: .5px; color: #8B939E; border-radius: 6px; } .rv-app .rv-mh:hover { color: #1F262F; }
.rv-mn { flex: none; } .rv-mh em { flex: 1; font-weight: 400; color: #B4B8BE; letter-spacing: 0; }
.rv-app .rv-pg { position: relative; width: 100%; min-height: 32px; display: flex; align-items: center; gap: 8px; padding: 4px 8px 4px 10px; border-radius: 7px; line-height: 18px; color: #3A414B; transition: background .12s; }
.rv-app .rv-pg:hover, .rv-app .rv-hit:hover { background: #F1EEE6; }
.rv-app .rv-pg.on { background: #FFF3CC; color: #1F262F; font-weight: 600; } .rv-app .rv-pg.on::before { content: ''; position: absolute; left: -8px; top: 6px; bottom: 6px; width: 3px; border-radius: 0 3px 3px 0; background: #FFC40B; }
.rv-app .rv-pg.par { font-weight: 600; color: #1F262F; }
.rv-no { font: 500 11px/18px Roboto, 'SF Mono', monospace; color: #A87A00; min-width: 26px; padding: 0 4px; border-radius: 4px; background: #F5EED8; text-align: center; white-space: nowrap; flex: none; box-sizing: border-box; }
.rv-pg.on .rv-no { background: #FFC40B; color: #161B22; }
.rv-nm { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.rv-cnt { flex: none; font: 400 11px Roboto, sans-serif; color: #B4B8BE; font-variant-numeric: tabular-nums; } .rv-pg.on .rv-cnt { color: #A87A00; }
.rv-kids { position: relative; margin: 2px 0 4px 21px; padding-left: 8px; border-left: 1px solid #E3DFD5; }
.rv-app .rv-pg.sub { min-height: 28px; font-size: 12px; padding-left: 8px; } .rv-app .rv-pg.sub.on::before { left: -9px; }
.rv-pg.sub .rv-no { min-width: 0; background: none; color: #9EA4AC; padding: 0; } .rv-pg.sub.on .rv-no { background: none; color: #A87A00; }
.rv-ar.sm { width: 5px; height: 5px; }
.rv-app .rv-hit { width: 100%; display: flex; gap: 6px; padding: 5px 10px 5px 18px; border-radius: 7px; font-size: 12px; line-height: 17px; color: #6B727C; } .rv-hit i { color: #A87A00; flex: none; } .rv-app .rv-hit.on { background: #FFF3CC; color: #1F262F; }
.rv-none { padding: 28px 12px; color: #9EA4AC; text-align: center; }
/* 控制台（12-19 重做：标题区 + 信息胶囊 + 当前画面条 + 分组卡片） */
.rv-con { flex: 1; min-width: 0; display: flex; flex-direction: column; background: #fff; }
.rv-hd { flex: none; padding: 18px 28px 0; border-bottom: 1px solid #EAE7DF; background: linear-gradient(#FFFDF6, #fff 70%); }
.rv-crumb { color: #9EA4AC; font-size: 12px; letter-spacing: .3px; }
.rv-hd h1 { display: flex; align-items: center; gap: 10px; margin: 4px 0 8px; font-size: 21px; line-height: 30px; font-weight: 700; } .rv-h1no { font: 600 14px/24px Roboto, sans-serif; padding: 0 8px; border-radius: 6px; background: #161B22; color: #FFC40B; } .rv-hd h1 small { font-size: 12px; font-weight: 400; color: #B46A00; padding: 1px 8px; border-radius: 999px; background: #FFF1E0; }
.rv-meta { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; font-size: 12px; }
.rv-chip { display: inline-flex; align-items: center; gap: 6px; height: 24px; padding: 0 9px; border-radius: 999px; border: 1px solid #ECE9E1; background: #fff; color: #454C56; } .rv-chip b { font-weight: 400; color: #9EA4AC; } .rv-chip code { font: 12px 'SF Mono', Menlo, monospace; color: #1F262F; }
.rv-app a.rv-chip.lk { color: #2F78E8; } .rv-app a.rv-chip.lk:hover { border-color: #BFD5F7; background: #F3F8FF; }
.rv-now { display: flex; align-items: center; gap: 10px; margin-top: 14px; padding: 7px 8px 7px 12px; border-radius: 10px; background: #161B22; color: #fff; }
.rv-now-l { display: flex; align-items: center; gap: 6px; color: #8B939E; font-size: 12px; flex: none; } .rv-live { width: 7px; height: 7px; border-radius: 50%; background: #3DD68C; box-shadow: 0 0 0 3px rgba(61,214,140,.2); }
.rv-now-t { flex: 1; min-width: 0; font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .rv-now-t i { color: #FFC40B; margin-right: 8px; font: 500 12px Roboto, sans-serif; } .rv-app .rv-now a { font-size: 12px; flex: none; color: #8FB8FF; }
.rv-step { display: flex; align-items: center; gap: 6px; color: #A9B0BA; font-size: 12px; font-variant-numeric: tabular-nums; flex: none; } .rv-app .rv-step button { width: 26px; height: 26px; border-radius: 6px; display: flex; align-items: center; justify-content: center; background: #222A34; } .rv-app .rv-step button:hover { background: #2E3744; } .rv-step .rv-ar { border-color: #C9CED5; }
.rv-tabs { display: flex; gap: 26px; margin-top: 10px; } .rv-app .rv-tabs button { position: relative; height: 42px; color: #6B727C; font-size: 14px; } .rv-app .rv-tabs button:hover { color: #1F262F; } .rv-tabs em { margin-left: 6px; padding: 0 6px; border-radius: 999px; background: #F1EEE6; font-size: 11px; line-height: 17px; color: #8B939E; font-weight: 400; display: inline-block; }
.rv-app .rv-tabs button.on { color: #1F262F; font-weight: 700; } .rv-tabs button.on em { background: #FFF3CC; color: #A87A00; } .rv-tabs button.on::after { content: ''; position: absolute; left: 0; right: 0; bottom: -1px; height: 3px; border-radius: 3px 3px 0 0; background: #FFC40B; }
.rv-pane { flex: 1; overflow-y: auto; padding: 14px 28px 32px; background: #FBFAF7; }
/* 状态分组：每组一张卡片，左侧色条 = 类型 */
.rv-g { margin-bottom: 12px; border: 1px solid #ECE9E1; border-radius: 12px; background: #fff; overflow: hidden; }
.rv-app .rv-gh { width: 100%; height: 42px; display: flex; align-items: center; gap: 8px; padding: 0 14px; box-sizing: border-box; font-weight: 700; border-bottom: 1px solid transparent; } .rv-app .rv-gh[aria-expanded='true'] { border-bottom-color: #F3F1EB; }
.rv-gn { flex: none; } .rv-gh em { flex: 1; font-weight: 400; color: #9EA4AC; font-size: 12px; }
.rv-tone { flex: none; padding: 0 7px; border-radius: 999px; font-size: 11px; font-weight: 500; line-height: 18px; background: #F1EEE6; color: #6B727C; }
.rv-tone.step { background: #EAF2FE; color: #2F6FD0; } .rv-tone.sheet { background: #FFF3CC; color: #946B00; } .rv-tone.done { background: #E3F5EA; color: #12804A; } .rv-tone.warn { background: #FDECEC; color: #C93A3F; }
.rv-dot { width: 8px; height: 8px; border-radius: 4px; background: #1F262F; flex: none; } .rv-dot.step { background: #2F78E8; } .rv-dot.sheet { background: #FFC40B; } .rv-dot.done { background: #17A05A; } .rv-dot.warn { background: #E5484D; } .rv-dot.empty { background: #B4B8BE; }
.rv-ss { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 6px; padding: 10px 10px 12px; }
.rv-app .rv-s { display: flex; align-items: flex-start; gap: 10px; min-height: 38px; box-sizing: border-box; padding: 8px 10px; border-radius: 8px; border: 1px solid #F1EEE6; background: #FCFBF8; line-height: 20px; transition: border-color .12s, background .12s; } .rv-app .rv-s:hover { border-color: #E3DFD5; background: #fff; }
.rv-s i { min-width: 40px; flex: none; padding: 0 5px; box-sizing: border-box; border-radius: 5px; background: #F5EED8; color: #A87A00; font: 500 11px/20px Roboto, sans-serif; text-align: center; white-space: nowrap; } .rv-s span { flex: 1; min-width: 0; }
.rv-app .rv-s.on { background: #FFF8E1; border-color: #FFC40B; box-shadow: 0 0 0 2px rgba(255,196,11,.22); font-weight: 500; } .rv-s.on i { background: #FFC40B; color: #161B22; }
.rv-s b, .rv-lg b { flex: none; padding: 0 5px; border-radius: 4px; background: #E3F5EA; color: #12804A; font-size: 11px; font-weight: 500; line-height: 18px; margin-top: 1px; } .rv-s u, .rv-lg u { flex: none; padding: 0 5px; border-radius: 4px; background: #ECE9E1; color: #6B727C; font-size: 11px; font-weight: 400; line-height: 18px; margin-top: 1px; }
.rv-lg { margin: 4px 0 0; color: #9EA4AC; font-size: 12px; } .rv-lg b, .rv-lg u { margin-right: 5px; display: inline-block; }
/* 说明 */
.rv-nbar { display: flex; justify-content: space-between; align-items: center; min-height: 36px; color: #9EA4AC; font-size: 12px; } .rv-app .rv-nbar button { color: #2F78E8; }
.rv-n { margin-bottom: 10px; border: 1px solid #ECE9E1; border-radius: 12px; overflow: hidden; background: #fff; }
.rv-app .rv-nh { width: 100%; min-height: 44px; display: flex; align-items: center; gap: 10px; padding: 8px 16px; box-sizing: border-box; } .rv-n.open .rv-nh { background: #F8F7F3; } .rv-nt-t { flex: 1; font-weight: 700; } .rv-nh em { color: #9EA4AC; font-size: 12px; }
.rv-date { padding: 1px 7px; border-radius: 5px; background: #1F262F; color: #fff; font-size: 12px; font-variant-numeric: tabular-nums; }
.rv-nb { padding: 2px 16px 6px; } .rv-nt { padding: 12px 0; line-height: 1.75; } .rv-nt + .rv-nt { border-top: 1px solid #F3F1EB; }
.rv-nt-l { display: flex; align-items: center; gap: 8px; margin-bottom: 2px; } .rv-nt-l span { padding: 0 6px; border-radius: 4px; background: #E3F5EA; color: #12804A; font-size: 11px; line-height: 18px; } .rv-nt strong { font-weight: 500; color: #1F262F; }
.rv-s, .rv-app .rv-pg { scroll-margin: 12px; } .rv-nt p { margin: 0; color: #454C56; max-width: 62em; } .rv-nt p + p, .rv-nt p + ol, .rv-nt ol + p { margin-top: 4px; }
.rv-nt-f { list-style: none; margin: 4px 0; padding: 0 20px 0 0; display: flex; flex-wrap: wrap; gap: 6px 22px; } .rv-nt-f li { position: relative; padding: 2px 10px; border-radius: 6px; background: #F3F1EB; color: #454C56; line-height: 1.6; } .rv-nt-f li:not(:last-child)::after { content: '→'; position: absolute; right: -18px; top: 2px; color: #B4B8BE; }
.rv-app .rv-code-a { padding: 0 5px; margin: 0 1px; border-radius: 4px; background: #FFF1C2; color: #7A5900; line-height: 1.5; } .rv-app .rv-code-a:hover { background: #FFE08A; }
/* 全部流程图 */
.rv-body { position: relative; }
.rv-all { position: absolute; inset: 0; z-index: 8; display: flex; flex-direction: column; background: #fff; }
.rv-all-hd { flex: none; display: flex; align-items: center; flex-wrap: wrap; gap: 6px 14px; padding: 12px 24px; border-bottom: 1px solid #EAE7DF; } .rv-all-hd b { font-size: 16px; } .rv-all-hd > span { color: #9EA4AC; font-size: 12px; flex: 1; min-width: 300px; }
.rv-all-hd nav { display: flex; gap: 4px; } .rv-all-hd nav a { padding: 3px 9px; border-radius: 6px; background: #F3F1EB; color: #1F262F !important; font-size: 12px; } .rv-all-hd nav a:hover { background: #FFF1C2; }
.rv-app .rv-all-hd > button { width: 30px; height: 30px; border-radius: 6px; text-align: center; font-size: 20px; color: #6B727C; } .rv-app .rv-all-hd > button:hover { background: #F3F1EB; }
.rv-all-b { flex: 1; overflow-y: auto; padding: 16px 24px 40px; } .rv-all-b > div { scroll-margin-top: 8px; }
/* 预览 */
.rv-proto { flex: 0 0 max(500px, 40%); display: flex; flex-direction: column; min-width: 0; border-left: 1px solid #EAE7DF; background: #F1EFE9 radial-gradient(#DDD8CC 1px, transparent 1px) 0 0 / 18px 18px; } .rv-con[style*='none'] + .rv-proto { flex: 1; border-left: 0; }
.rv-set { height: 48px; flex: none; background: #fff; display: flex; align-items: center; justify-content: center; gap: 10px; }
.rv-dev { height: 32px; flex: none; background: #fff; display: flex; align-items: center; justify-content: center; gap: 10px; padding-bottom: 4px; border-bottom: 1px solid #EAE7DF; color: #6B727C; font-size: 12px; white-space: nowrap; } .rv-dev label { display: flex; align-items: center; gap: 6px; }
.rv-dev select { height: 26px; padding: 0 6px; border: 1px solid #E0DCD1; border-radius: 6px; background: #fff; color: #1F262F; font: inherit; cursor: pointer; }
.rv-ibs { display: flex; gap: 4px; } .rv-ibs button, .rv-ibs a { width: 28px; height: 28px; border-radius: 6px; display: flex; align-items: center; justify-content: center; color: #6B727C !important; font-size: 15px !important; } .rv-ibs button:hover, .rv-ibs a:hover { background: #E7E3D8; }
.rv-stage { flex: 1; min-height: 0; display: flex; align-items: center; justify-content: center; }
.rv-phone { position: relative; transform-origin: 0 0; box-sizing: content-box; border: 0 solid; overflow: hidden; background: #F8F7F3; box-shadow: 0 16px 40px rgba(31,38,47,.18); flex: none; }
.rv-phone iframe { width: 100%; height: 100%; border: 0; display: block; }
.rv-phone.noshell { border-color: transparent !important; border-radius: 0 !important; background-clip: padding-box; box-shadow: none; }
/* 前摄：挖孔 / 水滴，只是示意，不挡点击 */
.rv-cut { position: absolute; left: 50%; top: 9px; width: 18px; height: 18px; margin-left: -9px; border-radius: 50%; background: #0B0D10; pointer-events: none; } .rv-cut.drop { top: -1px; width: 26px; height: 20px; margin-left: -13px; border-radius: 0 0 13px 13px; }
@media (prefers-reduced-motion: reduce) { .rv-ar { transition: none; } }
</style>
