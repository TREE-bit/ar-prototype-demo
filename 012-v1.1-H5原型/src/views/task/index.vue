<!-- 006 权益（Figma 006 ⑤ 系列）。/task?s=
     claim ⑤ LV3 有待领取（默认）/ claimed ⑤b 一键领取后 / claimPart 一键领取时有的已在别处领过（12-22） / done ⑤d 今日任务全部完成（12-12 去掉降级提醒） / lv0 ⑤e 新用户 / lv8 ⑤i 高等级
     VIP 栏目：vipLock ⑤j-1 没解锁 / vipApply ⑤j-2 可申请 / noKyc ⑤c-2 未实名点「申请成为 VIP」/ isVip ⑤j 已是 VIP（12-17 去掉 VIP 专区页和任务说明弹层）
     invite ⑤g 邀请栏目 / inviteImg · inviteLink · inviteApp ⑤g-2~4 分享弹层
     quick ⑤m 快捷 / NPC 会员：不显示 VIP 卡和邀请栏目（12-15）
     VIP 卡：未解锁（LV0–2）/ 可申请（LV3 起）/ 已是 VIP；「先实名」「审核中」12-09 作废：已实名点申请直接成为 VIP -->
<template>
  <div class="page">
    <StatusBar />
    <NavBar plain @scan="go(scanTo())" @refresh="toast(t('已刷新'))" @close="$router.push('/home')" />
    <div class="content col">
      <!-- 等级主卡 -->
      <LevelCard :lv="sc.lv" path>
        <template #head>
          <div class="row" style="gap:10px;align-items:baseline">
            <span class="lvt">LV{{ sc.lv }}</span>
            <button class="row t12m" style="gap:2px;color:var(--ink)" @click="go(`/task/level?lv=${sc.lv}`)">{{ t('等级详情') }}<VIcon name="chevron-right" :size="14" /></button>
          </div>
        </template>
        <div class="row" style="gap:12px">
          <span v-for="(k, i) in KPI" :key="k" class="col grow kpi" style="gap:6px;min-width:0">
            <span class="row" style="gap:3px;align-items:baseline"><span class="n17" :class="{ ok: sc.val[i] >= need[i] }">{{ fmt(sc.val[i]) }}</span><span class="n12 ink">/{{ fmt(need[i]) }}</span></span>
            <span class="t12 ink ellipsis">{{ t(k) }}</span>
            <span class="bar"><i :style="{ width: Math.min(100, (sc.val[i] / need[i]) * 100) + '%' }" :class="{ ok: sc.val[i] >= need[i] }" /></span>
          </span>
        </div>
        <!-- 12-12：等级只升不降（后端没有降级），去掉降级提醒 -->
      </LevelCard>

      <!-- 任务 / VIP / 邀请（12-17 加 VIP 栏目；快捷 / NPC 会员只有任务，不显示切换） -->
      <div v-if="!quick" class="seg row">
        <button class="seg-i t14m row" :class="{ on: tab === 'task' }" @click="tab = 'task'">{{ t('任务') }}<span v-if="claimable.length" class="sgn n12">{{ claimable.length }}</span></button>
        <button class="seg-i t14m row" :class="{ on: tab === 'vip' }" @click="tab = 'vip'">VIP<span v-if="vip === 'vip' && vipN" class="sgn n12">{{ vipN }}</span></button>
        <button class="seg-i t14m" :class="{ on: tab === 'invite' }" @click="tab = 'invite'">{{ t('邀请') }}</button>
      </div>

      <template v-if="tab === 'task'">
        <div class="row" style="gap:8px">
          <span class="t16b">{{ t('任务清单') }}</span><button class="t12m cbt" style="white-space:nowrap" @click="go('/task/rule')">{{ t('规则') }} ›</button><span class="t12 c3 grow ellipsis">{{ tasks.some((x) => !x.once) ? t('每日 {n} 点刷新', 0) : '' }}</span>
          <button class="row t12m cbt" style="gap:2px" @click="go(sc.sum + got ? `/task/rewards?sum=${sc.sum + got}` : '/task/rewards?s=empty')">{{ t('累计已领 {n} ARB', sc.sum + got) }}<VIcon name="chevron-right" :size="14" /></button>
        </div>
        <div class="card col">
          <!-- 待领取满 2 个才出现，文字按钮（12-17 降权，原来是单独的黄色大卡） -->
          <template v-if="claimable.length > 1">
            <div class="cb row"><VIcon name="gift" :size="16" /><span class="t12m">{{ t('{n} 个奖励待领取', claimable.length) }}</span><span class="t12 c3 grow ellipsis">{{ t('共 {n} ARB', claimSum) }}</span><button class="t12m cbt" @click="claimAll">{{ t('一键领取') }}</button></div>
            <div class="hr" />
          </template>
          <!-- ⑤d 任务全部完成 -->
          <div v-if="!open.length" class="alldone col">
            <span class="ad-ic"><VIcon name="check-circle" :size="26" color="#17A05A" /></span>
            <span class="t14m">{{ t('任务已全部完成') }}</span>
            <span class="t12 c2">{{ t('有新任务会显示在这里') }}</span>
          </div>
          <template v-for="(x, i) in shown" :key="x.id">
            <div v-if="i" class="hr" />
            <TaskRow :x="x" @claim="claim(x)" @go="goTask(x)" />
          </template>
          <template v-if="open.length > 5">
            <div class="hr" />
            <button class="more row t12 c2" @click="all = !all">{{ all ? t('收起') : t('展开全部（还有 {n} 项）', open.length - 5) }}<VIcon :name="all ? 'chevron-up' : 'chevron-down'" :size="14" /></button>
          </template>
          <template v-if="finished.length">
            <div class="hr" />
            <button class="more row t12 c2" style="justify-content:flex-start" @click="showDone = !showDone">
              <VIcon name="check-circle" :size="16" color="#17A05A" /><span class="grow" style="text-align:left">{{ t('已完成 {n} 项', finished.length) }}</span><VIcon :name="showDone ? 'chevron-up' : 'chevron-down'" :size="14" />
            </button>
            <template v-if="showDone">
              <template v-for="x in finished" :key="x.id"><div class="hr" /><TaskRow :x="x" /></template>
            </template>
          </template>
        </div>
      </template>

      <!-- ⑤j VIP 栏目：没解锁 / 可申请 = VIP 卡 + 权益；已是 VIP = VipPanel -->
      <template v-if="tab === 'vip' && vip !== 'vip'">
        <div class="card vip col">
          <div class="row" style="gap:12px">
            <img class="vp-ic" :src="vip === 'lock' ? vipLock : vipOn" alt="" />
            <span class="col grow" style="gap:2px;min-width:0">
              <span class="t14m">{{ t('VIP 会员') }}</span>
              <span class="t12 c2 ellipsis">{{ vip === 'lock' ? t('升到 LV{n} 即可申请成为 VIP', 3) : t('你已获得 VIP 申请资格') }}</span>
            </span>
            <VTag :tone="vip === 'lock' ? 'neutral' : 'gold'">{{ vip === 'lock' ? t('未解锁') : t('可申请') }}</VTag>
          </div>
          <VButton v-if="vip === 'lock'" variant="secondary" size="M" block @click="go(`/task/level?lv=${sc.lv}`)">{{ t('查看升级条件') }}</VButton>
          <VButton v-else variant="soft" size="M" block @click="applyVip">{{ t('申请成为 VIP') }}</VButton>
        </div>
        <VipRights />
      </template>
      <VipPanel v-if="vip === 'vip'" v-show="tab === 'vip'" @count="vipN = $event" @got="got += $event" />

      <!-- ⑤g 邀请栏目（和 004 ⑦ 共用内容） -->
      <div v-if="tab === 'invite'" class="card inv col">
        <span class="t16b">{{ t('邀请好友加入 AR Wallet') }}</span>
        <span class="t12 c2">{{ t('好友用你的邀请码注册，就会成为你的团队成员') }}</span>
        <div class="code row">
          <span class="col grow" style="gap:2px"><span class="t12 c3">{{ t('我的邀请码') }}</span><span class="n14">ARBN1JU</span></span>
          <VButton size="S" @click="toast(t('已复制邀请码'))"><VIcon name="copy" :size="14" />{{ t('复制') }}</VButton>
        </div>
        <div v-for="(x, i) in STEPS" :key="i" class="row" style="gap:12px">
          <span class="no n14">{{ i + 1 }}</span><span class="t14">{{ t(x) }}</span>
        </div>
        <VButton block glow @click="share = 'img'">{{ t('立即邀请') }}</VButton>
        <button class="row t12m c2" style="gap:2px;justify-content:center;height:16px" @click="go('/main/team')">{{ t('去团队中心查看') }}<VIcon name="chevron-right" :size="14" /></button>
      </div>

      <!-- 12-11（G #19）：去掉领奖播报 -->
    </div>
    <TabBar active="task" />

    <!-- ⑤c-2 先完成实名认证 -->
    <CenterDialog :show="kycDlg" @close="kycDlg = false">
      <span class="kd-ic"><VIcon name="idcard" :size="28" color="#E5484D" /></span>
      <span class="col" style="gap:4px;align-items:center;text-align:center"><span class="t16b">{{ t('先完成实名认证') }}</span><span class="t12 c2">{{ t('申请 VIP 需要先完成实名认证。认证通过后回来点「申请成为 VIP」，立即开通，不用审核') }}</span></span>
      <VButton block glow @click="go('/main/verified')">{{ t('去实名认证') }}</VButton>
      <button class="t12m c2 dlk" @click="kycDlg = false">{{ t('暂不') }}</button>
    </CenterDialog>

    <InviteShare :show="!!share" :init="share || 'img'" @close="share = ''" />
  </div>
</template>

<script lang="ts">
// 去等级详情、实名、团队中心再返回时，留在原来的栏目
let keep = { s: '', tab: 'task', vip: 'lock' as 'lock' | 'apply' | 'vip' }
</script>

<script setup lang="ts">
import { computed, defineComponent, h, reactive, ref, watchEffect } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import StatusBar from '@/components/v11/StatusBar.vue'
import NavBar from '@/components/v11/NavBar.vue'
import TabBar from '@/components/v11/TabBar.vue'
import VIcon from '@/components/v11/VIcon.vue'
import VButton from '@/components/v11/VButton.vue'
import VTag from '@/components/v11/VTag.vue'
import CenterDialog from '@/components/v11/CenterDialog.vue'
import InviteShare from '@/components/v11/InviteShare.vue'
import LevelCard from '@/components/v11/LevelCard.vue'
import VipPanel from '@/components/v11/VipPanel.vue'
import VipRights from '@/components/v11/VipRights.vue'
import { NEED, sceneFor, tasksFor, type Task } from '@/mock/task'
import vipOn from '@/assets/svg/vip.svg'
import vipLock from '@/assets/svg/vip-lock.svg'
import { t } from '@/proto/i18n'
import { fmt } from '@/proto/fmt'
import { nav, scanTo, toast } from '@/proto/store'

const route = useRoute(); const router = useRouter()
const s = (route.query.s as string) || 'claim'
const go = (p: string) => router.push(p)
const sc = sceneFor(s)
const need = NEED[Math.min(sc.lv + 1, 10)]
const KPI = ['有效交易额', '买入成功', '卖出成功']
const STEPS = ['分享你的专属链接或邀请海报', '好友注册并完成首笔交易', '好友交易越多，你的返佣越高']

// 12-15：快捷 / NPC 会员不显示 VIP 卡、邀请栏目和邀请类任务
const quick = s === 'quick'
const tasks = reactive(tasksFor(s).filter((x) => !quick || x.to !== 'invite'))
const got = ref(0)
const all = ref(false); const showDone = ref(s === 'done')
const tab = ref(nav.back && keep.s === s ? keep.tab : s.startsWith('invite') ? 'invite' : ['vipLock', 'vipApply', 'noKyc', 'isVip'].includes(s) ? 'vip' : 'task')
const vipN = ref(0)
const share = ref(({ inviteImg: 'img', inviteLink: 'link', inviteApp: 'app' } as Record<string, string>)[s] || '')
const vip = ref(nav.back && keep.s === s ? keep.vip : sc.vip)
watchEffect(() => { keep = { s, tab: tab.value, vip: vip.value } })
if (s === 'claimPart' && !nav.back) setTimeout(() => claimAll(), 300)
// 12-25：单个领取，接口成功但没入账 → 不弹成功，只提示并刷新
if (s === 'claimMiss' && !nav.back) setTimeout(() => toast(t('这个奖励没领到，列表已刷新'), false), 300)
const kycDlg = ref(s === 'noKyc' && !nav.back)

const isDone = (x: Task) => x.cur >= x.total
const claimable = computed(() => tasks.filter((x) => isDone(x) && !x.claimed))
const claimSum = computed(() => claimable.value.reduce((a, x) => a + x.reward, 0))
// 未领完的排前面（待领取 → 进行中），领完的收进「已完成」
const open = computed(() => [...tasks.filter((x) => !x.claimed)].sort((a, b) => +isDone(b) - +isDone(a)))
const shown = computed(() => (all.value ? open.value : open.value.slice(0, 5)))
const finished = computed(() => tasks.filter((x) => x.claimed))

function claim(x: Task) { x.claimed = true; got.value += x.reward; toast(t('已领取 {n} ARB，已存入可用余额', x.reward)) }
// 12-18 预评审 N24：前端逐个调领取接口；全成功 → 领到 N 个共 X ARB；有失败 → 加「M 个没领到，请再试」，没领到的留在待领取（?fail=1 演示）
function claimAll() {
  const list = claimable.value; const bad = route.query.fail ? list.slice(-1) : []
  // 12-22：个数和金额按接口返回的实发汇总；别处已经领过的（claimPart 演示第 1 个）标成已领取，但不算进来
  const dup = s === 'claimPart' ? list.slice(0, 1) : []
  const okList = list.filter((x) => !bad.includes(x) && !dup.includes(x)); const n = okList.reduce((a, x) => a + x.reward, 0)
  ;[...okList, ...dup].forEach((x) => (x.claimed = true)); got.value += n
  toast(bad.length ? t('领到 {n} 个，共 {n} ARB；{n} 个没领到，请再试', okList.length, n, bad.length) : t('领到 {n} 个，共 {n} ARB', okList.length, n), !bad.length)
}
function applyVip() {
  if (!sc.kyc) { kycDlg.value = true; return }
  vip.value = 'vip'; toast(t('已成为 VIP'))
}
function goTask(x: Task) {
  // 12-11（J #47/#58）：跳线上指引页，看完算完成
  if (x.to === 'guide') { toast(t('打开线上{name}（沿用线上换皮）', t(String(x.name[0])))); setTimeout(() => { x.cur = x.total; toast(t('已看完引导，奖励待领取')) }, 1500) } else if (x.to === 'invite') { tab.value = 'invite'; share.value = 'img' } else go(x.to)
}
// 进度虚线：10 段
const Dashes = defineComponent({
  props: { cur: Number, total: Number },
  setup: (p) => () => h('span', { class: 'dash' }, Array.from({ length: 10 }, (_, i) => h('i', { class: i < Math.round(((p.cur || 0) / (p.total || 1)) * 10) ? 'on' : '' }))),
})
// 任务行（v11/TaskRow）：按钮统一 66 宽
const TaskRow = defineComponent({
  props: { x: { type: Object as () => Task, required: true } },
  emits: ['claim', 'go'],
  setup: (p, { emit }) => () => {
    const x = p.x; const done = isDone(x)
    return h('div', { class: 'tr row' }, [
      h('span', { class: ['tr-ic', done && !x.claimed ? 'gold' : ''] }, [x.claimed ? h(VIcon, { name: 'check-circle', size: 20, color: '#17A05A' }) : h(VIcon, { name: x.icon === 'user' ? 'g-user-plus' : x.icon, size: 20 })]),
      h('span', { class: 'col grow', style: 'gap:6px;min-width:0' }, [
        h('span', { class: 'row', style: 'gap:6px' }, [h('span', { class: ['t14m ellipsis', x.claimed ? 'c2' : ''] }, t(...x.name)), x.once ? h(VTag, { tone: 'gold' }, () => t('新手')) : null]),
        x.claimed ? h('span', { class: 't12 c3' }, t('已领取')) : done ? h('span', { class: 't12 cbt' }, t('已完成，奖励待领取'))
          : h('span', { class: 'row', style: 'gap:10px' }, [h(Dashes, { cur: x.cur, total: x.total }), h('span', { class: 'n12 c2' }, `${fmt(x.cur)}/${fmt(x.total)}`)]),
      ]),
      h('span', { class: 'col', style: 'gap:8px;align-items:flex-end' }, [
        h('span', { class: ['n14', x.claimed ? 'c3' : 'crew'] }, `+${x.reward} ARB`),
        x.claimed ? null : done
          ? h(VButton, { size: 'S', class: 'w66', onClick: () => emit('claim') }, () => t('领取'))
          : h(VButton, { size: 'S', variant: 'secondary', class: 'w66', onClick: () => emit('go') }, () => t(x.btn)),
      ]),
    ])
  },
})
</script>

<style scoped>
.page { min-height: 100vh; display: flex; flex-direction: column; }
.content { padding: 8px 16px 112px; gap: 16px; }
.lvt { font-family: var(--font-num); font-size: 30px; line-height: 36px; font-weight: 700; color: var(--ink); }

.ink { color: var(--ink); }
.kpi { white-space: nowrap; } .kpi:first-child { flex-grow: 1.35; }
.kpi .n17 { color: var(--ink); } .kpi .n17.ok { color: var(--success); }
.bar { height: 4px; border-radius: 2px; background: rgba(31, 38, 47, .1); overflow: hidden; }
.bar i { display: block; height: 100%; background: var(--ink); border-radius: 2px; } .bar i.ok { background: var(--success); }
.warn { margin-top: 14px; height: 36px; padding: 0 12px; gap: 8px; border-radius: 12px; background: #fff; color: var(--danger); }
.cb { height: 44px; padding: 0 16px; gap: 8px; white-space: nowrap; }
.cb button { height: 44px; padding: 0 16px; margin-right: -16px; flex: none; }
.vp-ic { width: 44px; height: 44px; flex: none; }
.vip { padding: 16px; gap: 12px; }
.seg { height: 48px; padding: 4px; gap: 4px; border-radius: 999px; background: #fff; }
.seg-i { flex: 1; height: 40px; border-radius: 999px; color: var(--text-secondary); justify-content: center; gap: 6px; }
.seg-i.on { background: var(--brand); color: var(--text-primary); }
.sgn { min-width: 18px; height: 18px; padding: 0 5px; border-radius: 9px; background: var(--danger); color: #fff; line-height: 18px; font-size: 11px; }
.hr { height: 1px; background: var(--border); }
.more { height: 44px; padding: 0 16px; gap: 4px; justify-content: center; }
.alldone { padding: 28px 16px 20px; gap: 8px; align-items: center; text-align: center; }
.ad-ic { width: 48px; height: 48px; border-radius: 24px; background: var(--success-tint); display: flex; align-items: center; justify-content: center; }
:deep(.tr) { padding: 14px 16px; gap: 12px; }
:deep(.tr-ic) { width: 40px; height: 40px; border-radius: 20px; background: var(--bg-subtle); display: flex; align-items: center; justify-content: center; flex: none; }
:deep(.tr-ic.gold) { background: var(--brand-tint-strong); }
:deep(.w66) { width: 66px; padding: 0; }
:deep(.crew) { color: var(--reward); }
:deep(.dash) { display: inline-flex; gap: 3px; flex: none; }
:deep(.dash i) { width: 9px; height: 3px; border-radius: 2px; background: var(--border); }
:deep(.dash i.on) { background: var(--brand); }
.inv { padding: 20px; gap: 12px; }
.code { padding: 8px 8px 8px 14px; border-radius: 12px; background: var(--bg-subtle); gap: 10px; }
.no { width: 28px; height: 28px; border-radius: 14px; background: var(--brand-tint); color: var(--brand-text); display: flex; align-items: center; justify-content: center; flex: none; }
.tick { height: 36px; padding: 0 14px; gap: 8px; border-radius: 12px; background: #fff; }
.tk-enter-active, .tk-leave-active { transition: all .25s; } .tk-enter-from { opacity: 0; transform: translateY(8px); } .tk-leave-to { opacity: 0; transform: translateY(-8px); }
.kd-ic { width: 56px; height: 56px; border-radius: 28px; background: var(--danger-tint); display: flex; align-items: center; justify-content: center; }
</style>
