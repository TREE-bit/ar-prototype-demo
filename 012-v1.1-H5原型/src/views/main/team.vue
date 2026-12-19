<!-- 010 团队中心（Figma 010 ④-1 ~ ④-5）。/main/team?s=
     l1 ④-1 1 级成员（2 个新成员，主卡默认收起）/ open ④-1b 主卡展开 / l2 ④-2 2 级成员 · 按带来返佣排序 / sort ④-3 排序弹层 / search ④-4 搜索 UID
     searchNone ④-4b 没有找到成员 / empty ④-5 还没有成员 / invite 邀请新成员 → 分享弹层（同 004 ⑦） -->
<template>
  <div class="page">
    <StatusBar />
    <NavBar type="sub" :title="t('团队中心')" @back="$router.back()" @refresh="toast(t('已刷新'))" @close="$router.push('/main')" />
    <div class="content col">
      <!-- 墨黑主卡 · BI 看板 -->
      <div class="hero col">
        <div class="row" style="gap:8px;align-items:flex-start">
          <span class="col grow" style="gap:6px">
            <span class="t12 ch2">{{ t('团队总奖励（ARB）') }}</span>
            <span class="row" style="gap:8px"><span class="n30 cw">{{ fmt(d.total) }}</span><span v-if="!empty" class="inc n12">{{ t('今日 +{n}', fmt(d.today)) }}</span></span>
          </span>
          <button class="row n12 ch2" style="gap:4px" @click="toast(t('已复制邀请码'))">{{ t('邀请码 {code}', d.code) }}<VIcon name="copy" :size="14" /></button>
        </div>
        <div class="kpi row">
          <span class="col"><span class="n17 cw">{{ d.members }}</span><span class="t11m ch2">{{ t('团队成员') }}</span></span>
          <span class="col"><span class="n17 cgold">+{{ d.todayNew }}</span><span class="t11m ch2">{{ t('今日新增') }}</span></span>
          <span class="col"><span class="n17 cw">{{ d.verified }}</span><span class="t11m ch2">{{ t('已实名') }}</span></span>
          <span class="col"><span class="n17 cw">{{ fmt(d.monthRebate) }}</span><span class="t11m ch2">{{ t('本月返佣') }}</span></span>
        </div>
        <!-- 12-17：近 7 天奖励、奖励构成默认收起 -->
        <template v-if="more7">
        <div class="col" style="gap:8px">
          <div class="row"><span class="t12 ch2 grow">{{ t('近 {n} 天奖励', 7) }}</span><span class="n12 cw">{{ t('合计 {n} · 日均 {n}', fmt(d.sum7), fmt(d.avg7)) }}</span></div>
          <div class="bars row">
            <i v-for="(h, i) in d.bars" :key="i" :class="{ on: i === 6 && !empty, zero: empty }" :style="{ height: empty ? '4px' : h + 'px' }" />
          </div>
          <div class="row" style="gap:6px"><span v-for="(x, i) in DAYS" :key="i" class="dl t11m ch2">{{ x }}</span></div>
        </div>
        <div class="col" style="gap:10px">
          <span class="t12 ch2">{{ t('奖励构成') }}</span>
          <div class="pbar row"><i v-for="p in d.parts" :key="p.k" :style="{ flex: empty ? 1 : p.p, background: empty ? '#E9E6DD' : p.c }" /></div>
          <div class="row" style="gap:8px">
            <span v-for="p in d.parts" :key="p.k" class="col grow" style="gap:4px">
              <span class="row t12 ch2" style="gap:6px"><i class="dot" :style="{ background: p.c }" />{{ t(p.k) }}</span>
              <span class="row" style="gap:4px;align-items:baseline"><span class="n17 cw">{{ fmt(p.v) }}</span><span class="t11m ch2 num">{{ p.p }}%</span></span>
            </span>
          </div>
        </div>
        </template>
        <button class="fold row t12m" @click="more7 = !more7">{{ more7 ? t('收起') : t('展开近 {n} 天奖励和构成', 7) }}<VIcon :name="more7 ? 'chevron-up' : 'chevron-down'" :size="14" /></button>
      </div>

      <!-- 成员卡 -->
      <div class="card col">
        <div class="col" style="padding:16px 16px 8px;gap:12px">
          <div class="seg row">
            <button v-for="lv in [1, 2]" :key="lv" class="seg-i col" :class="{ on: level === lv }" @click="setLevel(lv)">
              <span class="row" style="gap:6px">
                <span class="t14m">{{ t('{n} 级成员', lv) }}</span>
                <span class="n17" :class="level === lv ? 'cgold' : ''">{{ lv === 1 ? l1.length : l2.length }}</span>
                <span v-if="lv === 1 && newCount" class="nb t11m">{{ t('{n} 新', newCount) }}</span>
              </span>
              <span class="t12" :class="level === lv ? 'ch2' : 'c3'">{{ lv === 1 ? t('我直接邀请的') : t('成员邀请的') }}</span>
            </button>
          </div>
          <div v-if="!empty" class="row" style="gap:8px">
            <label class="srch row grow" :class="{ on: q }">
              <VIcon name="search" :size="16" color="#9EA4AC" />
              <input v-model="q" class="t14 grow" inputmode="numeric" :placeholder="t('搜索成员 UID')" />
              <button v-if="q" @click.prevent="q = ''"><VIcon name="x-circle" :size="16" color="#9EA4AC" /></button>
            </label>
            <button class="sbt row t12m c2" @click="sheet = 'sort'"><VIcon name="sort" :size="14" />{{ sort.startsWith('date') ? t('注册时间') : t('带来返佣') }}</button>
          </div>
        </div>

        <!-- ④-5 还没有成员 -->
        <div v-if="empty" class="col" style="padding:12px 16px 16px;gap:12px;align-items:center">
          <span class="e-ic"><VIcon name="g-users" :size="28" /></span>
          <span class="t16b">{{ t('还没有团队成员') }}</span>
          <div class="steps col">
            <span v-for="(x, i) in STEPS" :key="i" class="row t12 c2" style="gap:8px;align-items:flex-start"><b class="sn n12">{{ i + 1 }}</b><span class="grow">{{ x }}</span></span>
          </div>
        </div>
        <!-- ④-4b 搜索没有结果 -->
        <div v-else-if="!rows.length" class="col" style="padding:40px 16px 48px;gap:12px;align-items:center">
          <span class="e-ic"><VIcon name="g-users" :size="28" /></span>
          <span class="t16b">{{ t('没有找到这个成员') }}</span>
          <span class="t14 c2">{{ t('检查 UID 是否正确，或换一个再试') }}</span>
        </div>
        <template v-else>
          <template v-for="(m, i) in shown" :key="m.uid">
            <div v-if="i" class="hr" />
            <div class="mr row">
              <span class="av"><VIcon name="user" :size="20" color="#A87A00" /><b v-if="m.isNew" class="nw t11m">{{ t('新') }}</b></span>
              <span class="col grow" style="gap:4px;min-width:0">
                <span class="row" style="gap:6px"><span class="n14 tp">UID {{ m.uid }}</span><VTag :tone="m.real ? 'success' : 'neutral'">{{ m.real ? t('已实名') : t('未实名') }}</VTag></span>
                <span class="t12 c3 ellipsis">{{ m.up ? t('注册 {n}-{n} · 上级 {n}', ...md(m.date), m.up) : t('注册 {n}-{n}-{n} · 下级 {n} 人', ...m.date.split('-'), m.sub ?? 0) }}</span>
              </span>
              <span class="col" style="gap:2px;align-items:flex-end"><span class="n17">+{{ fmt(m.amt) }}</span><span class="t12 c3">{{ t('带来返佣 ARB') }}</span></span>
            </div>
          </template>
          <div class="t12 c3 center" style="padding:14px 0" @click="more">{{ q ? t('找到 {n} 个成员', rows.length) : shown.length < rows.length ? t('上滑加载更多') : t('没有更多了') }}</div>
        </template>
      </div>
    </div>

    <div class="bottom row">
      <VButton variant="secondary" @click="toast(t('已打开 LiveChat'))">{{ t('专线客服') }}</VButton>
      <VButton class="grow" glow @click="share = true">{{ t('邀请新成员') }}</VButton>
      <button class="tut row t12m cbt" @click="toast(t('教程内容待定'))">{{ t('团队中心教程') }}<VIcon name="chevron-right" :size="14" /></button>
    </div>

    <!-- ④-3 排序方式（单选） -->
    <BottomSheet :show="sheet === 'sort'" handle :closable="false" pad="10px 16px 28px" :gap="16" @close="sheet = ''">
      <span class="t16b center" style="flex:none">{{ t('排序方式') }}</span>
      <div class="col" style="gap:8px;flex:none">
        <button v-for="o in SORTS" :key="o.k" class="op row" :class="{ on: sort === o.k }" @click="sort = o.k; sheet = ''; page = 1">
          <span class="t14 grow" :class="{ t14m: sort === o.k }">{{ t(o.l) }}</span><VIcon v-if="sort === o.k" name="check" :size="20" />
        </button>
      </div>
      <button class="t14m c2" style="height:32px;flex:none" @click="sheet = ''">{{ t('取消') }}</button>
    </BottomSheet>

    <InviteShare :show="share" init="img" @close="share = false" />
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import StatusBar from '@/components/v11/StatusBar.vue'
import NavBar from '@/components/v11/NavBar.vue'
import VIcon from '@/components/v11/VIcon.vue'
import VButton from '@/components/v11/VButton.vue'
import VTag from '@/components/v11/VTag.vue'
import BottomSheet from '@/components/v11/BottomSheet.vue'
import InviteShare from '@/components/v11/InviteShare.vue'
import { TEAM, L1, L2, type Member } from '@/mock/team'
import { t } from '@/proto/i18n'
import { toast } from '@/proto/store'

const s = (useRoute().query.s as string) || 'l1'
const empty = s === 'empty'
const more7 = ref(s === 'open') // 主卡展开，默认收起；每次进来都是收起
const ZERO = { ...TEAM, total: 0, today: 0, sum7: 0, avg7: 0, parts: TEAM.parts.map((p) => ({ ...p, v: 0, p: 0 })), members: 0, todayNew: 0, verified: 0, monthRebate: 0 }
const d = empty ? ZERO : TEAM
const fmt = (n: number) => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const DAYS = computed(() => [...TEAM.days, t('今天')])
const STEPS = computed(() => [t('分享邀请海报或链接给好友'), t('好友注册后成为你的 {n} 级成员，他邀请的人是 {n} 级成员', 1, 2), t('成员每笔交易成功，平台给你返佣奖励')])
const md = (date: string) => date.split('-').slice(1)

const l1 = empty ? [] : L1; const l2 = empty ? [] : L2
const newCount = l1.filter((m) => m.isNew).length
const level = ref(s === 'l2' ? 2 : 1)
const SORTS = [
  { k: 'dateDesc', l: '注册时间 · 新 → 旧' }, { k: 'dateAsc', l: '注册时间 · 旧 → 新' },
  { k: 'amtDesc', l: '带来返佣 · 高 → 低' }, { k: 'amtAsc', l: '带来返佣 · 低 → 高' },
]
const sort = ref(s === 'l2' ? 'amtDesc' : 'dateDesc')
const q = ref(s === 'search' ? '3746' : s === 'searchNone' ? '3746' : '')
const rows = computed<Member[]>(() => {
  if (s === 'searchNone' && q.value === '3746') return []
  const list = (level.value === 1 ? l1 : l2).filter((m) => !q.value || m.uid.includes(q.value.trim()))
  const k = sort.value
  return [...list].sort((a, b) => k === 'dateDesc' ? b.date.localeCompare(a.date) : k === 'dateAsc' ? a.date.localeCompare(b.date) : k === 'amtDesc' ? b.amt - a.amt : a.amt - b.amt)
})
// 上滑加载：每页 5 条（2 级首屏 4 条，对齐 Figma）
const page = ref(1)
const size = computed(() => (level.value === 2 ? 4 : 5))
const shown = computed(() => (q.value ? rows.value : rows.value.slice(0, page.value * size.value)))
const more = () => { if (!q.value && shown.value.length < rows.value.length) page.value++ }
const setLevel = (lv: number) => { level.value = lv; page.value = 1 }
const onScroll = () => { if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 40) more() }
onMounted(() => window.addEventListener('scroll', onScroll)); onUnmounted(() => window.removeEventListener('scroll', onScroll))

const sheet = ref(s === 'sort' ? 'sort' : '')
const share = ref(s === 'invite')
</script>

<style scoped>
.page { min-height: 100vh; display: flex; flex-direction: column; }
.content { padding: 8px 16px 24px; gap: 16px; flex: 1; }
.hero { padding: 20px 20px 16px; gap: 16px; border-radius: 20px; background: var(--bg-hero); }
.inc { height: 22px; padding: 3px 8px; border-radius: 10px; background: var(--brand); color: var(--text-primary); white-space: nowrap; }
.bars { height: 52px; gap: 6px; align-items: flex-end; }
.bars i { flex: 1; border-radius: 4px 4px 0 0; background: rgba(255, 196, 11, .35); }
.bars i.on { background: var(--brand); }
.bars i.zero { background: rgba(255, 196, 11, .35); border-radius: 2px; }
.dl { flex: 1; text-align: center; font-family: var(--font-num); }
.pbar { height: 8px; gap: 2px; }
.pbar i { height: 8px; border-radius: 4px; }
.dot { width: 8px; height: 8px; border-radius: 4px; flex: none; }
.fold { height: 16px; gap: 4px; justify-content: center; color: var(--text-on-hero-2); }
.kpi { padding: 12px 0; border-radius: 12px; background: var(--bg-hero-raised); }
.kpi > span { flex: 1; align-items: center; gap: 4px; }
.seg { padding: 4px; gap: 4px; border-radius: 16px; background: var(--bg-subtle); }
.seg-i { flex: 1; padding: 8px 12px; gap: 2px; border-radius: 12px; align-items: flex-start; text-align: left; }
.seg-i.on { background: var(--bg-hero); color: #fff; }
.nb { white-space: nowrap; height: 16px; padding: 1px 6px; border-radius: 8px; background: var(--danger); color: #fff; }
.srch { height: 44px; padding: 0 14px; gap: 8px; border-radius: 999px; background: var(--bg-subtle); }
.srch.on { box-shadow: inset 0 0 0 1px var(--brand); }
.srch input::placeholder { color: var(--text-tertiary); }
.sbt { height: 36px; padding: 0 12px; gap: 4px; border-radius: 999px; background: var(--bg-subtle); flex: none; }
.hr { height: 1px; background: var(--border); }
.mr { padding: 14px 16px; gap: 12px; }
.av { width: 40px; height: 40px; border-radius: 20px; background: var(--brand-tint-strong); display: flex; align-items: center; justify-content: center; position: relative; flex: none; }
.nw { position: absolute; left: 26px; top: -4px; height: 16px; padding: 1px 4px; border-radius: 8px; background: var(--danger); color: #fff; box-shadow: 0 0 0 1.5px #fff; }
.tp { color: var(--text-primary); }
.e-ic { width: 56px; height: 56px; border-radius: 28px; background: var(--brand-tint-strong); display: flex; align-items: center; justify-content: center; color: var(--brand-text); }
.steps { align-self: stretch; padding: 14px; gap: 12px; border-radius: 12px; background: var(--bg-subtle); }
.sn { width: 20px; height: 20px; border-radius: 10px; background: var(--brand); color: var(--text-primary); font-size: 11px; display: flex; align-items: center; justify-content: center; flex: none; font-weight: 500; }
.bottom { position: sticky; bottom: 0; padding: 12px 16px; gap: 8px 12px; flex-wrap: wrap; background: #fff; border-top: 1px solid var(--border); }
.tut { width: 100%; height: 16px; gap: 2px; justify-content: center; }
.op { height: 52px; padding: 0 16px; gap: 8px; text-align: left; border-radius: 12px; background: #fff; box-shadow: inset 0 0 0 1px var(--border); }
.op.on { background: var(--brand-tint); box-shadow: inset 0 0 0 1.5px var(--brand); }
</style>
