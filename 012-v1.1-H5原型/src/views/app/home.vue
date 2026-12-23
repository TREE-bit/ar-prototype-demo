<!-- 001 首页 · 交易台（Figma ARWallet-gold-ui / 001 首页）
     状态（?s=）：buy ① / sell ①b / grab ①d / grabPay ①q / grabNone ①q-2 没有绑定过收款方式 / grabAll ①q-3 付款账户列表滑到底 / resell / resellApp 点「重新卖出」先连 OTP / payLogin ①x / reOtp ①j / reOtp2 ①j-2 / reOtp3 ①j-3
                 autoRe ①u / reAppInstall ①k / reAppLogin ①l / reAppFail 唤醒失败 / empty ⑪-空 / notice ①p / noGrab 没有抢单资格
                 扫码：APP 进 /scan（⑱-1），H5 进 /scan/id?s=h5（⑱-13） -->
<template>
  <div class="page">
    <StatusBar />
    <NavBar :bell="unread" @scan="go(scanTo())" @bell="go('/main/message')" @refresh="toast(t('已刷新'))" />

    <div class="content col">
      <!-- 顶部提醒位（12-16 K1-002）：只显示平台公告，取 018 列表第一条（按后台排序值），一直显示到后台下架；没有公告不显示 -->
      <AlertBar tone="notice" :text="t('关于周末 UPI 通道维护的通知')" :action="t('查看')" @action="go('/main/announcement')" />

      <!-- 墨黑交易主卡 -->
      <div class="hero col">
        <!-- 12-16 升级（Figma v11/TradeDesk 1026:1211）：页签用图标 + 文字 + 短指示条，和下面的实心按钮区分开；买入、卖出两种状态一样高，切换不跳 -->
        <div class="asset col">
          <div class="row" style="gap:8px">
            <span class="t12 ch2 nowrap">{{ t('我的总资产 (ARB)') }}</span>
            <span class="n12 ch2 grow ellipsis">1 USDT = {{ asset.rate }} ARB</span>
            <button class="row link t12m cgold" @click="go('/usdt/recharge')">{{ t('USDT 充值') }}<VIcon name="chevron-right" :size="14" /></button>
          </div>
          <div class="n30 cw" style="line-height:36px">{{ asset.total }}</div>
        </div>

        <div class="tabs row">
          <button class="tb row" :class="{ on: mode === 'buy' }" @click="mode = 'buy'"><VIcon name="buy" :size="20" />{{ t('买入') }}</button>
          <button class="tb sell row" :class="{ on: mode === 'sell' }" @click="mode = 'sell'"><VIcon name="sell" :size="20" />{{ t('卖出') }}</button>
        </div>

        <!-- 买入态。12-16（K1-007）：没有抢单资格的会员（后台按会员类型 / 等级 / 栏目控制）不显示「开始智能抢单」，只留「去买入」 -->
        <div v-if="mode === 'buy'" class="row ops">
          <VButton v-if="!noGrab" class="grow" glow @click="guide('buy') || startGrab()">{{ t('开始智能抢单') }}</VButton>
          <VButton :variant="noGrab ? 'primary' : 'onhero'" :class="{ grow: noGrab, gb: !noGrab }" @click="guide('buy') || go('/home/buy' + (noGrab ? '?s=noGrab' : ''))">{{ t('去买入') }}</VButton>
        </div>

        <!-- 卖出态。12-11（G #1）：首页不直接卖出，「去卖出」跳 003 卖出页（数量、收款账户都在 003） -->
        <div v-else class="row ops">
          <div class="col grow" style="gap:2px;min-width:0"><span class="t12 ch2 ellipsis">{{ t('可卖余额 (ARB)') }}</span><span class="n22 cw ellipsis">{{ fmt(asset.available, 2) }}</span></div>
          <VButton variant="sell" class="gs" @click="guide('sell') || go('/sell')">{{ t('去卖出') }}</VButton>
        </div>
      </div>

      <!-- 待你处理 -->
      <SectionHeader :more="t('全部订单')" @more="go('/order')">{{ t('待你处理') }} ({{ empty ? 0 : buyList.length + sellList.length }})</SectionHeader>
      <div v-if="empty"><StateView :title="t('没有待处理的订单')" :desc="t('买入或卖出后，需要你处理的订单会显示在这里')" /></div>
      <template v-else>
        <div class="row" style="gap:6px"><span class="t12m c2">{{ t('买入订单') }}</span><span class="t12 c3">{{ buyIdle ? t('{n} 笔 · 需你处理 {n} · 无需操作 {n}', buyList.length, buyList.length - buyIdle, buyIdle) : t('{n} 笔 · 都需要你处理', buyList.length) }}</span></div>
        <div class="card">
          <template v-for="(o, i) in buyList" :key="o.id">
            <div v-if="i" class="divider" />
            <OrderRow type="buy" :amount="o.amount" :sub="t(...o.sub)" :tag="{ tone: o.tag[0], text: t(o.tag[1]) }" :expanded="o.open" :countdown="o.countdown" :direct="o.countdown !== undefined"
              :action="o.action && { variant: o.action[0], text: t(o.action[1]) }" @action="go(o.action![2])" />
          </template>
        </div>

        <!-- 12-16：整栏绿色描边 + 浅绿栏目头，里面每笔是带边框的小卡，和单笔订单区分开 -->
        <div class="card sell-box">
          <div class="sell-head row" @click="sellOpen = !sellOpen">
            <div class="sh-ic"><VIcon name="sell" :size="24" color="#fff" /></div>
            <div class="col grow" style="gap:2px">
              <div class="t16b">{{ t('卖出订单 {n} 笔', sellList.length) }}</div>
              <div class="t12 c2">{{ t('需你处理 {n} · 无需操作 {n}', needCount, sellList.length - needCount) }}</div>
            </div>
            <VTag v-if="discCount" tone="danger">{{ t('断连 {n}', discCount) }}</VTag>
            <VIcon :name="sellOpen ? 'chevron-up' : 'chevron-down'" :size="16" />
          </div>
          <div v-if="sellOpen" class="sell-list col">
            <div v-if="discCount"><AlertBar tone="danger" :text="t('{n} 笔卖单收款账户已断连，重连后才能到账', discCount)" /></div>
              <!-- 12-12（D01）：按母单。操作 3 种：重连 OTP / 重连 APP / 重新卖出（匹配超时，点了先重连，12-16 23:10）；其余没有操作。卖家不能申诉 -->
              <!-- 12-16：点卡片只展开 / 收起操作按钮，不进卖出详情（看详情走「全部订单」）；只有断连的默认展开，没有操作的不放箭头 -->
              <OrderRow v-for="o in sellList" :key="o.id" nested type="sell" :amount="o.amount" :sub="sellLine1(o, passed)" :sub2="sellLine2(o)" :appeal="o.appeal" :frozen="o.frozen" :tag="{ tone: o.tag[0], text: t(o.tag[1]) }" :expanded="o.disconnected && !o.resell"
                :action="o.resell ? { variant: 'secondary', text: t('重新卖出') } : o.disconnected ? { variant: 'primary', text: o.proto === 'OTP' ? t('重连 OTP') : t('重连 APP') } : undefined"
                @action="reconnect(o)" />
          </div>
        </div>
      </template>

      <!-- 常见问题 -->
      <SectionHeader :more="t('联系客服')" @more="go('/helpCenter')">{{ t('常见问题') }}</SectionHeader>
      <div class="row" style="gap:8px">
        <VChip v-for="c in Object.keys(faqs)" :key="c" :state="faqCat === c ? 'ink' : 'off'" @click="faqCat = c; faqOpen = 0">{{ t(c) }}</VChip>
      </div>
      <div class="faq">
        <div v-for="(f, i) in faqs[faqCat]" :key="faqCat + i" class="faq-i col" :class="{ bt: i }" @click="faqOpen = faqOpen === i ? -1 : i">
          <div class="row" style="gap:8px"><span class="t14m grow">{{ t(f.q) }}</span><VIcon :name="faqOpen === i ? 'chevron-up' : 'chevron-down'" :size="16" color="#6B727C" /></div>
          <!-- 12-16：题目和答案都跟系统语言切换（三语在文案表） -->
          <div v-if="faqOpen === i" class="t12 c2 ans">{{ t(f.a) }}</div>
        </div>
      </div>
    </div>

    <TabBar active="home" :order-badge="empty ? 0 : buyList.length + sellList.length" />

    <!-- ①d 开始智能抢单 -->
    <GrabSheet :show="sheet === 'grab'" next :blurred="s === 'grabMore'" :custom="s === 'grabCustom'" @close="sheet = ''" @confirm="payStep = 'pick'" />
    <!-- ①q 12-11（G #2）：抢单确定后每次先选付款账户（同 022 ⑯-2），再进匹配中 -->
    <!-- 12-16：点 × 回到上一步的抢单弹层 -->
    <PayAccFlow :init="payStep"  :channel="grabPref.method === 'BANK' ? 'BANK' : 'OTP-UPI'" :at-end="s === 'grabAll'" :variant="s === 'grabNone' ? 'none' : ''" @close="payStep = ''" @back="sheet = 'grab'" />
    <!-- 12-11 统一拦截弹框（I #11，配置 proto/blocks.ts） -->
    <BlockHost v-model="blk" />

    <!-- ①j 卖单重连收款账户（OTP）：点「重连 OTP」自动发短信；①u 进页自动弹时不发，点「发送验证码」才发（12-16 K1-013） -->
    <OtpConnectSheet :show="sheet === 'otp'" :desc="otpDesc" :init="otpInit.code" :init-left="otpInit.left" :unsent="otpInit.unsent" :tip="tip" @close="sheet = ''" @sent="otpInit.unsent = false" @done="otpDone" />

    <!-- 卖单重连 APP（12-17 统一用 AppConnectSheet） -->
    <AppConnectSheet :show="sheet === 'app'" :upi="appOrder?.upi || 'rahul.k@ybl'" :tip="tip" @close="sheet = ''" @done="appDone" />

    <!-- ①p 平台公告弹窗 -->
    <CenterDialog :show="sheet === 'notice'" @close="sheet = ''">
      <div class="nt-ic"><VIcon name="megaphone" :size="28" color="#A87A00" /></div>
      <div class="col" style="gap:4px;align-items:center">
        <div class="t16b center">{{ t('周末充值通道维护通知') }}</div>
        <div class="t12 c2">{{ t('本周六 {n}–{n} 平台将维护 UPI 通道，期间买入、卖出暂停，请提前安排交易。维护结束后会自动恢复，不需要操作。', '02:00', '04:00') }}</div>
      </div>
      <VButton block @click="sheet = ''">{{ t('知道了') }}</VButton>
      <button class="row t12m c2" style="gap:2px" @click="sheet = ''; go('/home/buy')">{{ t('去买入') }}<VIcon name="chevron-right" :size="14" /></button>
    </CenterDialog>
  </div>
</template>

<script setup lang="ts">
import BlockHost from '@/components/v11/BlockHost.vue'
import { BLOCKS } from '@/proto/blocks'
import { unread } from '@/mock/notice'
import { computed, onUnmounted, reactive, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import StatusBar from '@/components/v11/StatusBar.vue'
import NavBar from '@/components/v11/NavBar.vue'
import TabBar from '@/components/v11/TabBar.vue'
import VIcon from '@/components/v11/VIcon.vue'
import VButton from '@/components/v11/VButton.vue'
import VTag from '@/components/v11/VTag.vue'
import VChip from '@/components/v11/VChip.vue'
import AlertBar from '@/components/v11/AlertBar.vue'
import SectionHeader from '@/components/v11/SectionHeader.vue'
import OrderRow from '@/components/v11/OrderRow.vue'
import StateView from '@/components/v11/StateView.vue'
import AppConnectSheet from '@/components/v11/AppConnectSheet.vue'
import CenterDialog from '@/components/v11/CenterDialog.vue'
import OtpConnectSheet from '@/components/v11/OtpConnectSheet.vue'
import GrabSheet from '@/components/v11/GrabSheet.vue'
import PayAccFlow from '@/components/v11/PayAccFlow.vue'
import { fmt } from '@/proto/fmt'
import { sellLine1, sellLine2 } from '@/proto/sellLine'
import { t } from '@/proto/i18n'
import { grabPref, grabRun } from '@/proto/grab'
import { otpPhone, otpText } from '@/proto/otpText'
import { goVia, nav, scanTo, toast } from '@/proto/store'
import { asset, phone, buyOrders, sellOrders, type SellOrder } from '@/mock/home'
import { leftOf } from '@/mock/sell'
import { faqs } from '@/mock/faq'

const route = useRoute(); const router = useRouter()
const s = (route.query.s as string) || 'buy'
const blk = ref(BLOCKS[s] && !nav.back ? s : '')
const go = (p: string) => goVia(router, p)
// 12-11 二次确认 #4（K-Q11）：第一次点买入 / 卖出先进线上买入 / 卖出指引页（沿用线上换皮，原型只提示）
const firstTime = ref(s === 'firstGuide')
const guide = (k: 'buy' | 'sell') => { if (!firstTime.value) return false; firstTime.value = false; toast(k === 'buy' ? t('第一次买入：先看买入指引（线上指引页）') : t('第一次卖出：先看卖出指引（线上指引页）')); return true }

// 12-22：匹配中离开过，再点「开始智能抢单」直接回匹配页，不弹抢单弹层
const startGrab = () => { if (grabRun.t0) router.push('/grab'); else sheet.value = 'grab' }

// ---- 状态 ----
const SELL_STATES = ['sell', 'resell', 'resellApp']
const payStep = ref('')
const mode = ref<'buy' | 'sell'>(SELL_STATES.includes(s) ? 'sell' : 'buy')
const empty = s === 'empty'
const noGrab = s === 'noGrab'
const sheet = ref('')
const buyList = buyOrders
const buyIdle = buyOrders.filter((o) => !o.action).length // 只需等待、没有按钮的
// autoRe：演示同一个账户有 2 笔匹配超时（12-22 R03）
const sellList = reactive(sellOrders.map((o) => (s === 'autoRe' && ['s1', 's3'].includes(o.id) ? { ...o, upi: sellOrders[0].upi, resell: true, tag: ['neutral', '匹配超时'] as SellOrder['tag'] } : s === 'resellApp' && o.resell ? { ...o, proto: 'APP' as const, upi: 'rahul.k@ybl' } : { ...o })))
// 断连 N：匹配超时的也是断连，一起算（12-16 23:10）
const discCount = computed(() => sellList.filter((o) => o.disconnected).length)
// 需你处理 = 收款账户断连的母单（含匹配超时）
const needCount = discCount
// 卖出时长每分钟走一格
const passed = ref(0); const tick = window.setInterval(() => passed.value++, 60000)
onUnmounted(() => clearInterval(tick))
const sellOpen = ref(mode.value === 'sell')
const faqCat = ref('新手问题'); const faqOpen = ref(0)

// ---- OTP 重连（①j / ①u）----
const otpOrder = ref<SellOrder>(sellList[0])
const otpInit = reactive({ code: '', left: 60, unsent: false })
const openOtp = (o: SellOrder, init: Partial<typeof otpInit> = {}) => { otpOrder.value = o; Object.assign(otpInit, { code: '', left: 60, unsent: false }, init); autoPop.value = autoPop.value && !!init.unsent; sheet.value = 'otp' }
const otpDesc = computed(() => otpText(otpOrder.value.upi || 'rahul.k@ybl', otpPhone(otpOrder.value.upi, phone), otpInit.unsent ? 'unsent' : 'sent'))
// 连上：匹配超时的直接重新匹配（还是这笔卖单），其他只是恢复连接
// 12-22 R03：同一收款账户下匹配超时的卖单一起重新匹配
const resumeOf = (o?: SellOrder | null) => (o ? sellList.filter((x) => x.upi === o.upi && x.resell) : [])
const connected = (o: SellOrder) => {
  const n = resumeOf(o).length
  sellList.filter((x) => x.upi === o.upi && x.disconnected).forEach((x) => { x.disconnected = false; if (x.resell) { x.resell = false; x.tag = ['info', '匹配中'] } })
  toast(n > 1 ? t('{n} 笔卖单已重新卖出，正在匹配买家', n) : n ? t('已重新卖出，正在匹配买家') : t('连接成功'))
}
// 弹窗里写清会继续卖出几笔、多少：自动弹的有 1 笔就写，自己点的超过 1 笔才写
const autoPop = ref(false)
const tip = computed(() => { const r = resumeOf(sheet.value === 'app' ? appOrder.value : otpOrder.value); return r.length > (autoPop.value ? 0 : 1) ? t('连上后，{n} 笔匹配超时的卖单会继续卖出，共 {n} ARB', r.length, fmt(leftOf(r))) : '' })
const otpDone = () => {
  sheet.value = ''; connected(otpOrder.value)
}

// ---- 重连 APP ----
const appOrder = ref<SellOrder | null>(null)
const appDone = () => { sheet.value = ''; const o = sellList.find((x) => x.id === appOrder.value?.id); if (o) connected(o) }

// 重连 / 重新卖出共用：12-16 23:10 定，匹配超时都是因为收款账户断连，点「重新卖出」先按协议重连（OTP 填验证码 / APP 去银行 APP 登录），连上直接重新匹配
const reconnect = (o: SellOrder) => {
  if (o.proto === 'OTP') openOtp(o)
  else { appOrder.value = o; sheet.value = 'app' }
}

// ---- 进入指定状态 ----
const init: Record<string, () => void> = {
  grab: () => (sheet.value = 'grab'),
  grabPay: () => (payStep.value = 'pick'),
  grabNone: () => (payStep.value = 'pick'),
  grabAll: () => (payStep.value = 'pick'),
  grabMore: () => (sheet.value = 'grab'),
  grabCustom: () => (sheet.value = 'grab'),
  resell: () => reconnect(sellList[2]),
  resellApp: () => reconnect(sellList[2]),
  payLogin: () => (payStep.value = 'login'),
  payNoInstall: () => (payStep.value = 'login'),
  payLoginNo: () => (payStep.value = 'login'),
  payLoginFail: () => (payStep.value = 'login'),
  // 点了「已登录，开始匹配」，检测到真登录了 → 提示后进抢单中
  payLoginOk: () => { payStep.value = 'login'; setTimeout(() => { if (payStep.value !== 'login') return; payStep.value = ''; toast(t('连接成功')); Object.assign(grabRun, { t0: 0, ch: grabPref.method === 'BANK' ? 'BANK' : 'OTP-UPI', acc: 'a1', w: '' }); router.push('/grab') }, 1200) },
  reOtp: () => openOtp(sellList[0], { code: '4829', left: 42 }),
  reOtp2: () => openOtp(sellList[0], { code: '4829', left: 0 }),
  reOtp3: () => { openOtp(sellList[0], { code: '4829', left: 59 }); toast(t('验证码已重新发送')) },
  reAppInstall: () => { appOrder.value = sellList[4]; sheet.value = 'app' },
  reAppLogin: () => { appOrder.value = sellList[4]; sheet.value = 'app' },
  reAppFail: () => { appOrder.value = sellList[4]; sheet.value = 'app' },
  notice: () => (sheet.value = 'notice'),
  // ①u 首页自动弹重连（12-22 加回，同线上）：排在公告、未完成订单后面；只弹第一笔，返回不重弹，不自动发短信
  autoRe: () => { autoPop.value = true; openOtp(sellList[0], { unsent: true }) },
  firstGuide: () => {},
}
if (!nav.back) init[s]?.()
</script>

<style scoped lang="scss">
.page { min-height: 100vh; display: flex; flex-direction: column; }
.content { padding: 8px 16px; gap: 16px; flex: 1; }
.link { gap: 2px; flex: none; }
.hero { background: var(--bg-hero); border-radius: 20px; padding: 18px 20px 20px; gap: 14px; }
.asset { gap: 2px; }
.tabs { border-bottom: 1px solid var(--bg-hero-raised); }
.tb { flex: 1; height: 40px; gap: 6px; justify-content: center; position: relative; font-size: 16px; color: var(--text-on-hero-2); }
.tb.on { color: #fff; font-weight: 700; }
.tb.on :deep(svg) { color: var(--brand); }
.tb.sell.on :deep(svg) { color: var(--sell); }
.tb.on::after { content: ''; position: absolute; left: 50%; bottom: -1px; width: 48px; height: 3px; margin-left: -24px; border-radius: 2px; background: var(--brand); }
.tb.sell.on::after { background: var(--sell); }
.ops { height: 48px; gap: 8px; }
.gb { width: 96px; padding: 0 8px; flex: none; }
.gs { width: 152px; flex: none; }
.divider { height: 1px; background: var(--border); }
.sell-head { padding: 14px 16px; gap: 12px; cursor: pointer; }
.sell-box { box-shadow: inset 0 0 0 1.5px var(--sell), var(--shadow-card); padding: 1.5px; }
.sell-head { background: var(--sell-tint); border-radius: 14.5px; }
.sell-head:not(:last-child) { border-radius: 14.5px 14.5px 0 0; }
.sell-list { padding: 12px; gap: 8px; }
.sh-ic { width: 40px; height: 40px; border-radius: 999px; background: var(--sell); display: flex; align-items: center; justify-content: center; flex: none; }
.faq { background: #fff; border-radius: 16px; overflow: hidden; }
.faq-i { padding: 14px 16px; gap: 8px; cursor: pointer; }
.faq-i.bt { border-top: 1px solid var(--border); }
.ans { white-space: pre-line; overflow-wrap: anywhere; }
.nt-ic { width: 56px; height: 56px; border-radius: 999px; background: var(--brand-tint); display: flex; align-items: center; justify-content: center; }
</style>
