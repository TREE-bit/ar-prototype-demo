<!-- 003-1 卖出详情（母单）+ 撤单。Figma 页「003-1 卖出母单详情页」1033:45667。
     /sell/details?s=  new ③g 刚挂出 / matching ③h / timeout ③i 匹配超时 / timeoutEnd ③j 超时待完结 / endedFrozen ③j-2 部分成功 / endedDone ③j-3 已完成 / endedFail ③j-4 失败 / resell ③y 重新卖出连接 APP / timeoutCancel ③i 点撤单
     /sell/cancel?s=   reason ③p-2 撤单 / done ③r 撤单后（12-19 C01：撤单次数同线上，显示今日剩余次数） -->
<template>
  <div class="page">
    <StatusBar />
    <NavBar type="sub" :title="t('卖出详情')" @back="$router.back()" @refresh="toast(t('已刷新'))" @close="go('/sell')" />

    <div class="content col">
      <!-- 母单主卡（12-16 16:06 重做）：状态条 + 卖出数量 + 分段进度 + 收款账户一行 + 操作。和卖出页墨黑输入主卡拉开区别 -->
      <div class="hero col">
        <div class="st row" :class="`s-${HEAD[d.status].c}`">
          <span class="st-ic"><VIcon :name="HEAD[d.status].icon" :size="22" color="#fff" /></span>
          <div class="col grow" style="gap:2px"><span class="st-t">{{ t(d.status) }}</span><span class="t12 c2">{{ desc }}</span></div>
          <!-- 12-16 17:42：匹配中显示剩余时间（后端 matchExpireTime，秒），到 0 变「匹配超时」 -->
          <div v-if="d.status === '匹配中'" class="col cd"><span class="t11m c2">{{ t('剩余时间') }}</span><span class="cd-n">{{ hms }}</span></div>
        </div>
        <div class="bd col">
          <div class="row" style="gap:8px;align-items:flex-end">
            <div class="col grow" style="gap:2px"><span class="t12 c2">{{ t('卖出数量') }}</span><span class="row" style="gap:4px;align-items:baseline"><span class="n22">{{ fmt(d.total) }}</span><span class="t14m c2">ARB</span></span></div>
            <div class="col" style="gap:2px;align-items:flex-end;flex:none"><span class="row t12 c2" style="gap:4px">{{ 'MS2563024' + (d.id || ORDER.id) }}<CopyNo :no="'MS2563024' + (d.id || ORDER.id)" /></span><span class="t12 c2">{{ (d.date || ORDER.date).slice(0, 2).join('-') }} {{ (d.date || ORDER.date)[2] }}</span></div>
          </div>
          <div class="col" style="gap:12px">
            <div class="bar row"><template v-for="(x, i) in seg" :key="i"><i v-if="x.n" :class="`b${i}`" :style="{ flex: x.n }" /></template></div>
            <div class="row" style="gap:8px;align-items:flex-start"><div v-for="(x, i) in seg" :key="i" class="col sg" style="gap:2px"><span class="row t12 c2" style="gap:5px"><i class="dot" :class="`b${i}`" />{{ t(x.k) }}</span><span class="n17" :class="{ c3: !x.n }">{{ fmt(x.n) }}</span></div></div>
          </div>
          <div class="hr" />
          <div class="row" style="gap:10px">
            <BankIcon :name="d.acc.bank" :size="32" />
            <div class="col grow"><span class="t14m ellipsis">{{ d.acc.upi }}</span><span class="t12 c2">{{ t('收款账户 · {code} 协议 · 已卖 {n}/{n} 笔', d.acc.proto, d.done, d.subCount) }}</span></div>
            <VTag :tone="d.acc.ok ? 'success' : 'danger'">{{ d.acc.ok ? t('已连接') : t('已断连') }}</VTag>
          </div>
          <div v-if="d.status === '匹配超时'" class="col" style="gap:8px"><VButton variant="sell" block @click="openResell">{{ t('重新卖出 {n} ARB', fmt(rest)) }}</VButton><span class="t12 c2 center">{{ t('未匹配的会继续匹配，还是这笔卖单') }}</span></div>
          <!-- 12-16：撤单减弱成一行灰色小字（匹配中、匹配超时都能撤，K-Q01；匹配超时走线上 cancelSellOrder） -->
          <div v-if="canRevoke" class="row rv"><span class="t12 c2 grow">{{ revokeTip }}</span><button class="row t12m c2" style="gap:2px;flex:none" @click="openCancel()">{{ t('撤单') }}<VIcon name="chevron-right" :size="14" /></button></div>
        </div>
      </div>

      <!-- 刚挂出：还没有子单 -->
      <template v-if="!d.subCount && !ended">
        <SectionHeader>{{ t('子单 {n}', 0) }}</SectionHeader>
        <div class="card nosub t12 c3 center ellipsis">{{ t('匹配到买家后，拆分出的子单会显示在这里') }}</div>
      </template>

      <!-- 需要你处理：和卖出页母单行同一风格（12-16 16:06）；UTR 进子单详情看 -->
      <template v-if="d.todo.length">
        <SectionHeader>{{ t('需要你处理 {n}', d.todo.length) }}</SectionHeader>
        <div class="col" style="gap:12px">
          <SubRow v-for="x in d.todo" :key="x.id" :amount="x.amount" :status="TODO_META[x.kind].tag" :tone="TODO_META[x.kind].tone" :frozen="x.kind.startsWith('frozen')" :reason="TODO_META[x.kind].reason" :no="x.no" :time="x.time" :btn="TODO_META[x.kind].btn" :primary="TODO_META[x.kind].primary" @open="openSub(TODO_SUB[x.kind], x)" @act="todoAct(x)" />
        </div>
      </template>

      <!-- 进行中：同样的行，没有按钮 -->
      <template v-if="d.doing.length">
        <SectionHeader :more="t('按创建时间')">{{ t('进行中 {n}', d.doing.length) }}</SectionHeader>
        <div class="col" style="gap:12px"><SubRow v-for="r in d.doing" :key="r.id" :amount="r.amount" :status="r.status" :tone="ROW_TONE[r.status]" :no="'MS2563024' + r.no" :time="r.time" :mute="['支付超时', '取消', '失败'].includes(r.status)" @open="openSub(ROW_SUB[r.status], r)" /></div>
      </template>

      <!-- 已结束（一行汇总） -->
      <button v-if="d.ended" class="ended row" @click="endedOpen = !endedOpen">
        <span class="ed-ic"><VIcon name="history" :size="20" color="#2F78E8" /></span>
        <span class="col grow" style="gap:2px;text-align:left;min-width:0"><span class="t14m ellipsis">{{ t(...d.ended.title) }}</span><span class="t12 c2 ellipsis">{{ t(...d.ended.sub) }}</span></span>
        <VIcon :name="endedOpen ? 'chevron-up' : 'chevron-down'" :size="16" color="#6B727C" />
      </button>
      <div v-if="d.ended && endedOpen" class="col" style="gap:12px"><SubRow v-for="r in d.ended.rows" :key="r.id" :amount="r.amount" :status="r.status" :tone="ROW_TONE[r.status]" :no="'MS2563024' + r.no" :time="r.time" :mute="['支付超时', '取消', '失败'].includes(r.status)" @open="openSub(ROW_SUB[r.status], r)" /></div>

      <!-- 已结束的母单：列出子单 -->
      <template v-if="d.others?.length">
        <SectionHeader>{{ d.todo.length ? t('其他子单 {n}', d.others.length) : t('子单 {n}', d.others.length) }}</SectionHeader>
        <div class="col" style="gap:12px"><SubRow v-for="r in d.others" :key="r.id" :amount="r.amount" :status="r.status" :tone="ROW_TONE[r.status]" :no="'MS2563024' + r.no" :time="r.time" :mute="['支付超时', '取消', '失败'].includes(r.status)" @open="openSub(ROW_SUB[r.status], r)" /></div>
      </template>

      <div class="row t12 c3" style="justify-content:center;gap:4px">{{ t('卖出遇到问题？') }}<button class="row t12m cbt" style="gap:2px" @click="toast(t('已打开 LiveChat'))">{{ t('联系客服') }}<VIcon name="chevron-right" :size="14" /></button></div>
    </div>

    <!-- ③p / ③q 撤单 -->
    <BottomSheet :show="sheet === 'cancel'" handle :closable="false" pad="12px 16px 28px" :gap="12" @close="sheet = ''">
      <div class="row" style="gap:8px;height:24px;flex:none"><span class="t16b grow">{{ t('撤单') }}</span><button @click="sheet = ''"><VIcon name="close" :size="20" color="#9EA4AC" /></button></div>
      <div class="cx col">
        <div class="row" style="gap:8px"><span class="t14 c2 grow ellipsis">{{ t('撤回未匹配，退回可用余额') }}</span><span class="n14">{{ fmt(rest) }} ARB</span></div>
        <!-- C01（12-19 同线上）：当天撤单次数 / 后台上限；用完后不显示撤单入口。12-22：只有匹配中有这一行 -->
        <div v-if="d.status === '匹配中'" class="row" style="gap:8px"><span class="t14 c2 grow ellipsis">{{ t('今日剩余可撤单次数') }}</span><span class="n14">{{ cancelLeft }} / {{ CANCEL_MAX }}</span></div>
        <div v-if="running" class="row t12 cpend" style="gap:6px;align-items:flex-start"><VIcon name="hourglass" :size="14" style="margin-top:1px" /><span>{{ t('还有 {n} 笔子单在进行中，照常进行。撤单后卖单变为「超时待完结」，子单全部结束后自动变为部分成功或失败。', running) }}</span></div>
      </div>
      <!-- 撤单不选原因（K-Q01）；次数同线上（12-19 C01，后台 cancelMatchTimesLimit），Figma ③p-2 1033:46436 -->
      <VButton variant="danger" block @click="doCancel">{{ t('确认撤单') }}</VButton>
      <button class="t14m c2" style="height:32px;flex:none" @click="sheet = ''">{{ t('再等等') }}</button>
    </BottomSheet>

    <!-- ③y 匹配超时 · 重新卖出 → 先连接收款账户：APP 去银行 APP 登录，OTP 填验证码（12-16 23:10） -->
    <AppConnectSheet :show="sheet === 'app'" :upi="d.acc.upi" @close="sheet = ''" @done="otpDone" />

    <!-- 子单：OTP 解冻 / 重连 OTP -->
    <OtpConnectSheet :show="sheet === 'otp'" :title="otpFor?.kind === 'frozen' ? t('OTP 解冻') : ''" :desc="otpDesc" :unsent="unsentRe" @sent="unsentRe = false" @close="sheet = ''" @done="otpDone" />
  </div>
</template>

<script setup lang="ts">
import { computed, onUnmounted, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import StatusBar from '@/components/v11/StatusBar.vue'
import NavBar from '@/components/v11/NavBar.vue'
import VIcon from '@/components/v11/VIcon.vue'
import VButton from '@/components/v11/VButton.vue'
import VTag from '@/components/v11/VTag.vue'
import SubRow from '@/components/v11/SubRow.vue'
import CopyNo from '@/components/v11/CopyNo.vue'
import BankIcon from '@/components/v11/BankIcon.vue'
import SectionHeader from '@/components/v11/SectionHeader.vue'
import BottomSheet from '@/components/v11/BottomSheet.vue'
import OtpConnectSheet from '@/components/v11/OtpConnectSheet.vue'
import AppConnectSheet from '@/components/v11/AppConnectSheet.vue'
import { t } from '@/proto/i18n'
import { otpText } from '@/proto/otpText'
import { durKey, fmt } from '@/proto/fmt'
import { nav, toast } from '@/proto/store'
import { details, ORDER, TODO_META, type SubTodo } from '@/mock/sellDetail'

const route = useRoute(); const router = useRouter()
const isCancel = route.path === '/sell/cancel'
const s = (route.query.s as string) || (isCancel ? 'reason' : 'new')
const go = (p: string) => router.push(p)

const base = isCancel ? 'matching' : s.startsWith('resellOtp') ? 'timeoutOtp' : (s === 'resell' || s.startsWith('resellApp') || s === 'timeoutCancel') ? 'timeout' : s === 'autoRe' || s === 'cancelLimit' ? 'matching' : details[s] ? s : 'new'
const d = reactive(details[base]())
const cancelled = ref(false)
const resent = ref(false)
// 匹配倒计时
const left = ref(s === 'new' ? 5998 : 4894)
const timer = window.setInterval(() => { if (d.status !== '匹配中') return; if (left.value > 0) left.value--; else { d.status = '匹配超时'; d.acc.ok = false } }, 1000)
onUnmounted(() => clearInterval(timer))
const hms = computed(() => [Math.floor(left.value / 3600), Math.floor(left.value / 60) % 60, left.value % 60].map((n) => String(n).padStart(2, '0')).join(':'))

// 状态条：底色、图标跟母单状态走（Figma v11/SellStatusHead 1042:2164）
const HEAD = { 匹配中: { c: 'info', icon: 'refresh' }, 匹配超时: { c: 'ink', icon: 'history' }, 超时待完结: { c: 'pending', icon: 'hourglass' }, 部分成功: { c: 'pending', icon: 'flag' }, 已完成: { c: 'success', icon: 'check' }, 失败: { c: 'neutral', icon: 'close' } } as const
// 点子单进子单详情（④h），按状态对应；返回回到这里（12-16）
const TODO_SUB = { appeal: 'h6', frozen: 'h7', frozenApp: 'h7d', frozenOk: 'h7k', frozenCs: 'h7b', timeout: 'h5' } as const
const ROW_SUB = { 确认中: 'h2', 待支付: 'h1', 复核中: 'h12', 已完成: 'h8', 支付超时: 'h9', 取消: 'h10', 失败: 'h11' } as const
const ROW_TONE = { 确认中: 'info', 待支付: 'pending', 复核中: 'info', 已完成: 'success', 支付超时: 'neutral', 取消: 'neutral', 失败: 'neutral' } as const
const openSub = (k: string, x: { amount: number; no: string }) => go(`/order/sub?s=${k}&amt=${x.amount}&no=${x.no}`)
const ended = computed(() => ['部分成功', '已完成', '失败'].includes(d.status))
const endedOpen = ref(false)
// C01 撤单次数（同线上，12-22 写清）：只管匹配中 —— 用完不显示撤单；匹配超时不扣次数、不受上限，弹层不写剩余次数
const CANCEL_MAX = 3
const cancelLeft = ref(s === 'cancelLimit' ? 0 : 2)
const canRevoke = computed(() => (d.status === '匹配中' && !cancelled.value && cancelLeft.value > 0) || d.status === '匹配超时')
const revokeTip = computed(() => (d.status === '匹配超时' ? t('不想等了？可以撤回 {n} ARB', fmt(rest.value)) : d.matched ? t('只撤未匹配的 {n} ARB，子单照常进行', fmt(rest.value)) : t('还没匹配到买家，可以整笔撤回')))
const rest = computed(() => d.total - d.matched)
const running = computed(() => d.todo.length + d.doing.length)
// 分段进度：3 段加起来 = 卖出数量。进行中 = 已匹配、还没结束的子单（含申诉中、冻结）；部分成功时第 2 段是「冻结中」
const seg = computed(() => {
  const mid = ended.value ? [...d.todo, ...d.doing].reduce((a, x) => a + x.amount, 0) : d.matched - d.sold
  return [{ k: '已卖出', n: d.sold }, { k: ended.value && mid ? '冻结中' : '进行中', n: mid }, { k: cancelled.value || ended.value ? '已退回' : d.status === '匹配中' ? '待匹配' : '未匹配', n: d.total - d.sold - mid }]
})
const desc = computed(() => {
  if (cancelled.value) return running.value ? t('已撤单，{n} ARB 已退回可用余额；下面的子单完结后结束', fmt(rest.value)) : t('已撤单，{n} ARB 已退回可用余额', fmt(rest.value))
  if (d.status === '匹配中') return d.matched || resent.value ? t('正在为你匹配买家') : t('卖单已挂出，正在为你匹配买家')
  // 12-16（K1-186）：是同一笔卖单继续匹配，单号不变
  if (d.status === '匹配超时') return t('还有 {n} ARB 没匹配到买家', fmt(rest.value))
  if (d.status === '部分成功') return d.todo.length ? t('这笔卖单已结束，还有 {n} 笔子单冻结着，处理完才能退回', d.todo.length) : t('这笔卖单已结束')
  if (d.status === '已完成') return t('全部卖出，用时 {n}', t(...durKey(d.mins || 0)))
  if (d.status === '失败') return t('没有匹配到买家，{n} ARB 已退回可用余额', fmt(d.total))
  return t('未匹配的 {n} ARB 不再卖出，下面的子单完结后结束', fmt(rest.value))
})

const sheet = ref('')
const unsentRe = ref(false) // 进详情自动弹重连：先点「发送验证码」才发短信
const otpFor = ref<SubTodo>()
const todoAct = (x: SubTodo) => {
  if (x.kind === 'appeal') return toast(t('已打开 LiveChat')) // 申诉中开在线客服，冻结单进工单
  if (x.kind === 'frozenCs') return go('/helpCenter')
  otpFor.value = x
  if (x.kind === 'frozenOk') return otpDone() // 账户还连着，直接提交（12-25）
  sheet.value = x.kind === 'frozenApp' ? 'app' : 'otp'
}
const otpDesc = computed(() => otpFor.value?.kind === 'frozen'
  ? t('验证码已发送到这个收款账户绑定的手机 {n}****{n}，验证通过后解冻。', ...ORDER.phone)
  : otpText(d.acc.upi, ORDER.phone.join('****'), unsentRe.value ? 'unsent' : 'sent'))
// 重连成功：子单回到「进行中 · 确认中」；OTP 解冻提交后显示「复核中」（T17，12-12 PRD 核对修正）
const otpDone = () => {
  if (!otpFor.value) return resold()
  const x = otpFor.value; sheet.value = ''
  d.todo.splice(d.todo.indexOf(x), 1)
  d.doing.unshift({ id: x.id, amount: x.amount, no: x.no.slice(-6), time: x.time, status: x.kind.startsWith('frozen') ? '复核中' : '确认中' })
  if (x.kind === 'timeout') d.acc.ok = true // 重连的就是这笔卖单的收款账户
  toast(x.kind.startsWith('frozen') ? t('已提交解冻，系统复核中') : t('连接成功'))
}

// ③y 重新卖出：连接成功 → 剩余数量重新开始匹配，卖单变「匹配中」
const openResell = () => { otpFor.value = undefined; sheet.value = d.acc.proto === 'OTP' ? 'otp' : 'app' }
const resold = () => { sheet.value = ''; d.acc.ok = true; d.status = '匹配中'; resent.value = true; left.value = 6000; toast(t('已重新卖出，正在匹配买家')) }

// ⑥ 撤单
const openCancel = () => { sheet.value = 'cancel' }
const doCancel = () => {
  sheet.value = ''; if (d.status === '匹配中') cancelLeft.value--
  // 没有子单（刚挂出）：整笔撤回 → 失败（结束态本次不做），回卖出页
  if (!running.value && !d.matched) { toast(t('已撤单，{n} ARB 已退回可用余额', fmt(rest.value))); router.replace('/sell'); return }
  // 还有进行中子单 → 超时待完结（③r）
  cancelled.value = true; d.status = running.value ? '超时待完结' : d.sold ? '部分成功' : '失败'
  window.scrollTo({ top: 0 })
}

const init: Record<string, () => void> = {
  resell: () => openResell(),
  resellAppNo: () => openResell(),
  resellAppFail: () => openResell(),
  resellAppInstall: () => openResell(),
  resellOtp: () => openResell(),
  resellOtpSendFail: () => openResell(),
  resellOtpErr: () => openResell(),
  resellOtpExp: () => openResell(),
  resellOtpVerFail: () => openResell(),
  // C07（12-19 同线上）：进卖出详情，这笔卖单进行中且收款账户断连 → 自动弹重连（只弹一次，返回不重弹）
  autoRe: () => { const x = d.todo.find((k) => k.kind === 'timeout'); if (x) { otpFor.value = x; unsentRe.value = true; sheet.value = 'otp' } },
  reason: () => openCancel(),
  timeoutCancel: () => openCancel(),
  done: () => { cancelled.value = true; d.status = '超时待完结' },
}
if (!nav.back) init[s]?.()
</script>

<style scoped lang="scss">
.page { min-height: 100vh; display: flex; flex-direction: column; }
.content { padding: 8px 16px 32px; gap: 16px; flex: 1; }
.hero { background: #fff; border-radius: 20px; overflow: hidden; box-shadow: var(--shadow-card); }
.st { padding: 14px 16px; gap: 12px; }
.st-ic { width: 44px; height: 44px; border-radius: 22px; display: flex; align-items: center; justify-content: center; flex: none; }
.st-t { font-size: 20px; line-height: 28px; font-weight: 700; }
.cd { align-items: flex-end; flex: none; }
.cd-n { font-family: var(--font-num); font-size: 22px; line-height: 28px; font-weight: 700; color: var(--info); font-variant-numeric: tabular-nums; }
.s-info { background: var(--info-tint); .st-t { color: var(--info); } .st-ic { background: var(--info); } }
.s-ink { background: var(--bg-subtle); .st-ic { background: var(--bg-hero); } }
.s-pending { background: var(--pending-tint); .st-t { color: var(--pending); } .st-ic { background: var(--pending); } }
.s-success { background: var(--success-tint); .st-t { color: var(--success); } .st-ic { background: var(--success); } }
.s-neutral { background: var(--bg-subtle); .st-ic { background: var(--text-secondary); } }
.bd { padding: 16px; gap: 16px; }
.bar { height: 10px; border-radius: 5px; gap: 2px; overflow: hidden; i { height: 10px; min-width: 6px; } }
.b0 { background: var(--sell); } .b1 { background: var(--brand); } .b2 { background: #DEDBD4; }
.sg { flex: 1 1 0; min-width: 0; }
.dot { width: 8px; height: 8px; border-radius: 4px; flex: none; }
.hr { height: 1px; background: var(--border); }
.rv { gap: 8px; }
.nosub { height: 48px; line-height: 48px; padding: 0 16px; }
.ended { width: 100%; height: 68px; padding: 0 16px; gap: 12px; border-radius: 16px; background: var(--bg-subtle); }
.ed-ic { width: 40px; height: 40px; border-radius: 20px; background: #fff; display: flex; align-items: center; justify-content: center; flex: none; }
.cx { padding: 12px 16px; gap: 6px; border-radius: 12px; background: var(--bg-subtle); flex: none; }
.cpend { color: var(--pending); }
.rs { height: 46px; padding: 0 15px; gap: 10px; border-radius: 12px; background: #fff; box-shadow: inset 0 0 0 1px var(--border); flex: none; }
.rs.on { background: var(--brand-tint); box-shadow: inset 0 0 0 1.5px var(--brand); }
.rd { width: 18px; height: 18px; border-radius: 9px; background: #fff; box-shadow: inset 0 0 0 1.5px var(--text-tertiary); flex: none; }
.rd.on { box-shadow: inset 0 0 0 5px var(--brand); }
.ipt { height: 48px; padding: 0 14px; border-radius: 12px; background: var(--bg-subtle); width: 100%; }
</style>
