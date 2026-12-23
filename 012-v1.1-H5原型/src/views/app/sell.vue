<!-- 003 卖出页（Figma 003 卖出 ③k 等）。卖出详情 / 撤单在 /sell/details、/sell/cancel。
     状态（?s=）：default ③k / over ③b / overLimit ③o / autoTrade ③k-2 / noOrders ③f / noAcc ③t / noPin ③v
     switchAcc ③c / search ③d / accAll ③c-2 / notice ③m / noticeOk ③n / split ③w（12-12 去掉 pin ③x）/ autoRe 进页自动弹重连（同 001 ①u）
     otp ③e / otpErr ③e-2 / otpExpired ③e-3 / appLogin ③e-4 等 APP 断连（proto/appConnect.ts）/ firstSms ③ad 新 APP 账户第一次卖出短信/ reOtp ③z -->
<template>
  <div class="page">
    <StatusBar />
    <NavBar type="sub" :title="t('卖出')" @back="$router.back()" @refresh="toast(t('已刷新'))" />

    <div class="content col">
      <!-- 12-12（PRD 确认）：卖出页不放冻结提醒条，冻结的卖单在行上用「冻结」标签（12-16） -->

      <!-- 卖出主卡 -->
      <div class="hero col">
        <div class="row" style="gap:8px;align-items:flex-start">
          <div class="col grow" style="gap:4px"><span class="t16b cw">{{ t('卖出数量') }}</span><span class="t12 ch2">{{ card ? t('奖励卡卖出：数量固定为卡面金额') : t('可用余额 {n} ARB', fmt(bal, 2)) }}</span></div>
          <button class="row t12m cgold" style="gap:2px" @click="toast(t('教程内容待定'))">{{ t('卖出规则') }}<VIcon name="chevron-right" :size="14" /></button>
        </div>
        <div class="amt col" :class="{ dim: blocked || card }">
          <label class="row" style="height:36px;gap:4px">
            <input v-model="amountStr" class="n30 amt-in" :class="amountErr ? 'cdanger' : 'cw'" inputmode="numeric" :readonly="card" @focus="focused = !card" @blur="onBlur" />
            <span class="grow" /><span class="t14m ch2">ARB</span>
          </label>
          <div class="line" :class="{ err: amountErr }" />
          <span class="t12" :class="amountErr ? 'cdanger' : 'ch2'">{{ amountErr || (card ? t('收款账户是激活这张卡时用的账户，不能更换') : t('{n} ARB = {n} INR · 只能卖 {n} 的整数倍', 1, 1, 100)) }}</span>
        </div>
        <!-- 比例滑杆 -->
        <div v-if="!card" class="sl" :class="{ dim: blocked }">
          <div class="track"><div class="fill" :style="{ width: pct + '%' }" /></div>
          <span v-for="p in [25, 50, 75, 100]" :key="p" class="node" :class="{ on: pct >= p }" :style="{ left: p + '%' }" @click="setPct(p)" />
          <span class="thumb" :style="{ left: pct + '%' }" />
          <input type="range" min="0" max="100" step="1" :value="pct" class="rng" @input="setPct(+($event.target as HTMLInputElement).value, true)" />
          <div class="lbls"><span v-for="p in [25, 50, 75, 100]" :key="p" class="n11" :class="{ cur: pct === p }" :style="{ left: p + '%' }">{{ p }}%</span></div>
        </div>
        <!-- 收款账户 / 空状态（一次只提示一步：先支付密码，再收款账户） -->
        <div v-if="blocked" class="acc-empty row">
          <div class="ae-ic"><VIcon :name="blocked === 'pin' ? 'g-shield' : 'g-wallet'" :size="20" color="#FFFFFF" /></div>
          <div class="col grow" style="gap:2px">
            <div class="t14m cw">{{ blocked === 'pin' ? t('先设置支付密码') : t('还没有收款账户') }}</div>
            <div class="t12 ch2">{{ blocked === 'pin' ? t('设置支付密码后，就能添加收款账户') : t('添加后才能卖出，卖出的钱会收款到这个账户') }}</div>
          </div>
          <VButton size="S" @click="go(blocked === 'pin' ? '/main/paymentPwd' : '/main/collection')">{{ blocked === 'pin' ? t('去设置') : t('去添加') }}</VButton>
        </div>
        <!-- 12-17：点整张收款账户卡都能换；奖励卡卖出时锁定，点了不动 -->
        <div v-else class="acc row" :class="{ tap: !card }" role="button" @click="card || openAcc()">
          <BankIcon :name="cur.bank" :size="28" />
          <div class="col grow" style="gap:4px;min-width:0"><UpiText class="t14m" :v="cur.upi" /><VProtocol :type="cur.proto" /></div>
          <VTag :tone="cur.ok ? 'success' : 'danger'">{{ cur.ok ? t('已连接') : t('已断连') }}</VTag>
          <VIcon v-if="card" name="lock" :size="18" color="#6B727C" />
          <button v-else class="sw row t12m">{{ t('切换') }}<VIcon name="chevron-right" :size="14" /></button>
        </div>
      </div>

      <!-- 奖励卡 -->
      <div class="card row rc">
        <span class="rc-ic"><VIcon name="g-gift" :size="20" /></span>
        <!-- 12-16（K1-060 / K1-339）：多张时显示最快到期的一张；「共 N 张」本期点了提示「敬请期待」 -->
        <div class="col grow" style="gap:2px;min-width:0"><span class="row" style="gap:8px"><span class="t14m nowrap">{{ t('奖励卡 · {n} ARB', CARD) }}</span><button class="t12m cbt nowrap" @click="toast(t('敬请期待'), false)">{{ t('共 {n} 张 ›', 3) }}</button></span><span class="t12 c2">{{ blocked ? t('添加收款账户后激活，可直接卖出') : card ? t('正在用这张卡卖出') : t('今天 {n} 过期', '23:59') }}</span></div>
        <!-- 12-12 O21：没有收款账户 / 没设支付密码时奖励卡未激活，显示「去激活」（同 Figma ③t / ③v） -->
        <VButton v-if="blocked" variant="secondary" size="S" @click="go(blocked === 'pin' ? '/main/paymentPwd' : '/main/collection')">{{ t('去激活') }}</VButton>
        <VButton v-else-if="card" variant="secondary" size="S" @click="quitCard">{{ t('不用了') }}</VButton>
        <VButton v-else variant="secondary" size="S" @click="useReward">{{ t('直接卖出') }}</VButton>
      </div>

      <!-- 进行中卖单 -->
      <SectionHeader :more="t('全部')" @more="go('/order?s=sell')">{{ t('进行中卖单 {n}', orders.length) }}</SectionHeader>
      <div v-if="!orders.length" class="card empty col"><span class="t14 c2">{{ t('没有进行中的卖单') }}</span><span class="t12 c3">{{ t('确认卖出后，卖单会出现在这里') }}</span></div>
      <div v-else class="col" style="gap:12px">
        <!-- 卖单行同 005 我卖出的（12-12：APP 断连给「重连 APP」） -->
        <div v-for="o in orders" :key="o.id" class="card"><SellRow :o="o" @open="go(`/sell/details?s=${o.detail}`)" @act="rowAct(o)" /></div>
      </div>
      <div class="row t12 c3" style="justify-content:center;gap:4px">{{ t('卖出遇到问题？') }}<button class="row t12m cbt" style="gap:2px" @click="toast(t('已打开 LiveChat'))">{{ t('联系客服') }}<VIcon name="chevron-right" :size="14" /></button></div>
    </div>

    <!-- 底部固定栏 -->
    <div class="bottom col">
      <div class="row" style="gap:12px">
        <div class="col grow" style="gap:2px"><span class="t11m c2">{{ t('预计到账') }}</span><span class="n22" :class="{ c3: !canSell }">{{ canSell ? `₹ ${fmt(amount)}` : '—' }}</span></div>
        <VButton :variant="canSell ? 'sell' : 'disabled'" style="width:180px" @click="confirm">{{ t('确认卖出') }}</VButton>
      </div>
      <span class="t12 center" :class="bottomErr ? 'cdanger' : 'c3'">{{ bottomErr || t('单笔最多卖 {n} ARB · 确认后进入卖出详情', fmt(MAX_ONE)) }}</span>
    </div>

    <!-- ③c 选择收款账户 -->
    <BottomSheet :show="sheet === 'acc'" handle :closable="false" pad="10px 20px 34px" @close="sheet = ''">
      <div class="row" style="gap:8px">
        <div class="col grow" style="gap:2px"><span class="t16b">{{ t('选择收款账户') }}</span><span class="t12 c2">{{ t('共绑定 {n} 个收款账户', accTotal) }}</span></div>
        <button style="align-self:flex-start" @click="sheet = ''"><VIcon name="close" :size="20" color="#9EA4AC" /></button>
      </div>
      <label class="search row" :class="{ on: q }">
        <VIcon name="search" :size="18" color="#9EA4AC" />
        <input v-model="q" class="t14 grow" :placeholder="t('搜索 UPI ID')" />
        <button v-if="q" @click.prevent="q = ''"><VIcon name="close" :size="16" color="#9EA4AC" /></button>
      </label>
      <div class="row" style="gap:8px">
        <VChip v-for="p in ['全部', 'APP', 'OTP']" :key="p" :state="pf === p ? 'sel' : 'off'" @click="pf = p">{{ p === '全部' ? t('全部') : p }}</VChip>
        <span class="grow" />
        <span class="t12 c3">{{ q || pf !== '全部' ? t('找到 {n} 个', accList.length) : t('显示 {n} / {n}', accList.length, accTotal) }}</span>
      </div>
      <div ref="listEl" class="acc-list col">
        <!-- 12-16（K1-174）：不能选的用「不可选」样式（Figma AccountOption Disabled，同 002），红标签写原因，点了 Toast 说明；已断连的可以选，不变浅 -->
        <button v-for="a in accList" :key="a.id" class="ao row" :class="{ on: pick === a.id, dis: off[a.id] }" @click="off[a.id] ? toast(t(off[a.id]), false) : (pick = a.id)">
          <BankIcon :name="a.bank" :size="32" />
          <span class="col grow" style="gap:4px;text-align:left;min-width:0">
            <UpiText class="t14m" :v="a.upi" />
            <span class="row" style="gap:6px"><VProtocol :type="a.proto" /><VTag :tone="a.ok ? 'success' : 'danger'">{{ a.ok ? t('已连接') : t('已断连') }}</VTag></span>
          </span>
          <span class="radio" :class="{ on: pick === a.id }" />
        </button>
        <button v-if="!q && pf === '全部'" class="ao row" style="min-height:64px;height:64px" @click="allAcc">
          <span class="all-ic"><VIcon name="g-wallet" :size="18" /></span>
          <span class="col grow" style="gap:2px;text-align:left"><span class="t14m">{{ t('查看全部收款账户') }}</span><span class="t12 c3">{{ t('共 {n} 个 · 这里只显示最近 {n} 个', accTotal, 10) }}</span></span>
          <VIcon name="chevron-right" :size="20" color="#6B727C" />
        </button>
      </div>
      <VButton block @click="accId = pick; sheet = ''">{{ t('确定') }}</VButton>
    </BottomSheet>

    <!-- ③m / ③n 卖出须知（每天第一次） -->
    <BottomSheet :show="sheet === 'notice'" :closable="false" :mask-close="false" pad="0px 0px 18px" :gap="0" @close="sheet = ''">
      <div class="nt-head"><span class="t16b">{{ t('卖出须知') }}</span><img :src="arcoin" class="coin" alt="" /><span class="nt-handle" /></div>
      <div class="col" style="padding:8px 20px 4px">
        <div v-for="(n, i) in notices" :key="i" class="nt-i row">
          <span class="nt-node col"><span class="nt-dot" /><span v-if="i < notices.length - 1" class="nt-line" /></span>
          <span class="t14" :style="{ paddingBottom: i < notices.length - 1 ? '14px' : '0' }">{{ t(n) }}</span>
        </div>
      </div>
      <div class="col" style="gap:14px;padding:18px 20px 20px">
        <label class="row t14" :class="{ c2: !agreed }" style="gap:8px;cursor:pointer"><span class="ck" :class="{ on: agreed }" @click="agreed = !agreed"><VIcon v-if="agreed" name="check" :size="12" color="#1F262F" /></span><span @click="agreed = !agreed">{{ t('我已完全明白以上重要信息') }}</span></label>
        <VButton :variant="agreed ? 'primary' : 'disabled'" block @click="agreed && (noticeDone = true, sheet = 'split')">{{ t('我已知悉') }}</VButton>
      </div>
    </BottomSheet>

    <!-- ③w 选择拆单方式 -->
    <BottomSheet :show="sheet === 'split'" handle :closable="false" pad="12px 16px 28px" :gap="12" @close="sheet = ''">
      <div class="row" style="gap:0;align-items:flex-start">
        <div class="col grow" style="gap:2px"><span class="t16b">{{ t('选择拆单方式') }}</span><span class="t12 c3">{{ t('卖出 {n} ARB · 收款到 {upi}', fmt(amount), cur.upi) }}</span></div>
        <button @click="sheet = ''"><VIcon name="close" :size="20" color="#9EA4AC" /></button>
      </div>
      <button v-for="o in splits" :key="o.k" class="sp col" :class="{ on: split === o.k }" @click="split = o.k">
        <span class="row" style="gap:8px"><span class="rd" :class="{ on: split === o.k }" /><span class="t14m">{{ t(o.name) }}</span><VTag v-if="o.k === defSplit" tone="gold">{{ t('推荐') }}</VTag></span>
        <span class="row" style="gap:8px">
          <span class="kv col"><span class="t12 c3">{{ t('到账笔数') }}</span><span class="t14m">{{ t('{n}–{n} 笔', ...o.n.replace(' 笔', '').split('–')) }}</span></span>
          <span class="kv col"><span class="t12 c3">{{ t('卖出时间') }}</span><span class="t14m">{{ t('{n}–{n} 分钟', ...o.time.replace(' 分钟', '').split('–')) }}</span></span>
          <span class="kv col"><span class="t12 c3">{{ t('预计收益') }}</span><span class="t14m crw">{{ o.gain }}</span></span>
        </span>
      </button>
      <span class="t12 c3">{{ t('所有预计数据以实际为准') }}</span>
      <VButton block @click="proceed">{{ t('下一步') }}</VButton>
    </BottomSheet>

    <!-- 12-12：卖出不输支付密码（跟线上，后端 /sell 没有支付密码字段），原 ③x 已归档 -->
    <!-- ③e 连接收款账户（OTP）/ ③z 卖单重连 OTP -->
    <OtpConnectSheet :show="sheet === 'otp' || sheet === 'reOtp'" :desc="otpDesc" :init="otpInit.code" :init-err="otpInit.err" :init-left="otpInit.left" :pass="otpPassBank" :init-pass="otpInit.pass" :unsent="otpInit.unsent" :tip="sheet === 'reOtp' ? tip : ''" @sent="otpInit.unsent = false" @close="sheet = ''" @done="otpDone" />
    <!-- 12-11 统一拦截弹框（I #11，配置 proto/blocks.ts） -->
    <BlockHost v-model="blk" @action="blkAct" />
    <!-- APP 断连（12-17 统一）：③e-4 起 = 点「确认卖出」时所选账户断连，可以换账户；卖单行「重连 APP」「重新卖出」不能换 -->
    <AppConnectSheet :show="sheet === 'app'" swap :upi="cur.upi" :bank="bankNm" @close="sheet = ''" @swap="openAcc()" @done="cur.ok = true; sheet = ''; finish()" />
    <!-- ③ad 新 APP 账户第一次卖出：发到会员注册手机号（不是银行的），10014；每个 UPI 只验一次（12-17 19:02 恢复） -->
    <OtpConnectSheet :show="sheet === 'first'" :title="t('确认是你本人')" :desc="t('这个收款账户第一次卖出，为了你的资金安全，请输入注册手机 {n}****{n} 收到的验证码，填满 {n} 位自动确认', 98, 3210, 6)" :init-left="60" @close="sheet = ''" @done="firstSell = false; finish()" />
    <AppConnectSheet :show="sheet === 'reApp'" :upi="actRow?.upi" :tip="tip" @close="sheet = ''" @done="rowDone" />
  </div>
</template>

<script setup lang="ts">
import BlockHost from '@/components/v11/BlockHost.vue'
import UpiText from '@/components/v11/UpiText.vue'
import { BLOCKS } from '@/proto/blocks'
import { computed, reactive, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import StatusBar from '@/components/v11/StatusBar.vue'
import NavBar from '@/components/v11/NavBar.vue'
import VIcon from '@/components/v11/VIcon.vue'
import VButton from '@/components/v11/VButton.vue'
import SellRow from '@/components/v11/SellRow.vue'
import VTag from '@/components/v11/VTag.vue'
import VChip from '@/components/v11/VChip.vue'
import VProtocol from '@/components/v11/VProtocol.vue'
import BankIcon from '@/components/v11/BankIcon.vue'
import AlertBar from '@/components/v11/AlertBar.vue'
import SectionHeader from '@/components/v11/SectionHeader.vue'
import BottomSheet from '@/components/v11/BottomSheet.vue'
import OtpConnectSheet from '@/components/v11/OtpConnectSheet.vue'
import AppConnectSheet from '@/components/v11/AppConnectSheet.vue'
import { bankOf } from '@/mock/collection'
import { sellPick } from '@/proto/sellPick'
import arcoin from '@/assets/svg/arcoin.svg'
import { t } from '@/proto/i18n'
import { otpPhone, otpText } from '@/proto/otpText'
import { fmt } from '@/proto/fmt'
import { nav, toast } from '@/proto/store'
import { available, MAX_ONE, accs as allAccs, accTotal, sellRows, autoReRows, reconnectAll, resumable, leftOf, isResell, notices, splits, type SellMom } from '@/mock/sell'

const route = useRoute(); const router = useRouter()
const s = (route.query.s as string) || 'default'
const blk = ref(BLOCKS[s] && !nav.back ? s : '')
const go = (p: string) => router.push(p)

const bal = s === 'overLimit' ? 86224.26 : available
const back = sellPick.draft; const picked = sellPick.acc; sellPick.draft = sellPick.acc = null // 从收款账户列表回来
const accs = reactive(s === 'noAcc' ? [] : allAccs.filter((a) => a.id !== 'a11' || s === 'otpPass').map((a) => ({ ...a, ok: /^appLogin/.test(s) && a.id === 'a1' ? false : a.ok })))
const blocked = s === 'noPin' ? 'pin' : !accs.length ? 'acc' : ''
const orders = ['noOrders', 'noAcc', 'noPin'].includes(s) ? [] : reactive(s === 'autoRe' ? autoReRows() : sellRows(s === 'resellApp'))
// 卖单行操作：一次只有 1 个按钮（mock/sell.ts sellAct）；「重新卖出」和「重连」都先按协议连接收款账户（12-16 23:10）
const actRow = ref<SellMom>()
const rowAct = (o: SellMom) => { autoPop.value = false; actRow.value = o; if (o.off === 'OTP') openOtp('order'); else sheet.value = 'reApp' }
// 12-22 R03：重连后同一账户的匹配超时卖单一起恢复；自动弹的有 1 笔就写明，自己点的超过 1 笔才写
const autoPop = ref(false)
const tip = computed(() => { const r = resumable(orders, actRow.value?.upi); return r.length > (autoPop.value ? 0 : 1) ? t('连上后，{n} 笔匹配超时的卖单会继续卖出，共 {n} ARB', r.length, fmt(leftOf(r))) : '' })
const rowDone = () => { sheet.value = ''; toast(t(...reconnectAll(orders, actRow.value))) }
const autoTrade = s === 'autoTrade'

// 卖出数量：默认最大整百，100 的整数倍，单笔上限 50,000
// 12-12（PRD 确认）：默认值 = 可用余额向下取整百和单笔上限中小的那个
const amount = ref(s === 'over' ? 40000 : s === 'overLimit' ? 60000 : Math.min(Math.floor(bal / 100) * 100, MAX_ONE))
// 奖励卡卖出：数量锁定为卡面金额，收款账户锁定为激活这张卡时绑定的账户（12-22 P1-R33）
const CARD = 500
const card = ref(false)
const focused = ref(false)
const amountStr = ref(fmt(amount.value))
watch(amountStr, (v) => { const n = Number(String(v).replace(/[^\d]/g, '')); amount.value = n; if (focused.value) amountStr.value = String(n || '') })
const onBlur = () => { focused.value = false; amountStr.value = fmt(amount.value) }
const maxSell = Math.min(Math.floor(bal / 100) * 100, MAX_ONE)
const pct = computed(() => Math.min(100, Math.round((amount.value / maxSell) * 100)))
const setPct = (p: number, free = false) => { const v = Math.floor((maxSell * p) / 100 / 100) * 100; amount.value = free ? v : v; amountStr.value = fmt(v) }
const amountErr = computed(() => {
  if (card.value) return '' // 奖励卡不查最小数量、上限、整百
  if (amount.value > bal) return t('超过可用余额，最多可卖 {n}', fmt(maxSell))
  if (amount.value > MAX_ONE) return t('单笔最多卖 {n} ARB', fmt(MAX_ONE))
  if (amount.value < 100) return t('最少卖 {n} ARB', 100)
  if (amount.value % 100) return t('卖出数量调整为 {n} 的整数倍', 100)
  return ''
})
const bottomErr = computed(() => {
  if (card.value) return ''
  if (blocked) return blocked === 'pin' ? t('先设置支付密码才能卖出') : t('先添加收款账户才能卖出')
  if (amount.value > bal) return t('卖出数量超过可用余额，改小后才能卖出')
  if (amount.value > MAX_ONE) return t('单笔最多卖 {n} ARB', fmt(MAX_ONE))
  return ''
})
const canSell = computed(() => !blocked && !amountErr.value)

// 收款账户
const accId = ref('a1')
const cur = computed(() => accs.find((a) => a.id === accId.value) || accs[0] || { id: '', upi: '', bank: 'phonepe', proto: 'APP' as const, ok: true, phone: '' })
const sheet = ref('')
const BAN = '这个账户已被禁用，解除禁用后才能收款'
// 不能选的账户置灰，标签照旧只写「已连接 / 已断连」，点了 Toast 说原因（12-16 18:17）
const off: Record<string, string> = { a4: '这个账户开着自动交易，关闭后才能手动卖出', a5: BAN, ...(s === 'accIphone' ? { a1: 'iPhone 不支持用 APP 账户收款', a4: 'iPhone 不支持用 APP 账户收款', a8: 'iPhone 不支持用 APP 账户收款' } : {}) }
const pick = ref('a1'); const q = ref(''); const pf = ref('全部')
const accList = computed(() => accs.filter((a) => (pf.value === '全部' || a.proto === pf.value) && (!q.value || a.upi.includes(q.value))).slice(0, 10))
const listEl = ref<HTMLElement>()
const openAcc = (pre?: () => void) => { pick.value = accId.value; q.value = ''; pf.value = '全部'; sheet.value = 'acc'; pre?.() }

// 查看全部收款账户 → 列表里点一个 → 回到这里并选中（12-17）
const allAcc = () => { sellPick.draft = { amount: amount.value, card: card.value, noticeDone: noticeDone.value, accId: accId.value }; router.push({ path: '/main/collection', query: { pick: cur.value.upi, proto: cur.value.proto, ...(s === 'accIphone' ? { s: 'appIphone' } : {}) } }) }

// 确认卖出 → 卖出须知（每天第一次）→ 拆单方式 → （账户断连时先连接）→ 卖出详情（12-12：不输支付密码，跟线上）
const noticeDone = ref(!['notice', 'noticeOk'].includes(s) && s !== 'default')
const agreed = ref(s === 'noticeOk')
// 12-12（PRD 确认）：拆单默认值按会员类型，「推荐」标签跟默认值走；蚂蚁会员（VIP）默认收益最大化（?s=splitVip 演示）
const defSplit = s === 'splitVip' ? 'max' : 'fast'
const split = ref(defSplit)
const confirm = () => {
  if (!canSell.value) return
  if (autoTrade) { toast(t('关闭自动交易后才能手动卖出'), false); return }
  // 12-11 二次确认 #7（K-Q14）：进行中卖单到上限，点击只弹 Toast
  if (s === 'orderMax') { toast(t('进行中的卖单已达上限，请等完成后再卖出'), false); return }
  sheet.value = noticeDone.value ? 'split' : 'notice'
}
// 奖励卡「直接卖出」= 数量填奖励卡金额，再走确认卖出流程
const useReward = () => { card.value = true; accId.value = 'a1'; amount.value = CARD; amountStr.value = fmt(CARD); if (s !== 'cardLock') confirm() }
const quitCard = () => { card.value = false; amount.value = maxSell; amountStr.value = fmt(maxSell) }
// 拆单方式「下一步」：所选账户断连先连接，连上直接卖出（12-12 去掉支付密码）
const proceed = () => {
  const a = cur.value
  if (!a.ok) { if (a.proto === 'OTP') openOtp('sell'); else sheet.value = 'app'; return }
  finish()
}
// 新加（或换绑后 UPI 变了）的 APP 账户第一次卖出，连上以后还要过一次短信
const firstSell = ref(s.startsWith('firstSms') || route.query.new === '1')
const openFirst = () => (sheet.value = 'first')
const finish = () => { if (firstSell.value && cur.value.proto === 'APP') return openFirst(); sheet.value = ''; toast(t('卖出已提交')); go('/sell/details?s=new') }

// OTP 连接
const otpKind = ref<'sell' | 'order'>('sell')
const otpInit = reactive({ code: '', err: '', left: 60, pass: '', unsent: false })
// 12-12（PRD 确认）：MoneyView / Slice 账户连接时多填 4 位 PIN（③e-6）
const otpPassBank = computed(() => (['moneyview', 'slice'].includes(cur.value.bank) ? cur.value.bank : '') as '' | 'moneyview' | 'slice')
const openOtp = (kind: 'sell' | 'order', init: Partial<typeof otpInit> = {}) => { otpKind.value = kind; Object.assign(otpInit, { code: '', err: '', left: 60, pass: '', unsent: false }, init); sheet.value = kind === 'sell' ? 'otp' : 'reOtp' }
// 12-16：③e 确认卖出时连接、③z 卖单重连共用一句说明（proto/otpText.ts）
const otpDesc = computed(() => otpKind.value === 'sell'
  ? otpText(cur.value.upi, cur.value.phone || '98****1234', otpPassBank.value ? 'pass' : 'sent')
  : otpText(actRow.value?.upi || '98****1234@paytm', otpPhone(actRow.value?.upi), otpInit.unsent ? 'unsent' : 'sent'))
const otpDone = () => { if (otpKind.value === 'sell') { cur.value.ok = true; finish() } else rowDone() }

const bankNm = computed(() => bankOf(cur.value.bank).name)

// 拦截弹框动作：风险提示「继续卖出」→ 继续确认流程；「换一个收款账户」→ 选账户
const blkAct = (a: string) => { if (a === 'acc') openAcc(); else if (a === 'riskGo') sheet.value = noticeDone.value ? 'split' : 'notice' }
// 进入指定状态
const init: Record<string, () => void> = {
  switchAcc: () => openAcc(),
  search: () => openAcc(() => { q.value = '98'; pf.value = 'OTP' }),
  accAll: () => openAcc(() => setTimeout(() => listEl.value?.scrollTo({ top: 9999 }), 350)),
  notice: () => (sheet.value = 'notice'),
  noticeOk: () => (sheet.value = 'notice'),
  split: () => (sheet.value = 'split'),
  otp: () => { accId.value = 'a3'; openOtp('sell', { code: '4829', left: 48 }) },
  otpPass: () => { accId.value = 'a11'; openOtp('sell', { code: '482916', pass: '4829', left: 48 }) },
  splitVip: () => (sheet.value = 'split'),
  reApp: () => rowAct(orders.find((o) => o.off === 'APP' && !isResell(o))!),
  otpErr: () => { accId.value = 'a3'; openOtp('sell', { code: '482916', err: t('验证码错误，请重新输入'), left: 48 }) },
  otpExpired: () => { accId.value = 'a3'; openOtp('sell', { code: '482916', err: t('验证码已过期，请重新发送'), left: 0 }) },
  appLogin: () => (sheet.value = 'app'),
  appLoginNo: () => (sheet.value = 'app'),
  appLoginFail: () => (sheet.value = 'app'),
  firstSms: () => openFirst(),
  firstSmsErr: () => openFirst(),
  firstSmsExp: () => openFirst(),
  firstSmsSendFail: () => openFirst(),
  appLoginInstall: () => (sheet.value = 'app'),
  // 进卖出页发现进行中的卖单断连，自动弹第一笔，不自动发短信（12-17 13:35 恢复）
  autoRe: () => { autoPop.value = true; actRow.value = orders.find((o) => o.off); openOtp('order', { unsent: true }) },
  reOtp: () => openOtp('order', { code: '4829', left: 48 }),
  resell: () => rowAct(orders.find((o) => isResell(o))!),
  resellApp: () => rowAct(orders.find((o) => isResell(o))!),
  autoTrade: () => toast(t('关闭自动交易后才能手动卖出'), false),
  orderMax: () => toast(t('进行中的卖单已达上限，请等完成后再卖出'), false),
  reOtp2: () => openOtp('order', { code: '4829', left: 0 }),
  reOtp3: () => { openOtp('order', { code: '4829', left: 59 }); toast(t('验证码已重新发送')) },
  reOtpSendFail: () => rowAct(orders.find((o) => o.off === 'OTP' && !isResell(o))!),
  reOtpErr: () => rowAct(orders.find((o) => o.off === 'OTP' && !isResell(o))!),
  reOtpExp: () => rowAct(orders.find((o) => o.off === 'OTP' && !isResell(o))!),
  reOtpVerFail: () => rowAct(orders.find((o) => o.off === 'OTP' && !isResell(o))!),
  reAppNo: () => init.reApp(),
  reAppInstall: () => init.reApp(),
  reAppFail: () => init.reApp(),
  reAppIphone: () => init.reApp(),
}
if (back) {
  // 从「查看全部收款账户」回来：数量、奖励卡、须知照旧，选中刚点的账户；没点账户就返回的，还是原来那个
  amount.value = back.amount; amountStr.value = fmt(back.amount); card.value = back.card; noticeDone.value = back.noticeDone; accId.value = back.accId
  if (picked) {
    const same = accs.find((a) => a.upi === picked.upi && a.proto === picked.proto)
    if (same) same.ok = picked.ok; else accs.unshift(picked)
    accId.value = same ? same.id : picked.id
  }
} else {
  if (!nav.back) init[s]?.()
  if (s === 'cardLock') useReward()
  if (s === 'accIphone' && !nav.back) { accId.value = 'a2'; openAcc() }
}
</script>

<style scoped lang="scss">
.page { min-height: 100vh; display: flex; flex-direction: column; }
.content { padding: 8px 16px 32px; gap: 16px; flex: 1; }
.hero { background: var(--bg-hero); border-radius: 20px; padding: 20px; gap: 16px; }
.amt-in { min-width: 0; max-width: 220px; caret-color: var(--brand); }
.line { height: 1px; background: var(--brand); margin: 8px 0; }
.line.err { background: var(--danger); }
.sl { position: relative; height: 46px; }
.track { position: absolute; left: 0; right: 0; top: 8px; height: 4px; border-radius: 2px; background: var(--bg-hero-raised); }
.fill { height: 4px; border-radius: 2px; background: var(--brand); }
.node { position: absolute; top: 6px; width: 8px; height: 8px; margin-left: -8px; border-radius: 4px; background: var(--bg-hero-raised); box-shadow: 0 0 0 2px var(--bg-hero); cursor: pointer; z-index: 1; }
.node.on { background: var(--brand); }
.thumb { position: absolute; top: 0; width: 20px; height: 20px; margin-left: -20px; border-radius: 10px; background: #fff; box-shadow: inset 0 0 0 3px var(--brand); z-index: 2; pointer-events: none; }
.rng { position: absolute; left: 0; right: 0; top: 0; width: 100%; height: 20px; opacity: 0; cursor: pointer; z-index: 3; }
.lbls { position: absolute; left: 0; right: 0; top: 26px; height: 14px; }
.lbls span { position: absolute; transform: translateX(-80%); font-family: var(--font-num); font-size: 11px; line-height: 14px; font-weight: 500; color: var(--text-on-hero-2); }
.lbls span:last-child { transform: translateX(-100%); }
.lbls span.cur { color: var(--brand); }
.acc { height: 68px; padding: 0 15px; gap: 10px; border-radius: 12px; background: linear-gradient(90deg, var(--acc-bg-start), var(--acc-bg-end)); box-shadow: inset 0 0 0 1px var(--acc-border), 0 4px 12px rgba(201, 151, 0, .25); }
.acc.tap { cursor: pointer; }
.acc.tap:active { opacity: .9; }
.sw { height: 26px; padding: 5px 8px 5px 10px; gap: 2px; border-radius: 999px; background: var(--bg-hero); color: var(--brand); flex: none; }
/* 不可选（同 Figma AccountOption Disabled）：图标和账号变浅、单选圈灰底，标签不变浅 */
.ao.dis > :first-child { opacity: .4; }
.ao.dis .t14m { color: var(--text-tertiary); }
.ao.dis .radio { background: var(--bg-subtle); }
.nowrap { white-space: nowrap; }
.acc-empty { padding: 14px; gap: 12px; border-radius: 12px; background: rgba(255, 196, 11, .1); border: 1px dashed rgba(255, 196, 11, .7); }
.ae-ic { width: 40px; height: 40px; border-radius: 20px; background: rgba(255, 196, 11, .18); display: flex; align-items: center; justify-content: center; flex: none; }
.rc { padding: 16px; gap: 12px; }
.rc-ic { width: 40px; height: 40px; border-radius: 999px; background: var(--reward-tint); display: flex; align-items: center; justify-content: center; flex: none; }
.empty { height: 88px; align-items: center; justify-content: center; gap: 4px; }
.crw { color: var(--reward); }
.bottom { position: sticky; bottom: 0; background: #fff; border-top: 1px solid var(--border); padding: 12px 16px 24px; gap: 8px; z-index: 10; }
.search { height: 44px; padding: 0 16px; gap: 8px; border-radius: 999px; background: var(--bg-subtle); flex: none; }
.search.on { box-shadow: inset 0 0 0 1px var(--brand); }
.acc-list { gap: 8px; max-height: 382px; overflow-y: auto; flex: none; }
.ao { min-height: 70px; padding: 0 14px; gap: 12px; border-radius: 12px; background: #fff; box-shadow: inset 0 0 0 1px var(--border); flex: none; }
.ao.on { background: var(--brand-tint); box-shadow: inset 0 0 0 1.5px var(--brand); }
.radio { width: 20px; height: 20px; border-radius: 10px; box-shadow: inset 0 0 0 1.5px var(--border); flex: none; }
.radio.on { box-shadow: inset 0 0 0 6px var(--brand); }
.all-ic { width: 36px; height: 36px; border-radius: 18px; background: var(--bg-subtle); display: flex; align-items: center; justify-content: center; flex: none; }
.nt-head { position: relative; height: 64px; padding: 24px 20px 12px; border-radius: 20px 20px 0 0; background: linear-gradient(180deg, var(--brand-tint-strong), #fff); flex: none; }
.coin { position: absolute; right: 12px; top: -30px; width: 89px; height: 87px; }
.nt-handle { position: absolute; left: 50%; top: 10px; width: 36px; height: 4px; margin-left: -18px; border-radius: 2px; background: var(--border); }
.nt-i { gap: 10px; align-items: stretch; }
.nt-node { width: 10px; padding-top: 6px; gap: 4px; align-items: center; flex: none; }
.nt-dot { width: 8px; height: 8px; border-radius: 4px; background: var(--brand); box-shadow: 0 0 0 2px var(--brand-tint-strong); flex: none; }
.nt-line { width: 1px; flex: 1; background: var(--brand); }
.ck { width: 18px; height: 18px; border-radius: 4px; background: #fff; box-shadow: inset 0 0 0 1.5px var(--text-tertiary); display: flex; align-items: center; justify-content: center; flex: none; }
.ck.on { background: var(--brand); box-shadow: none; }
.sp { padding: 14px; gap: 12px; border-radius: 12px; background: #fff; box-shadow: inset 0 0 0 1px var(--border); flex: none; text-align: left; }
.sp.on { background: var(--brand-tint); box-shadow: inset 0 0 0 1.5px var(--brand); }
.rd { width: 18px; height: 18px; border-radius: 9px; background: #fff; box-shadow: inset 0 0 0 1.5px var(--text-tertiary); flex: none; }
.rd.on { box-shadow: inset 0 0 0 5px var(--brand); }
.amt.dim, .sl.dim { opacity: .4; pointer-events: none; }
.kv { flex: 1; white-space: nowrap; padding: 8px 10px; gap: 2px; border-radius: 12px; background: var(--bg-subtle); }
.sp.on .kv { background: #fff; }
</style>
