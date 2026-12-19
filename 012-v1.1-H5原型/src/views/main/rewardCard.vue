<!-- 017 奖励卡（Figma 017 ⑪-1 ~ ⑪-5）。/main/rewardsCardPage?s=
     usable ⑪-1 可用 / used ⑪-2 已使用 / expired ⑪-3 已过期 / rules ⑪-4 奖励卡规则弹层 / empty ⑪-5 没有可用的奖励卡
     状态：可用（今天过期置顶红字）/ 使用中（蓝）/ 已冻结（红，置灰）/ 未激活（排最后）/ 已使用 / 已过期 -->
<template>
  <div class="page">
    <StatusBar />
    <NavBar type="sub" :title="t('奖励卡')" @back="$router.back()" @refresh="toast(t('已刷新'))" @close="$router.push('/main')" />
    <div class="content col">
      <!-- 主卡：可用 N 张 · 共 X ARB（不含未激活） -->
      <div class="hero col">
        <div class="row"><span class="row t12m ch2 grow" style="gap:6px"><VIcon name="g-gift" :size="16" />{{ t('可用的奖励卡') }}</span>
          <button class="row t12m cgold" style="gap:2px" @click="sheet = true">{{ t('奖励卡规则') }}<VIcon name="chevron-right" :size="14" /></button></div>
        <span class="row" style="gap:6px;align-items:baseline">
          <span class="n30" :class="nUsable ? 'cgold' : 'cw'">{{ nUsable }}</span><span class="t14 ch2">{{ t('张') }}</span>
          <span v-if="nUsable" class="t14 ch2">{{ t('· 共 {n} ARB', fmt(sumUsable)) }}</span>
        </span>
        <span class="t12 ch2">{{ nUsable || nInactive ? t('另有 {n} 张未激活 · 每次卖出限用一张', nInactive) : t('参与活动、完成任务可能获得奖励卡') }}</span>
        <span v-if="nToday" class="warn row t12m"><VIcon name="hourglass" :size="14" />{{ t('{n} 张今天 {n} 过期', nToday, '23:59') }}</span>
      </div>

      <div class="seg row">
        <button v-for="k in TABS" :key="k" class="seg-i t14m" :class="{ on: tab === k }" @click="tab = k">{{ t(k) }}</button>
      </div>

      <template v-if="list.length">
        <span class="t12 c3">{{ t('共 {n} 张', list.length) }}</span>
        <div class="card col">
          <template v-for="(c, i) in list" :key="c.id">
            <div v-if="i" class="hr" />
            <div class="cr row" :class="{ dim: c.st === 'frozen' || tab !== '可用' }" @click="tap(c)">
              <span class="ic" :class="{ gray: GRAY.includes(c.st) }"><VIcon name="gift" :size="20" /></span>
              <span class="col grow" style="gap:2px;min-width:0">
                <span class="row" style="gap:4px;align-items:baseline"><span class="n17 amt">{{ fmt(c.amt) }}</span><span class="n12 c3">ARB</span></span>
                <span v-for="(l, j) in desc(c)" :key="j" class="t12" :class="c.st === 'today' ? 'cdanger' : 'c3'">{{ l }}</span>
              </span>
              <VButton v-if="c.st === 'ok' || c.st === 'today'" variant="secondary" size="S" @click.stop="$router.push('/sell')">{{ t('去使用') }}</VButton>
              <VButton v-else-if="c.st === 'inactive'" variant="secondary" size="S" @click.stop="$router.push('/main/collection/add?card=1')">{{ t('去激活') }}</VButton>
              <VTag v-else :tone="c.st === 'using' ? 'info' : c.st === 'frozen' ? 'danger' : 'neutral'">{{ t(TAG[c.st]) }}</VTag>
            </div>
          </template>
        </div>
      </template>
      <div v-else class="none col">
        <span class="n-ic"><VIcon name="gift" :size="26" /></span>
        <span class="t16b">{{ t(EMPTY[tab]) }}</span>
        <span class="t12 c3">{{ t('获得的奖励卡会出现在这里，用于卖出') }}</span>
      </div>
    </div>

    <!-- ⑪-4 奖励卡规则（示意文案） -->
    <BottomSheet :show="sheet" handle :closable="false" pad="10px 16px 28px" :gap="16" @close="sheet = false">
      <span class="t16b center" style="flex:none">{{ t('奖励卡规则') }}</span>
      <div class="col" style="gap:12px">
        <span v-for="(r, i) in RULES" :key="i" class="row t14 c2" style="gap:10px;align-items:flex-start"><b class="sn n12">{{ i + 1 }}</b><span class="grow">{{ t(r) }}</span></span>
      </div>
      <VButton variant="secondary" block @click="sheet = false">{{ t('知道了') }}</VButton>
    </BottomSheet>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import StatusBar from '@/components/v11/StatusBar.vue'
import NavBar from '@/components/v11/NavBar.vue'
import VIcon from '@/components/v11/VIcon.vue'
import VButton from '@/components/v11/VButton.vue'
import VTag from '@/components/v11/VTag.vue'
import BottomSheet from '@/components/v11/BottomSheet.vue'
import { t } from '@/proto/i18n'
import { toast } from '@/proto/store'

type St = 'today' | 'ok' | 'using' | 'frozen' | 'inactive' | 'used' | 'expired'
interface Card { id: string; amt: number; st: St; d?: string; tm?: string }
// 示意数据（Figma ⑪-1 ~ ⑪-3）；d = 日期 yyyy-mm-dd，tm = 时分
const ALL: Card[] = [
  { id: 'c1', amt: 500, st: 'today', tm: '23:59' },
  { id: 'c2', amt: 500, st: 'ok', d: '2026-12-08', tm: '23:59' },
  { id: 'c3', amt: 300, st: 'ok', d: '2026-12-15', tm: '23:59' },
  { id: 'c4', amt: 500, st: 'using' },
  { id: 'c5', amt: 500, st: 'frozen' },
  { id: 'c6', amt: 200, st: 'inactive', d: '2026-12-20', tm: '23:59' },
  { id: 'u1', amt: 500, st: 'used', d: '2026-12-01', tm: '14:20' },
  { id: 'u2', amt: 1000, st: 'used', d: '2026-11-25', tm: '09:12' },
  { id: 'x1', amt: 300, st: 'expired', d: '2026-11-28', tm: '23:59' },
]
const s = (useRoute().query.s as string) || 'usable'
const router = useRouter()
const cards = s === 'empty' ? [] : ALL
const TABS = ['可用', '已使用', '已过期']
const tab = ref(s === 'used' ? '已使用' : s === 'expired' ? '已过期' : '可用')
const ORDER: St[] = ['today', 'ok', 'using', 'frozen', 'inactive']
const list = computed(() => tab.value === '可用'
  ? cards.filter((c) => ORDER.includes(c.st)).sort((a, b) => ORDER.indexOf(a.st) - ORDER.indexOf(b.st))
  : cards.filter((c) => c.st === (tab.value === '已使用' ? 'used' : 'expired')))
const usable = computed(() => cards.filter((c) => c.st === 'ok' || c.st === 'today'))
const nUsable = computed(() => usable.value.length)
const sumUsable = computed(() => usable.value.reduce((a, c) => a + c.amt, 0))
const nInactive = computed(() => cards.filter((c) => c.st === 'inactive').length)
const nToday = computed(() => cards.filter((c) => c.st === 'today').length)
const fmt = (n: number) => n.toLocaleString('en-US')
const GRAY: St[] = ['using', 'frozen', 'inactive', 'used', 'expired']
const TAG: Record<string, string> = { using: '使用中', frozen: '已冻结', used: '已使用', expired: '已过期' }
const EMPTY: Record<string, string> = { '可用': '暂时没有可用的奖励卡', '已使用': '暂时没有已使用的奖励卡', '已过期': '暂时没有已过期的奖励卡' }
const RULES = ['奖励卡只能用于卖出，卖出数量等于卡面金额，每次卖出限用一张。', '使用时会跳到卖出页，按正常流程卖出（不输支付密码）；收款账户断连时要先连接。', '未激活的奖励卡，添加新的收款账户（APP 或 OTP 都可以）后自动激活。', '请在有效期内使用，过期后自动失效，不能恢复。', '奖励卡不计入账户余额；用奖励卡卖出、退回会记入账变记录。']
const ymd = (c: Card) => [...c.d!.split('-'), c.tm!] as string[]
const md = (c: Card) => [...c.d!.split('-').slice(1), c.tm!] as string[]
const desc = (c: Card): string[] => {
  if (c.st === 'today') return [t('今天 {n} 过期', c.tm!)]
  if (c.st === 'ok') return [t('有效期至 {n}-{n}-{n} {n}', ...ymd(c))]
  if (c.st === 'using') return [t('卖出中使用 · 卖单结束后变为已使用')]
  if (c.st === 'frozen') return [t('暂时不能使用，请联系客服')]
  if (c.st === 'inactive') return t('添加新的收款账户后激活\n有效期至 {n}-{n}-{n} {n}', ...ymd(c)).split('\n')
  if (c.st === 'used') return [t('{n}-{n} {n} 已用于卖出', ...md(c))]
  return [t('{n}-{n} {n} 已过期', ...md(c))]
}
// 已使用、已过期只展示，点击无反应；使用中 → 卖出详情；已冻结 → 客服
const tap = (c: Card) => {
  if (c.st === 'using') router.push('/sell/details?s=matching')
  else if (c.st === 'frozen') router.push('/helpCenter')
}
const sheet = ref(s === 'rules')
</script>

<style scoped>
.page { min-height: 100vh; display: flex; flex-direction: column; }
.content { padding: 8px 16px 32px; gap: 12px; flex: 1; }
.hero { padding: 20px; gap: 4px; border-radius: 20px; background: var(--bg-hero); }
.warn { align-self: flex-start; height: 28px; padding: 0 10px; gap: 4px; border-radius: 12px; background: var(--danger-tint); color: var(--danger); }
.seg { height: 48px; padding: 4px; gap: 4px; border-radius: 999px; background: var(--bg-subtle); }
.seg-i { flex: 1; height: 40px; border-radius: 999px; color: var(--text-secondary); }
.seg-i.on { background: var(--brand); color: var(--text-primary); }
.hr { height: 1px; background: var(--border); }
.cr { padding: 14px 16px; gap: 12px; min-height: 70px; }
.ic { width: 40px; height: 40px; border-radius: 20px; background: var(--reward-tint); color: var(--reward); display: flex; align-items: center; justify-content: center; flex: none; }
.ic.gray { background: var(--bg-subtle); color: var(--text-tertiary); }
.dim .amt { color: var(--text-secondary); }
.none { padding: 64px 16px 0; gap: 12px; align-items: center; }
.n-ic { width: 56px; height: 56px; border-radius: 28px; background: var(--bg-subtle); display: flex; align-items: center; justify-content: center; margin-bottom: 8px; color: var(--text-secondary); }
.sn { width: 20px; height: 20px; border-radius: 10px; background: var(--brand-tint); color: var(--brand-text); font-size: 11px; display: flex; align-items: center; justify-content: center; flex: none; margin-top: 1px; font-weight: 500; }
</style>
