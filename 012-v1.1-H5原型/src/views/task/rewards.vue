<!-- 006 ⑤k 奖励明细（任务清单「累计已领 N ARB ›」进入）。/task/rewards?s=
     list ⑤k 奖励记录 / ranged 选好日期区间（12-22）/ type ⑤k-3 选奖励类型 / range ⑤k-4 选日期区间（12-11 I #32）/ empty ⑤k-空 还没有记录
     12-15：去掉「我的邀请」页签，邀请的成员和奖励都在 010 团队中心看
     累计已领只算任务奖励（买卖奖励和返佣看 014 账变记录）；汇总卡用当前等级底色 -->
<template>
  <div class="page">
    <StatusBar />
    <NavBar type="sub" :title="t('奖励明细')" @back="$router.back()" @refresh="toast(t('已刷新'))" @close="$router.push('/task')" />
    <div class="content col">
      <div class="sm col" :style="{ backgroundImage: `url(${lvBg(3)})`, '--ink': lvInk(3) }">
        <span class="t12 ink">{{ t('累计已领') }}</span>
        <span class="row" style="gap:6px;align-items:baseline"><span class="n30 ink">{{ empty ? 0 : sum }}</span><span class="t14m ink">ARB</span></span>
        <span class="t12 ink">{{ t(range ? '所选期间已领 {n} ARB · 共 {n} 笔 · 奖励存入可用余额' : '本月已领 {n} ARB · 共 {n} 笔 · 奖励存入可用余额', empty ? 0 : sum, empty ? 0 : log.reduce((a, g) => a + g.rows.length, 0)) }}</span>
      </div>

      <div class="row" style="gap:8px">
        <!-- 12-11（I #32）：跟线上，按奖励类型 + 日期区间筛选 -->
        <VChip :state="kind !== '全部' ? 'ink' : 'off'" @click="sheet = 'type'">{{ t('奖励类型') }}：{{ t(kind) }} ▾</VChip>
        <VChip :state="range ? 'ink' : 'off'" @click="sheet = 'range'">{{ range || '12-01 – 12-11' }} ▾</VChip>
      </div>
      <StateView v-if="!groups.length" icon="g-gift" :title="t('还没有奖励记录')" :desc="t('完成任务领取奖励后，会在这里显示')" :btn="t('去做任务')" @action="$router.push('/task')" />
      <template v-for="g in groups" :key="g.md">
        <button class="dg row" @click="fold[g.md] = !fold[g.md]">
          <VIcon name="calendar" :size="16" color="#6B727C" />
          <span class="t14m">{{ t(...dayKey(g.md, g.label === 'today')) }}</span>
          <span class="t12 c3">{{ t('{n} 笔', g.rows.length) }}</span><span class="grow" />
          <span class="row t12 c3" style="gap:2px">{{ fold[g.md] ? t('点击展开') : t('收起') }}<VIcon :name="fold[g.md] ? 'chevron-down' : 'chevron-up'" :size="14" /></span>
        </button>
        <div v-if="!fold[g.md]" class="card col">
          <template v-for="(r, i) in g.rows" :key="i">
            <div v-if="i" class="hr" />
            <div class="lr row">
              <span class="ic" :class="r.icon"><VIcon :name="r.icon" :size="18" /></span>
              <span class="col grow" style="gap:2px;min-width:0"><span class="t14m">{{ t(...r.name) }}</span><span class="t12 c2">{{ t(r.kind) }} · {{ r.at }}</span></span>
              <span class="n14 cbt">+{{ r.amt }} ARB</span>
            </div>
          </template>
        </div>
      </template>
      <span class="t12 c2" style="text-align:center">{{ t('只显示任务奖励 · 买卖奖励和返佣见「账变记录」') }}</span>
    </div>

    <ChipPickSheet :show="sheet === 'type'" :title="t('奖励类型')" :options="KINDS" :value="kind" @close="sheet = ''" @confirm="kind = $event; sheet = ''" />
    <CalendarSheet :show="sheet === 'range'" range :title="t('选择日期区间')" @close="sheet = ''" @confirm="range = $event ? $event.join(' – ') : ''; sheet = ''" />
  </div>
</template>

<script setup lang="ts">
import StateView from '@/components/v11/StateView.vue'
import ChipPickSheet from '@/components/v11/ChipPickSheet.vue'
import CalendarSheet from '@/components/v11/CalendarSheet.vue'
import { computed, reactive, ref } from 'vue'
import { useRoute } from 'vue-router'
import StatusBar from '@/components/v11/StatusBar.vue'
import NavBar from '@/components/v11/NavBar.vue'
import VIcon from '@/components/v11/VIcon.vue'
import VButton from '@/components/v11/VButton.vue'
import VChip from '@/components/v11/VChip.vue'
import BottomSheet from '@/components/v11/BottomSheet.vue'
import { REWARD_LOG, lvBg, lvInk } from '@/mock/task'
import { t } from '@/proto/i18n'
import { dayKey } from '@/proto/fmt'
import { toast } from '@/proto/store'

const q = useRoute().query
const s = (q.s as string) || 'list'
const sum = Number(q.sum || 60) // 从权益页带过来；60 = VIP 会员的示意记录
const log = sum >= 60 ? REWARD_LOG.map((g, i) => (i || sum === 60 ? g : { ...g, rows: [{ name: ['邀请 {n} 位新用户', 3] as [string, number], icon: 'g-user-plus', kind: 'VIP 任务', at: '16:31', amt: sum - 60 }, ...g.rows] })) : [{ ...REWARD_LOG[0], rows: REWARD_LOG[0].rows.slice(-sum) }]
const empty = s === 'empty'
// 线上奖励类型（TASK_TYPE），后台下发
const KINDS = ['全部', '成功买入', '成功卖出', '实名认证', '买入引导', '卖出引导', '邀请新用户', '有效交易额任务', '邀请新用户并交易', '买入交易额', '实名认证并绑定 AutoWallet', 'USDT 充值']
const typeOf = (r: { name: (string | number)[] }) => (String(r.name[0]).startsWith('邀请') ? '邀请新用户并交易' : String(r.name[0]).startsWith('买入 ') ? '成功买入' : String(r.name[0]).startsWith('卖出 ') ? '成功卖出' : String(r.name[0]))
const kind = ref(s === 'type' ? '成功买入' : '全部')
const range = ref(s === 'ranged' ? '11-01 – 12-11' : '') // 12-22（P1-R21）：选了日期，汇总写「所选期间已领」
const month = ref(12)
const sheet = ref(['type', 'range'].includes(s) ? s : '')
const fold = reactive<Record<string, boolean>>({})
const groups = computed(() => (empty || month.value !== 12 ? [] : log
  .map((g) => ({ ...g, rows: g.rows.filter((r) => kind.value === '全部' || typeOf(r) === kind.value) }))
  .filter((g) => g.rows.length)))
</script>

<style scoped>
.page { min-height: 100vh; display: flex; flex-direction: column; }
.content { padding: 8px 16px 32px; gap: 16px; }
.sm { padding: 18px 20px; gap: 4px; border-radius: 20px; background-size: 100% 100%; box-shadow: var(--shadow-card); }
.ink { color: var(--ink); }
.chips { gap: 8px; overflow-x: auto; scrollbar-width: none; min-width: 0; }
.dg { height: 44px; padding: 0 16px; gap: 8px; border-radius: 12px; background: var(--bg-subtle); }
.hr { height: 1px; background: var(--border); }
.lr { padding: 14px 16px; gap: 12px; }
.ic { width: 36px; height: 36px; border-radius: 18px; background: var(--brand-tint-strong); display: flex; align-items: center; justify-content: center; flex: none; }
.ic.rocket { color: var(--success); }
.ic.sell { background: var(--success-tint); color: var(--success); }
.none { padding: 32px 16px; gap: 8px; align-items: center; text-align: center; }
.n-ic { width: 56px; height: 56px; border-radius: 28px; background: var(--bg-subtle); display: flex; align-items: center; justify-content: center; margin-bottom: 4px; }
.none .vb { margin-top: 8px; }
.mo { height: 48px; padding: 0 14px; border-radius: 12px; background: var(--bg-subtle); }
.mo.on { background: var(--brand-tint); }
</style>
