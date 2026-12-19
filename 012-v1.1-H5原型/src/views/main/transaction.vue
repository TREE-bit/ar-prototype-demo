<!-- 014 账变记录（Figma 014 ⑦-1 ~ ⑦-5）。/main/transaction?s=
     all ⑦-1 全部（冻结记录带处理结果，frozen ⑦-6 = 4 种处理结果）/ type ⑦-2 选择类型（单选）/ date ⑦-3 选择日期（某一天）/ filtered ⑦-4 筛选后：收入 / empty ⑦-5 没有记录
     12-15 改：跟线上一致——去掉「本月收入 / 支出」主卡；时间只能选某一天（不选月）；类型单选，比线上多「收入」「支出」两项；
     类型 = 线上 20 种 + 人工冻结、解冻、任务奖励 = 23 种，名称照线上客户端文案；没有详情页，不显示变动后余额 -->
<template>
  <div class="page">
    <StatusBar />
    <NavBar type="sub" :title="t('账变记录')" @back="$router.back()" @refresh="toast(t('已刷新'))" @close="$router.push('/main')" />
    <div class="content col">
      <!-- 筛选：类型（单选）+ 日期（某一天），同线上；样式同 005 ④e / ④f（Figma 014 12-15） -->
      <div class="row" style="gap:8px">
        <VChip :state="pick !== '全部' ? 'ink' : 'off'" @click="openType">{{ pick === '全部' ? t('全部类型') : t(pick) }} ▾</VChip>
        <VChip :state="day ? 'ink' : 'off'" @click="sheet = 'date'">{{ day ? '2026-' + day : t('选择日期') }} ▾</VChip>
      </div>

      <!-- ⑦-5 没有记录 -->
      <div v-if="!groups.length" class="card col none">
        <span class="n-ic"><VIcon name="clock" :size="28" color="#9EA4AC" /></span>
        <span class="t16b">{{ pick === '支出' ? t('没有支出记录') : pick === '收入' ? t('没有收入记录') : t('没有账变记录') }}</span>
        <span class="t12 c2">{{ t('换个日期或类型看看') }}</span>
      </div>

      <!-- 按天分组：今天和前一天展开，更早点击展开 -->
      <template v-for="g in groups" :key="g.md">
        <button class="dg row" :class="{ open: open[g.md] }" @click="open[g.md] = !open[g.md]">
          <VIcon name="calendar" :size="16" color="#6B727C" />
          <span class="t14m">{{ t(...dayKey(g.md, g.label === 'today')) }}</span>
          <span class="t12 c3">{{ t('{n} 笔', g.rows.length) }}</span>
          <span class="grow" />
          <span v-if="open[g.md]" class="row t12 c3" style="gap:2px">{{ t('收起') }}<VIcon name="chevron-up" :size="14" /></span>
          <span v-else class="row t12m cbt" style="gap:2px">{{ t('点击展开') }}<VIcon name="chevron-down" :size="14" /></span>
        </button>
        <div v-if="open[g.md]" class="card col">
          <template v-for="(e, i) in g.rows" :key="i">
            <div v-if="i" class="hr" />
            <div class="lr row">
              <span class="ic" :class="meta(e).tone"><VIcon :name="meta(e).icon" :size="18" /></span>
              <span class="col grow" style="gap:2px;min-width:0"><span class="t14m">{{ t(e.type) }}</span><span class="row" style="gap:4px"><span class="t12 c2 ellipsis">{{ t(...e.sub) }}</span><CopyNo :no="String(e.sub[1])" /></span></span>
              <span class="n14 amt" :class="meta(e).dir">{{ e.amt > 0 ? '+' : '-' }}{{ fmt(Math.abs(e.amt)) }}</span>
            </div>
            <!-- 冻结记录的处理结果（I #31） -->
            <div v-if="e.fr" class="fr row"><VTag :tone="FROZEN_RESULT[e.fr][0]">{{ t(FROZEN_RESULT[e.fr][1]) }}</VTag><span class="t12 c2 grow">{{ t(FROZEN_RESULT[e.fr][2]) }}</span></div>
          </template>
        </div>
      </template>
      <div v-if="groups.length && !day" class="t12 c3 center" @click="loadMore">{{ more ? t('没有更多了') : t('上滑加载更多') }}</div>
    </div>

    <!-- ⑦-2 选择类型（单选，点了就生效）：全部 / 收入 / 支出 + 23 种类型 -->
    <BottomSheet :show="sheet === 'type'" handle :closable="false" pad="10px 16px 28px" :gap="16" @close="sheet = ''">
      <div class="col" style="gap:2px;align-items:center;position:relative;flex:none">
        <span class="t16b">{{ t('选择类型') }}</span>
        <button class="x" @click="sheet = ''"><VIcon name="close" :size="20" color="#9EA4AC" /></button>
      </div>
      <div class="chips row">
        <VChip v-for="k in DIRS" :key="k" :state="pick === k ? 'sel' : 'off'" @click="choose(k)">{{ k === '全部' ? t('全部类型') : t(k) }}</VChip>
      </div>
      <div class="hr" />
      <div class="chips row">
        <VChip v-for="k in TYPE_NAMES" :key="k" :state="pick === k ? 'sel' : 'off'" @click="choose(k)">{{ t(k) }}</VChip>
      </div>
      <span class="t12 c2">{{ t('奖励卡卖出 / 退回不计入收支') }}</span>
    </BottomSheet>

    <!-- ⑦-3 选择日期（某一天，同线上；「全部日期」= 不限） -->
    <CalendarSheet :show="sheet === 'date'" :title="t('选择日期')" :dots="[1]" ledger @close="sheet = ''" @confirm="(v) => { day = v; sheet = '' }" />
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, reactive, ref } from 'vue'
import { useRoute } from 'vue-router'
import StatusBar from '@/components/v11/StatusBar.vue'
import NavBar from '@/components/v11/NavBar.vue'
import CopyNo from '@/components/v11/CopyNo.vue'
import VIcon from '@/components/v11/VIcon.vue'
import VChip from '@/components/v11/VChip.vue'
import BottomSheet from '@/components/v11/BottomSheet.vue'
import CalendarSheet from '@/components/v11/CalendarSheet.vue'
import { TYPES, TYPE_NAMES, DEC, MORE, FROZEN_ROWS, FROZEN_RESULT, type Day } from '@/mock/ledger'
import VTag from '@/components/v11/VTag.vue'
import { t } from '@/proto/i18n'
import { dayKey } from '@/proto/fmt'
import { toast } from '@/proto/store'

const s = (useRoute().query.s as string) || 'all'
const fmt = (n: number) => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const DIRS = ['全部', '收入', '支出']

const meta = (e: { type: string; amt: number }) => TYPES[e.type] ?? { icon: 'g-history', tone: 'gray' as const, dir: (e.amt > 0 ? 'in' : 'out') as 'in' | 'out' }
const pick = ref(s === 'filtered' ? '收入' : '全部')
const day = ref<string | null>(s === 'empty' ? '12-10' : null) // 'MM-DD'；null = 全部日期
const more = ref(false)
const days = computed<Day[]>(() => [...(s === 'frozen' ? [{ ...DEC[0], rows: [DEC[0].rows[0], ...FROZEN_ROWS, DEC[0].rows[5]] }, ...DEC.slice(1)] : DEC), ...(more.value ? MORE : [])].filter((d) => !day.value || d.md === day.value))
const groups = computed(() => days.value.map((d) => ({
  ...d,
  rows: d.rows.filter((e) => {
    const dd = meta(e).dir
    if (pick.value === '收入') return dd === 'in'
    if (pick.value === '支出') return dd === 'out' || dd === 'freeze'
    return pick.value === '全部' || e.type === pick.value
  }),
})).filter((d) => d.rows.length))
const open = reactive<Record<string, boolean>>({ '12-01': true, '11-30': true })
const loadMore = () => { more.value = true }
const onScroll = () => { if (!more.value && !day.value && window.innerHeight + window.scrollY >= document.body.scrollHeight - 40) loadMore() }
onMounted(() => window.addEventListener('scroll', onScroll)); onUnmounted(() => window.removeEventListener('scroll', onScroll))

const sheet = ref(s === 'type' ? 'type' : s === 'date' ? 'date' : '')
const openType = () => { sheet.value = 'type' }
const choose = (k: string) => { pick.value = k; sheet.value = '' }
</script>

<style scoped>
.page { min-height: 100vh; display: flex; flex-direction: column; }
.content { padding: 8px 16px 32px; gap: 12px; flex: 1; }
.dg { height: 44px; padding: 0 16px; gap: 8px; border-radius: 12px; background: #fff; text-align: left; }
.dg.open { background: var(--bg-subtle); }
.hr { height: 1px; background: var(--border); }
.lr { height: 64px; padding: 0 16px; gap: 12px; }
.ic { width: 36px; height: 36px; border-radius: 18px; display: flex; align-items: center; justify-content: center; flex: none; }
.ic.buy { background: var(--brand-tint); color: var(--brand-text); }
.ic.sell { background: var(--sell-tint); color: var(--sell); }
.ic.reward { background: var(--reward-tint); color: var(--reward); }
.ic.ink { background: var(--bg-subtle); color: var(--text-primary); }
.ic.gray { background: var(--bg-subtle); color: var(--text-tertiary); }
.amt { flex: none; white-space: nowrap; }
.fr { padding: 0 16px 12px 64px; gap: 8px; margin-top: -1px; }
.amt.in { color: var(--brand-text); } .amt.out { color: var(--text-primary); } .amt.freeze, .amt.none { color: var(--text-tertiary); }
.none { padding: 40px 16px; gap: 12px; align-items: center; }
.n-ic { width: 64px; height: 64px; border-radius: 32px; background: var(--bg-subtle); display: flex; align-items: center; justify-content: center; }
.x { position: absolute; right: 0; top: 0; }
.chips { flex-wrap: wrap; gap: 8px; }
</style>
