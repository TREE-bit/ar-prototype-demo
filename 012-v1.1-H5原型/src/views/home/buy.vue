<!-- 002 买入（Figma 002 买入）。状态（?s=）：order ② / filter ②b / sold ②c / banks ②d / range ②e / rangeOnly ②f / grab ②g
     upi ②h / upiInput ②i / upiLow ②j / empty ②-空 / buyPay ②k / levelLock ②l（12-11）/ rangeFail 按区间没读到笔数（12-22） -->
<template>
  <div class="page">
    <StatusBar />
    <NavBar type="sub" :title="t('买入')" @back="$router.back()" @refresh="refresh" />

    <div class="content col" :class="{ hasfab: fab }">
      <!-- 通道切换 -->
      <div class="row" style="gap:8px">
        <button v-for="c in channels" :key="c.k" class="ch col" :class="{ on: ch === c.k }" @click="pickChannel(c.k)">
          <span class="t14m">{{ c.k }}</span>
          <span class="n11" :class="{ usdt: c.k === 'USDT' }">{{ c.sub }}</span>
        </button>
      </div>

      <!-- 支持的 UPI 银行 -->
      <button v-if="!isUpi" class="strip row" @click="sheet = 'banks'">
        <span class="t12 c2 grow" style="text-align:left">{{ t('支持的 UPI 银行') }}</span>
        <span class="row" style="gap:4px"><BankIcon v-for="b in upiBanks.slice(0, 4)" :key="b[0]" :name="b[0]" :size="24" /></span>
        <span class="row t12m c2" style="gap:2px;margin-left:8px">{{ t('全部') }}<VIcon name="chevron-right" :size="14" /></span>
      </button>

      <!-- 列表标题 + 按订单 / 按区间 -->
      <div class="row" style="gap:8px;padding-top:4px">
        <span class="t16b grow">{{ mode === 'order' ? t('可买挂单') : t('选择抢单金额') }}</span>
        <div v-if="!isUpi && !rangeOnly && !noGrab" class="ms row">
          <button class="ms-i row t12m" :class="{ on: mode === 'order' }" @click="mode = 'order'"><VIcon name="orders" :size="14" />{{ t('按订单') }}</button>
          <button class="ms-i row t12m" :class="{ on: mode === 'range' }" @click="mode = 'range'"><VIcon name="filter" :size="14" />{{ t('按区间') }}</button>
        </div>
      </div>

      <!-- 按订单 -->
      <template v-if="mode === 'order'">
        <!-- 金额范围（12-16）：6 档，左右滑动 -->
        <AmountFilter v-if="!levelLock" :options="filters.map((f) => f.label)" :value="filter" @pick="filter = $event" @refresh="refresh" />
        <StateView v-if="levelLock" icon="g-orders" :title="t('LV{n} 起才能自选挂单买入', 3)" :desc="t('你现在是 LV{n}，可以先用下方「智能抢单」买入，升级后解锁按订单挑选', 1)" :btn="t('查看升级条件')" @action="$router.push('/task/level?lv=1')" />
        <template v-else-if="!empty && list.length">
          <div class="row" style="gap:6px">
            <span class="t12 c2 grow">{{ filter ? t('{n} 笔可买（{n}）· 点击刷新更新订单', list.length, filters[filter].label) : t('{n} 笔可买 · 点击刷新更新订单', list.length) }}</span>
            <button class="row t12m cbt" style="gap:2px" @click="ord = (ord + 1) % 3">{{ t(ORD[ord]) }}<VIcon name="chevron-down" :size="14" /></button>
          </div>
          <div class="card">
            <template v-for="(o, i) in list" :key="o.id">
              <div v-if="i" class="divider" />
              <div class="mr row" :class="{ sel: sel === o.id }" @click="sel = o.id">
                <div class="col grow" style="gap:6px">
                  <div class="row" style="gap:8px"><span class="n17">₹ {{ fmt(o.amount) }}</span></div>
                  <div class="row" style="gap:8px">
                    <span class="rw">{{ t('奖励 +{n} ARB', fmt(o.amount * rate, 1).replace(/\.0$/, '')) }}</span>
                    <span class="t12 c2 ellipsis">{{ isUpi ? (o.whole ? t('只能整单买入') : t('最少买 ₹ {n}', fmt(o.min))) : t('买入可得 {n} ARB', fmt(o.amount * (1 + rate), 1).replace(/\.0$/, '')) }}</span>
                  </div>
                </div>
                <VButton :variant="sel === o.id ? 'primary' : 'soft'" size="S" @click.stop="buy(o)">{{ t('买入') }}</VButton>
              </div>
            </template>
          </div>
        </template>
        <StateView v-else :title="t('暂时没有可买的订单')" :desc="isUpi ? t('换个金额范围，或者点刷新看看') : t('新订单随时会出现，下拉刷新；也可以用下方智能抢单自动帮你抢')" />
      </template>

      <!-- 按区间 -->
      <template v-else>
        <div class="row" style="gap:6px">
          <span class="t12 c2 grow">{{ rangeFail ? t('笔数没读到，点刷新重试') : t('共 {n} 笔挂单 · 点击刷新更新订单', ranges[rangeSel]?.count || 0) }}</span>
          <button class="icon-btn" @click="refresh"><VIcon name="refresh" :size="16" /></button>
        </div>
        <div class="card">
          <template v-for="(r, i) in ranges" :key="i">
            <div v-if="i" class="divider" />
            <div class="rr row" :class="{ sel: rangeSel === i, dis: isDis(r) }" @click="!isDis(r) && (rangeSel = i)">
              <span class="radio" :class="{ on: rangeSel === i, dis: isDis(r) }" />
              <div class="col grow" style="gap:4px">
                <div class="row" style="gap:8px"><span class="n17">{{ r.label.endsWith('以上') ? t('₹ {n} 以上', '50,000') : r.label }}</span><VTag v-if="r.hot" tone="reward">{{ t('火爆') }}</VTag></div>
                <span class="n12" :class="!isDis(r) && r.reward ? 'crw' : 'c3'">{{ rangeFail && !r.reward ? t('点刷新重试') : r.count ? t('奖励 +{n}–{n} ARB', ...r.reward.slice(1).split('–')) : t('暂无挂单') }}</span>
              </div>
              <div class="col" style="align-items:flex-end">
                <span class="n17" :class="{ c3: !r.count || rangeFail }">{{ rangeFail ? '—' : r.count }}</span>
                <span class="t11m c3">{{ t('笔挂单') }}</span>
              </div>
            </div>
          </template>
          <div class="divider" />
          <div class="rr row" @click="sheet = 'grab'">
            <VIcon name="filter" :size="20" />
            <div class="col grow" style="gap:2px"><span class="t14m">{{ t('自选范围') }}</span><span class="t12 c3">{{ t('₹ {n} – {n} 内自己设最低 / 最高', 100, '50,000') }}</span></div>
            <VIcon name="chevron-right" :size="16" color="#6B727C" />
          </div>
        </div>
      </template>
    </div>

    <!-- 底部栏 -->
    <div class="bottom col">
      <!-- 智能抢单悬浮按钮（12-16，替代原来的主卡）：UPI 栏目、按区间、没有抢单资格时不显示 -->
      <GrabFab v-if="fab" class="fabpos" :rate="rateTxt.replace('%', '')" @click="startGrab" />
      <template v-if="mode === 'range'">
        <div class="row" style="gap:8px">
          <div class="col grow" style="gap:2px">
            <span class="row t11m c2" style="gap:4px"><VIcon name="spark" :size="12" color="#FFC40B" />{{ t('智能抢单 · 已选区间') }}</span>
            <span class="n17">{{ ranges[rangeSel].label }}</span>
          </div>
          <div class="col" style="gap:2px;align-items:flex-end">
            <span class="t12m">{{ rangeFail ? t('笔数没读到') : t('{n} 笔挂单', ranges[rangeSel].count) }}</span>
            <span class="t11m crw">{{ t('买入奖励 最高 +{n}%', rateTxt.replace('%', '')) }}</span>
          </div>
        </div>
        <VButton block :glow="false" @click="grabPay">{{ t('开始抢单') }}</VButton>
      </template>
      <div class="hint row t12 c3"><VIcon name="info" :size="12" />{{ isUpi ? t('UPI 订单可部分买入，单笔不低于这笔挂单的限额') : t(`${ch} 订单须整笔购买，不可拆分`) }}</div>
    </div>

    <!-- ②c 手慢了：这笔已被买走 -->
    <Teleport to="#phone-layer">
      <Transition name="fade">
        <div v-if="sold" class="sold" :style="{ top: rem(proto.statusBar ? 100 : 56) }">
          <div class="row" style="gap:12px;padding:14px">
            <span class="sold-ic"><VIcon name="hourglass" :size="18" /></span>
            <div class="col grow" style="gap:2px"><span class="t14m cw">{{ t('手慢了，₹ {n} 已被别人买走', sold) }}</span><span class="t12 ch2">{{ t('列表已刷新，已为你选中下一笔') }}</span></div>
            <button class="sold-act col" @click="sold = ''; sheet = 'grab'"><VIcon name="spark" :size="16" color="#FFC40B" /><span class="t11m cgold">{{ t('智能抢单') }}</span></button>
          </div>
          <div class="sold-bar"><div class="sold-prog" /></div>
        </div>
      </Transition>
    </Teleport>

    <!-- ②d 支持的 UPI 银行 -->
    <BottomSheet :show="sheet === 'banks'" handle :closable="false" pad="10px 20px 34px" @close="sheet = ''">
      <div class="col" style="gap:4px">
        <span class="t16b">{{ t('支持的 UPI 银行') }}</span>
        <span class="t12 c2">{{ t('用以下任一银行都可以付款（共 {n} 个）', upiBanks.length) }}</span>
      </div>
      <div class="banks">
        <div v-for="b in upiBanks" :key="b[0]" class="col bk"><BankIcon :name="b[0]" :size="40" /><span class="t12 ellipsis">{{ b[1] }}</span></div>
      </div>
      <VButton variant="secondary" block @click="sheet = ''">{{ t('知道了') }}</VButton>
    </BottomSheet>

    <!-- ②g 智能抢单（跟随当前栏目） -->
    <GrabSheet :show="sheet === 'grab'" :channel="ch" :next="firstGrab" :custom="s === 'grabCustom'" :blurred="s === 'grabMore'" @close="sheet = ''" @confirm="grabPay(); fromSheet = true" />
    <!-- 022 ⑯-2 / ⑯-3 选付款账户 -->
    <PayAccFlow :init="payStep" :variant="payVar" :channel="ch === 'Bank' ? 'BANK' : 'OTP-UPI'" :to="buyTo" :buy-amount="buyAmt" @close="payStep = ''" @back="payBack" />
    <!-- 12-11 统一拦截弹框（I #11，配置 proto/blocks.ts） -->
    <BlockHost v-model="blk" />
    <!-- 022 ⑯-9 进行中订单已到上限 -->
    <CenterDialog tight :show="sheet === 'limit'" @close="sheet = ''">
      <div class="row" style="align-self:stretch;gap:8px"><span class="t16b grow">{{ t('你有 {n} 笔订单还没完成', 3) }}</span><button @click="sheet = ''"><VIcon name="close" :size="20" color="#9EA4AC" /></button></div>
      <span class="t12 c2" style="align-self:stretch">{{ t('进行中的订单已到上限，完成或取消其中一笔后才能继续抢单。') }}</span>
      <div class="col" style="gap:8px;align-self:stretch">
        <div v-for="o in LIMIT" :key="o.id" class="lm row">
          <span class="col grow" style="gap:4px;min-width:0">
            <span class="row" style="gap:6px"><span class="n17">₹ {{ fmt(o.amt) }}</span><VTag :tone="o.pay ? 'pending' : 'info'">{{ o.pay ? t('待支付') : t('确认中') }}</VTag></span>
            <span class="t12 c3 ellipsis">{{ t(`${o.ch} · {n} 下单`, o.at) }}</span>
          </span>
          <span class="col" style="gap:4px;align-items:flex-end">
            <span class="t12m nowrap" :class="o.pay ? 'cdanger' : 'c2'">{{ o.pay ? t('剩余 {n}', o.left) : t('自动确认中') }}</span>
            <VButton :variant="o.pay ? 'primary' : 'secondary'" size="S" @click="sheet = ''; o.pay ? $router.push(cashierUrl(o.ch === 'Bank' ? 'BANK' : 'OTP-UPI', o.amt, { acc: o.acc })) : $router.push('/order')">{{ o.pay ? t('去支付') : t('查看') }}</VButton>
          </span>
        </div>
      </div>
      <span class="t11 c3">{{ t('按下单时间从早到晚 · 一次最多显示 {n} 笔，更多上下滑动', 3) }}</span>
    </CenterDialog>

    <!-- ②i / ②j UPI 栏目：输入购买金额 -->
    <BottomSheet :show="sheet === 'input'" :title="t('买入这笔挂单')" handle @close="sheet = ''">
      <div class="info col">
        <div class="row"><span class="t12 c2 grow">{{ t('挂单金额') }}</span><span class="n14">₹ {{ fmt(cur.amount) }}</span></div>
        <div class="row"><span class="t12 c2 grow">{{ t('最少买') }}</span><span class="n14">₹ {{ fmt(cur.min || 0) }}</span></div>
        <div class="row"><span class="t12 c2 grow">{{ t('买入奖励') }}</span><span class="n14 crw">+5%</span></div>
      </div>
      <div class="col" style="gap:8px">
        <span class="t14m">{{ t('购买金额') }}</span>
        <label class="amt row" :class="{ err: low }">
          <span class="n22 c2">₹</span>
          <input v-model="inputStr" class="n30 grow" :class="{ cdanger: low }" inputmode="numeric" @input="onInput" />
          <button v-if="inputStr" @click.prevent="inputStr = ''"><VIcon name="x-circle" :size="18" color="#9EA4AC" /></button>
        </label>
        <span v-if="low" class="t12 cdanger">{{ inputErr }}</span>
        <div class="row" style="gap:8px">
          <VChip @click="setInput(cur.min || 0)">{{ t('最少 ₹ {n}', fmt(cur.min || 0)) }}</VChip>
          <VChip @click="setInput(cur.amount)">{{ t('全部 ₹ {n}', fmt(cur.amount)) }}</VChip>
        </div>
      </div>
      <div class="sum row">
        <div class="col grow" style="gap:2px"><span class="t12 c2">{{ t('付款金额') }}</span><span class="n22">₹ {{ fmt(inputNum) }}</span></div>
        <div class="col" style="gap:2px;align-items:flex-end"><span class="t12 c2">{{ t('买入可得（含奖励）') }}</span><span class="n17 crw">{{ low || !inputNum ? '—' : fmt(inputNum * 1.05) }} ARB</span></div>
      </div>
      <VButton :variant="low || !inputNum ? 'disabled' : 'primary'" :glow="false" block @click="!low && inputNum && $router.push(`/order/cashier?s=upi&amt=${inputNum}`)">{{ t('确定买入') }}</VButton>
      <div class="t12 c3 center">{{ t('确定后进入收银台，用 Paytm / PhonePe 付款') }}</div>
    </BottomSheet>
  </div>
</template>

<script setup lang="ts">
import BlockHost from '@/components/v11/BlockHost.vue'
import { BLOCKS } from '@/proto/blocks'
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import StatusBar from '@/components/v11/StatusBar.vue'
import NavBar from '@/components/v11/NavBar.vue'
import VIcon from '@/components/v11/VIcon.vue'
import VButton from '@/components/v11/VButton.vue'
import VTag from '@/components/v11/VTag.vue'
import VChip from '@/components/v11/VChip.vue'
import BankIcon from '@/components/v11/BankIcon.vue'
import StateView from '@/components/v11/StateView.vue'
import BottomSheet from '@/components/v11/BottomSheet.vue'
import GrabFab from '@/components/v11/GrabFab.vue'
import AmountFilter from '@/components/v11/AmountFilter.vue'
import GrabSheet from '@/components/v11/GrabSheet.vue'
import PayAccFlow from '@/components/v11/PayAccFlow.vue'
import CenterDialog from '@/components/v11/CenterDialog.vue'
import { t } from '@/proto/i18n'
import { fmt } from '@/proto/fmt'
import { rem } from '@/proto/px'
import { nav, proto, toast } from '@/proto/store'
import { cashierUrl, grabRun } from '@/proto/grab'
import { channels, orders, upiOrders, ranges, upiBanks } from '@/mock/buy'

const route = useRoute(); const router = useRouter()
const s = (route.query.s as string) || 'order'
const blk = ref(BLOCKS[s] && !nav.back ? s : '')
const ch = ref(['upi', 'upiInput', 'upiLow'].includes(s) ? 'UPI' : 'OTP-UPI')
const isUpi = computed(() => ch.value === 'UPI')
const rate = computed(() => channels.find((c) => c.k === ch.value)!.rate)
const rateTxt = computed(() => channels.find((c) => c.k === ch.value)!.sub.replace('+', ''))
const rangeOnly = s === 'rangeOnly'
const mode = ref<'order' | 'range'>(['range', 'rangeOnly', 'rangeFail'].includes(s) ? 'range' : 'order')
const fab = computed(() => !isUpi.value && mode.value === 'order' && !noGrab)
const empty = s === 'empty'
const sheet = ref('')
const pickChannel = (k: string) => { if (k === 'USDT') { router.push('/usdt/recharge'); return } ch.value = k; sel.value = (k === 'UPI' ? upiOrders : orders)[0].id; filter.value = 0 }

// 按订单：筛选 / 排序 / 选中
// 12-16：全部 / 100–1K / 1–3K / 3–5K / 5–10K / 10K+，左含右不含，10K+ 没有上限（后台下发）
const R = (a: number, b: number) => (n: number) => n >= a && n < b
const filters = [{ label: '全部', f: () => true }, { label: '100–1K', f: R(100, 1000) }, { label: '1–3K', f: R(1000, 3000) }, { label: '3–5K', f: R(3000, 5000) }, { label: '5–10K', f: R(5000, 10000) }, { label: '10K+', f: R(10000, Infinity) }]
const filter = ref(s === 'filter' ? 5 : 0)
// 12-25（同线上）：默认随机、优先单在前（示例数据就是打乱的），点一下按金额高→低，再点低→高，再点回默认
const ORD = ['默认排序', '金额从高到低', '金额从低到高']
const ord = ref(s === 'filter' ? 2 : 0)
const sold = ref(s === 'sold' ? '36,510' : '')
const gone = ref<string[]>(s === 'sold' ? ['m2'] : [])
const list = computed<any[]>(() => {
  const src: any[] = isUpi.value ? upiOrders : orders
  const l = src.filter((o) => !gone.value.includes(o.id) && filters[filter.value].f(o.amount))
  return ord.value ? [...l].sort((a, b) => (ord.value === 2 ? 1 : -1) * (a.amount - b.amount)) : l
})
const sel = ref(s === 'filter' ? 'm3' : isUpi.value ? 'u1' : 'm1')
const rangeSel = ref(1)
// 12-22：笔数 = 这个区间的全部挂单数；确认是 0 才置灰，读取失败不置灰、提示刷新
const rangeFail = ref(s === 'rangeFail')
const isDis = (r: { count: number }) => !rangeFail.value && !r.count
const refresh = () => { rangeFail.value = false; toast(t('已刷新')) }

// 买入：OTP-UPI / Bank 整笔 → 收银台；UPI → 输入金额
const cur = ref<any>(upiOrders[0])
const inputStr = ref(fmt(50000))
const inputNum = computed(() => Number(inputStr.value.replace(/[^\d]/g, '')) || 0)
// 金额在「最少买」和挂单金额之间；超过一位数时必须是 100 的整数倍
const inputErr = computed(() => {
  const n = inputNum.value; if (!n) return ''
  if (n < (cur.value.min || 0)) return t('最少买 ₹ {n}，请调整购买金额', fmt(cur.value.min || 0))
  if (n > cur.value.amount) return t('最多买 ₹ {n}（挂单金额）', fmt(cur.value.amount))
  if (n >= 10 && n % 100) return t('购买金额需为 {n} 的整数倍', 100)
  return ''
})
const low = computed(() => !!inputErr.value)
const onInput = () => { inputStr.value = inputNum.value ? fmt(inputNum.value) : '' }
const setInput = (n: number) => { inputStr.value = fmt(n) }
const buy = (o: any) => {
  sel.value = o.id
  // 不能再拆的挂单：不填金额，直接整单买入（12-16 晚）
  if (isUpi.value && o.whole) return router.push(`/order/cashier?s=upi&amt=${o.amount}`)
  if (isUpi.value) { cur.value = o; inputStr.value = ''; sheet.value = 'input'; return }
  // 12-11（G #3）：OTP-UPI / BANK 先选付款账户（②k），再进收银台
  buyTo.value = '/order/cashier'; // 进哪个收银台按付款账户的协议定，见 proto/grab.ts cashierUrl
  buyAmt.value = fmt(o.amount); payStep.value = 'pick'
}
// 022：每次智能抢单都先选付款账户（⑯-2，12-11 G #4）；买入整笔单也先选（buyTo 有值时，②k）
const firstGrab = true
const payStep = ref('')
const payVar = ref<'' | 'off' | 'otpLimit' | 'noApp' | 'iphone'>((({ payOff: 'off', payOtpLimit: 'otpLimit', payNoApp: 'noApp', payIphone: 'iphone' }) as any)[s] || '')
const buyTo = ref(''); const buyAmt = ref('')
const levelLock = s === 'levelLock'
// 12-16（K1-331）：没有抢单资格 / 后台关了抢单 → 不显示抢单悬浮按钮、按订单 / 按区间切换
const noGrab = s === 'noGrab'
// 12-16：从抢单弹层进来的，关掉选付款账户回到抢单弹层；按区间模式 / 点「买入」进来的没有上一步弹层，直接关
let fromSheet = false
const payBack = () => { if (fromSheet) sheet.value = 'grab'; fromSheet = false }
// 12-22：匹配中离开过，进买入页或点悬浮按钮直接回匹配页
const startGrab = () => { if (grabRun.t0) router.push('/grab'); else sheet.value = 'grab' }
if (!nav.back && !route.query.s && grabRun.t0) router.replace('/grab')
const grabPay = () => { fromSheet = false; buyTo.value = ''; buyAmt.value = ''; payStep.value = 'pick' }
const LIMIT = [
  { id: 'l1', amt: 1200, pay: false, w: 'MobiKwik', ch: 'OTP-UPI', at: '10:58' },
  { id: 'l2', amt: 2500, pay: true, w: 'MobiKwik', ch: 'OTP-UPI', at: '11:20', left: '12:30' },
  { id: 'l3', amt: 5000, pay: true, w: 'PhonePe', ch: 'Bank', at: '11:32', left: '14:05', acc: 'a1' },
]

// 进入指定状态（返回来的不再演示弹框）
if (!nav.back) {
if (s === 'banks') sheet.value = 'banks'
if (['grab', 'grabCustom', 'grabMore'].includes(s)) sheet.value = 'grab'
if (s === 'payAcc' || payVar.value) payStep.value = 'pick'
if (payVar.value) { buyTo.value = '/order/cashier'; buyAmt.value = fmt(orders[0].amount) }
if (['payLogin', 'payLoginNo', 'payLoginFail', 'payNoInstall'].includes(s)) payStep.value = 'login'
if (s === 'limit') sheet.value = 'limit'
if (s === 'buyPay') { buyTo.value = '/order/cashier'; buyAmt.value = fmt(orders[0].amount); payStep.value = 'pick' }
if (s === 'upiInput') { sheet.value = 'input'; inputStr.value = fmt(50000) }
if (s === 'upiLow') { sheet.value = 'input'; inputStr.value = fmt(5000) }
}
if (sold.value) setTimeout(() => (sold.value = ''), 4000)
</script>

<style scoped lang="scss">
.page { min-height: 100vh; display: flex; flex-direction: column; }
.content { padding: 8px 16px 32px; gap: 16px; flex: 1; }
.ch { flex: 1; height: 52px; border-radius: 12px; background: #fff; box-shadow: inset 0 0 0 1px var(--border); align-items: center; justify-content: center; gap: 2px; }
.ch .n11 { font-family: var(--font-num); font-size: 11px; line-height: 14px; font-weight: 500; color: var(--brand-text); }
.ch .n11.usdt { color: var(--text-tertiary); }
.ch.on { background: var(--bg-hero); box-shadow: none; color: #fff; }
.ch.on .n11 { color: var(--brand); }
.content.hasfab { padding-bottom: 96px; }
.fabpos { position: absolute; left: 50%; bottom: calc(100% + 16px); transform: translateX(-50%); }
.fabpos:active { transform: translateX(-50%) scale(.97); }
.strip { height: 40px; padding: 8px 12px 8px 14px; border-radius: 12px; background: var(--bg-subtle); }
.ms { height: 32px; padding: 3px; border-radius: 999px; background: var(--bg-subtle); }
.ms-i { height: 26px; padding: 5px 12px 5px 10px; gap: 4px; border-radius: 999px; color: var(--text-secondary); }
.ms-i.on { background: #fff; color: var(--text-primary); box-shadow: var(--shadow-card); }
.icon-btn { width: 32px; height: 32px; border-radius: 999px; background: #fff; box-shadow: inset 0 0 0 1px var(--border); display: flex; align-items: center; justify-content: center; flex: none; }
.divider { height: 1px; background: var(--border); }
.mr { padding: 16px; gap: 12px; height: 80px; cursor: pointer; }
.mr.sel, .rr.sel { background: var(--brand-tint); }
.rw { padding: 3px 8px; border-radius: 6px; background: var(--reward-tint); color: var(--reward); font-family: var(--font-num); font-size: 11px; line-height: 14px; font-weight: 500; white-space: nowrap; flex: none; }
.crw { color: var(--reward); }
.rr { padding: 14px 16px; gap: 12px; cursor: pointer; }
.rr.dis { cursor: default; }
.rr.dis .n17 { color: var(--text-tertiary); }
.radio { width: 20px; height: 20px; border-radius: 999px; background: #fff; box-shadow: inset 0 0 0 1.5px var(--border); flex: none; position: relative; }
.radio.on { background: var(--text-primary); box-shadow: none; }
.radio.on::after { content: ''; position: absolute; left: 6px; top: 6px; width: 8px; height: 8px; border-radius: 4px; background: var(--brand); }
.radio.dis { background: var(--bg-subtle); }
.bottom { position: sticky; bottom: 0; background: #fff; border-top: 1px solid var(--border); padding: 10px 16px 24px; gap: 10px; z-index: 10; }
.hint { justify-content: center; gap: 4px; }
.sold { position: absolute; left: 16px; right: 16px; border-radius: 16px; background: var(--bg-hero); box-shadow: var(--shadow-float); overflow: hidden; z-index: 60; pointer-events: auto; }
.sold-ic { width: 36px; height: 36px; border-radius: 999px; background: var(--pending-tint); color: var(--pending); display: flex; align-items: center; justify-content: center; flex: none; }
.sold-act { width: 68px; height: 44px; padding: 6px 12px; gap: 2px; border-radius: 12px; background: var(--bg-hero-raised); align-items: center; flex: none; }
.sold-bar { height: 3px; background: var(--bg-hero-raised); }
.sold-prog { height: 3px; background: var(--brand); width: 60%; animation: shrink 4s linear forwards; }
@keyframes shrink { from { width: 100%; } to { width: 0; } }
.fade-enter-active, .fade-leave-active { transition: opacity .2s; } .fade-enter-from, .fade-leave-to { opacity: 0; }
.banks { display: grid; grid-template-columns: repeat(4, 80px); justify-content: space-between; row-gap: 16px; }
.bk { align-items: center; gap: 6px; width: 80px; }
.info { padding: 12px 14px; gap: 10px; border-radius: 12px; background: var(--bg-subtle); }
.amt { height: 63px; padding: 12px 16px; gap: 8px; border-radius: 12px; background: var(--bg-subtle); box-shadow: inset 0 0 0 1.5px var(--brand); }
.amt.err { box-shadow: inset 0 0 0 1.5px var(--danger); }
.amt input { min-width: 0; caret-color: var(--brand); }
.sum { padding-top: 12px; border-top: 1px solid var(--border); }
.lm { padding: 12px; gap: 8px; border-radius: 12px; box-shadow: inset 0 0 0 1px var(--border); }
.nowrap { white-space: nowrap; }
</style>
