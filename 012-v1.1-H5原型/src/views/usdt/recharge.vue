<!-- 023 USDT 买入（买入页 USDT 栏目，Figma 023 ⑰-1 ~ ⑰-3）。/usdt/recharge?s=
     empty ⑰-1 还没填数量 / filled ⑰-2 填好数量 / low ⑰-2b 少于 100 / high ⑰-2c 超过单笔上限 / net ⑰-3 没买成功过，进页自动弹一次选网络 / netSwitch ⑰-3d 点「切换」/ netMaint 有网络维护中 / netAllMaint 全部维护 / netMin 数量不够某个网络的最低额（12-22）
     兑换器：你付（100 – 10,000 USDT）→ 你得（按已选网络的汇率预计）；页内默认选好网络，点「切换」可以换，点买入直接进 021 USDT 收银台（⑮-13），收银台里不能再改网络
     12-25（同线上 #1116）：USDT、ARB 两个框都能输入；快捷数量、奖励按后台配置；没有「改为 N」和「预计到手」；只有没买成功过的会员进页自动弹一次选网络 -->
<template>
  <div class="page">
    <StatusBar />
    <NavBar type="sub" :title="t('买入')" @back="$router.back()" @refresh="toast(t('已刷新'))" @close="$router.push('/home')" />
    <div class="content col">
      <!-- 通道切换（和 002 一样，USDT 选中） -->
      <div class="row" style="gap:8px">
        <button v-for="c in CHANNELS" :key="c.k" class="ch col" :class="{ on: c.k === 'USDT' }" @click="c.k !== 'USDT' && $router.push(c.to)">
          <span class="t14m">{{ c.k }}</span><span class="n11">{{ c.sub }}</span>
        </button>
      </div>

      <!-- 兑换器 -->
      <div class="hero col">
        <div class="row" style="gap:8px">
          <span class="tu">₮</span><span class="t14m cw grow">{{ t('用 USDT 买 ARB') }}</span>
          <span class="rate n12">{{ t('{n} USDT = {n} ARB', 1, cur.rate) }}</span>
        </div>
        <div class="boxes col">
          <label class="bx col" :class="{ focus: focus || !!amt, err: !!err }">
            <span class="t12 ch2">{{ t('你付（{n} – {n} USDT）', low, fmt(MAX)) }}</span>
            <span class="row" style="gap:8px">
              <input v-model="raw" class="inp grow" inputmode="decimal" :placeholder="t('请输入数量')" @focus="focus = true" @blur="focus = false" @input="onInput" />
              <span class="t14m cw">USDT</span>
            </span>
            <span v-if="err" class="row t12" style="gap:4px">
              <VIcon name="alert" :size="14" color="#E5484D" /><span class="ered grow">{{ err === 'low' ? t('最少买入 {n} USDT', low) : t('单笔最多 {n} USDT', fmt(MAX)) }}</span>
            </span>
          </label>
          <label class="bx bx2 col" :class="{ focus: focus2 }">
            <span class="swap"><VIcon name="exchange-down" :size="22" /></span>
            <span class="t12 ch2">{{ t('你得（预计）') }}</span>
            <span class="row" style="gap:8px">
              <img :src="arcoin" class="coin" alt="" />
              <input v-model="arb" class="inp get grow" inputmode="decimal" :placeholder="t('请输入数量')" @focus="focus2 = true" @blur="focus2 = false" @input="onArb" />
              <span class="t14m cw">ARB</span>
            </span>
          </label>
        </div>
        <!-- 12-25：快捷数量（后台配了才有），点了填进「你付」 -->
        <div class="row" style="gap:8px"><button v-for="n in QUICK" :key="n" class="qk n12" :class="{ on: amt === n }" @click="setAmt(n)">{{ fmt(n) }}</button></div>
        <span v-if="REWARD && ok" class="row t12"><span class="ch2 grow">{{ t('USDT 买入奖励') }}</span><span class="n12 cgold">+{{ fmt(floor2(amt * cur.rate * REWARD / 100)) }} ARB</span></span>
        <!-- 12-22（H5-R2-03）：已选网络 +「切换」；后台只开一个网络时没有「切换」 -->
        <button class="nr row" @click="allMaint ? tipAll() : (sheet = true)">
          <img v-if="!allMaint" :src="cur.icon === 'bnb' ? bnb : trx" class="nr-i" alt="" />
          <span class="col grow" style="gap:2px;text-align:left;min-width:0"><span class="t12 ch2">{{ t('转账网络') }}</span><span class="t14m cw ellipsis">{{ allMaint ? t('维护中') : cur.name + ' · ' + t(cur.chain) }}</span></span>
          <span v-if="!allMaint && NETS.length > 1" class="row t12m cgold nowrap" style="gap:2px">{{ t('切换') }}<VIcon name="chevron-right" :size="14" color="#FFC40B" /></span>
        </button>
        <span class="t12 ch2">{{ t('汇率按已选的网络算，实际到手以收银台为准') }}</span>
      </div>

      <!-- 教程入口 -->
      <button class="card tut row" @click="toast(t('教程内容待定'))"><!-- 12-11（J #65）：跳线上买入教程的 USDT 页签 -->
        <span class="tu-ic"><VIcon name="g-book" :size="20" /></span>
        <span class="col grow" style="gap:2px;text-align:left;min-width:0"><span class="t14m">{{ t('第一次用 USDT 买入？') }}</span><span class="t12 c2 ellipsis">{{ t('复制地址 → 交易所转账 → 等到账') }}</span></span>
        <span class="t12m cbt">{{ t('看教程 ›') }}</span>
      </button>

      <!-- 买前须知 -->
      <div class="card col nt">
        <span class="t16b">{{ t('买前须知') }}</span>
        <span v-for="(x, i) in NOTES" :key="i" class="row t12 c2" style="gap:6px;align-items:flex-start"><VIcon name="info" :size="14" color="#9EA4AC" style="margin-top:1px" />{{ t(...x) }}</span>
      </div>

      <div class="row"><span class="t16b grow">{{ t('USDT 买入记录') }}</span>
        <button class="row t12m cbt" style="gap:2px" @click="$router.push('/usdt/record')">{{ t('全部记录') }}<VIcon name="chevron-right" :size="14" /></button></div>
      <button v-for="r in RECENT" :key="r.no" class="card rc row" @click="$router.push(ST[r.st].to)">
        <img :src="r.net === 'BEP20' ? bnb : trx" class="net" alt="" />
        <span class="col grow" style="gap:6px;text-align:left;min-width:0">
          <span class="n14 b">{{ fmt(r.usdt, 2) }} USDT</span>
          <span class="t12 c3">{{ r.at.slice(5) }} · {{ r.net }}</span>
          <span class="t12 c3">{{ t('订单号 {id}', r.no) }}</span>
        </span>
        <span class="col" style="gap:4px;align-items:flex-end;align-self:flex-start;margin-top:2px">
          <span class="t12m" :class="'s-' + ST[r.st].tone">{{ t(r.st) }}</span>
          <span class="n12 c2">{{ fmt(r.usdt * (r.net === 'BEP20' ? 89 : 91)) }} ARB</span>
        </span>
      </button>
    </div>

    <div class="bottom">
      <VButton :variant="ok ? 'primary' : 'disabled'" block :glow="ok" @click="ok && buy()">{{ ok ? t('买入 {n} USDT', fmt(amt)) : t('买入') }}</VButton>
    </div>

    <!-- ⑰-3 选择转账网络：没买成功过的会员进页自动弹一次（12-25），页内「切换」再打开；点遮罩 = 用已选中的 -->
    <BottomSheet :show="sheet" handle :closable="false" pad="10px 20px 28px" :gap="12" @close="sheet = false">
      <div class="col" style="gap:4px;flex:none"><span class="t16b">{{ t('选择转账网络') }}</span><span class="t12 c2">{{ t('每个网络汇率不同，选好后还能切换，进入收银台后不能改') }}</span></div>
      <div class="warn t12m">{{ t('要和你转出 USDT 的钱包选的网络一致，选错资产找不回') }}</div>
      <!-- 12-22：维护中的置灰；默认标出上次用的网络 -->
      <button v-for="n in NETS" :key="n.k" class="nw row" :class="{ on: n.k === cur.k, off: maint.includes(n.k) || less(n) }" @click="pick(n.k)">
        <img :src="n.icon === 'bnb' ? bnb : trx" class="net" alt="" />
        <span class="col grow" style="gap:2px;text-align:left;min-width:0"><span class="t14m" style="white-space:nowrap">{{ n.name }}</span><span class="row" style="gap:6px"><span class="t12 c3">{{ t(n.chain) }}</span><VTag v-if="n.k === LAST_NET && !maint.includes(n.k) && !less(n)" tone="neutral">{{ t('上次使用') }}</VTag></span><span class="t12 c3">{{ t('{n} USDT = {n} ARB', 1, n.rate) }}</span></span>
        <span v-if="maint.includes(n.k)" class="t12m c3">{{ t('维护中') }}</span>
        <span v-else-if="less(n)" class="t12m c3 nowrap">{{ t('最少 {n} USDT', minOf(n)) }}</span>
        <VIcon v-if="n.k === cur.k" name="check" :size="18" color="#A87A00" /><VIcon v-else-if="!maint.includes(n.k) && !less(n)" name="chevron-right" :size="16" color="#9EA4AC" />
      </button>
    </BottomSheet>
    <!-- 12-11 统一拦截弹框（I #11，配置 proto/blocks.ts） -->
    <BlockHost v-model="blk" />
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
import BottomSheet from '@/components/v11/BottomSheet.vue'
import arcoin from '@/assets/svg/arcoin.svg'
import trx from '@/assets/svg/trx.svg'
import bnb from '@/assets/svg/bnb.svg'
import { LAST_NET, MIN, MAX, NETS, QUICK, REWARD, TOP_RATE, ST, RECENT } from '@/mock/usdt'
import { t } from '@/proto/i18n'
import { fmt } from '@/proto/fmt'
import { nav, toast } from '@/proto/store'

const router = useRouter()
const q0 = (useRoute().query.s as string) || ''
const s = q0 || 'empty' // 12-25：平时进来不弹；?s=net 演示没买成功过的会员
const blk = ref(BLOCKS[s] && !nav.back ? s : '')
const CHANNELS = [
  { k: 'UPI', sub: '+5%', to: '/home/buy?s=upi' }, { k: 'OTP-UPI', sub: '+3%', to: '/home/buy' },
  { k: 'Bank', sub: '+2%', to: '/home/buy' }, { k: 'USDT', sub: `1:${TOP_RATE}`, to: '' },
]
const NOTES: [string, ...(string | number)[]][] = [
  ['用 USDT 买到的 ARB，只能在 AR Wallet 里使用'],
  ['到账数量要不低于 {n} USDT，否则无法处理，也不能退款', MIN],
  ['ARB 汇率高于市场价，买入后可以溢价 {n}% 卖出赚差价', 2],
]
const INIT: Record<string, string> = { filled: '100', netSwitch: '100', netMin: '100', netMaint: '100', netAllMaint: '100', low: '50', high: '12000' }
const raw = ref(INIT[s] || ''); const arb = ref(''); const focus2 = ref(false)
const floor2 = (n: number) => Math.floor(n * 100 + 1e-6) / 100
const focus = ref(false)
const sheet = ref(['net', 'netSwitch', 'netMaint', 'netMin'].includes(s) && !nav.back)
// 维护中的网络（后端按网络返回）；全部维护 → 进页不弹，只提示
const maint = s === 'netMaint' ? ['BEP20'] : s === 'netAllMaint' ? NETS.map((n) => n.k) : []
// 12-22（P1-R24）：数量不够这个网络最低额的置灰（最低额后台按网络下发，150 是示意）
const minOf = (n: { k: string; min: number }) => (s === 'netMin' && n.k === 'BEP20' ? 150 : n.min)
const less = (n: { k: string; min: number }) => !!amt.value && amt.value < minOf(n)
const dft = maint.includes(LAST_NET) ? NETS.find((n) => !maint.includes(n.k))?.k : LAST_NET
const allMaint = maint.length === NETS.length
const net = ref(dft || LAST_NET)
const cur = computed(() => NETS.find((n) => n.k === net.value)!)
const low = computed(() => minOf(cur.value)) // 最低额跟着已选网络走
const tipAll = () => toast(t('暂时无法买入，请稍后再试'), false)
const amt = computed(() => Number(raw.value.replace(/,/g, '')) || 0)
const err = computed(() => (!amt.value ? '' : amt.value < low.value ? 'low' : amt.value > MAX ? 'high' : ''))
const ok = computed(() => !!amt.value && !err.value)
const clean = (v: string) => v.replace(/[^\d.]/g, '').replace(/^(\d*\.?\d{0,2}).*$/, '$1')
const toArb = () => { arb.value = amt.value ? String(floor2(amt.value * cur.value.rate)) : '' }
const onInput = () => { raw.value = clean(raw.value); toArb() }
const onArb = () => { arb.value = clean(arb.value); const n = Number(arb.value); raw.value = n ? String(floor2(n / cur.value.rate)) : '' }
const setAmt = (n: number) => { raw.value = String(n); toArb() }
toArb()
function pick(k: string) {
  if (maint.includes(k) || less(NETS.find((x) => x.k === k)!)) return // 置灰的不能选
  net.value = k; sheet.value = false; toArb()
}
const buy = () => (allMaint ? tipAll() : router.push({ path: '/order/cashier', query: { s: 'usdt', net: net.value } }))
</script>

<style scoped lang="scss">
.page { min-height: 100vh; display: flex; flex-direction: column; }
.content { padding: 8px 16px 24px; gap: 12px; flex: 1; }
.ch { flex: 1; height: 52px; border-radius: 12px; background: #fff; box-shadow: inset 0 0 0 1px var(--border); align-items: center; justify-content: center; gap: 2px; }
.ch .n11 { font-family: var(--font-num); font-size: 11px; line-height: 14px; font-weight: 500; color: var(--brand-text); }
.ch.on { background: var(--bg-hero); box-shadow: none; color: #fff; }
.ch.on .n11 { color: var(--brand); }
.hero { background: var(--bg-hero); border-radius: 20px; padding: 18px; gap: 14px; }
.tu { width: 24px; height: 24px; border-radius: 12px; background: #26A17B; color: #fff; font-size: 12px; font-weight: 700; display: flex; align-items: center; justify-content: center; flex: none; }
.rate { height: 24px; padding: 0 10px; border-radius: 999px; background: var(--bg-hero-raised); color: var(--brand); line-height: 24px; font-weight: 500; white-space: nowrap; }
.boxes { position: relative; gap: 8px; }
.bx { padding: 14px 14px 18px; gap: 4px; border-radius: 12px; background: var(--bg-hero-raised); box-shadow: inset 0 0 0 1.5px transparent; cursor: text; }
.bx.focus { box-shadow: inset 0 0 0 1.5px var(--brand); }
.bx.err { box-shadow: inset 0 0 0 1.5px var(--danger); }
.bx2 { position: relative; padding: 18px 14px 11px; cursor: default; }
.inp { min-width: 0; background: transparent; border: 0; outline: 0; color: #fff; font-family: var(--font-num); font-size: 30px; line-height: 36px; font-weight: 700; padding: 0; }
.inp::placeholder { color: #A9B0BA; font-family: var(--font-zh); font-size: 30px; }
.ered { color: var(--danger); }
.swap { position: absolute; left: 50%; top: -5px; transform: translate(-50%, -50%); width: 48px; height: 48px; border-radius: 24px; background: var(--brand); border: 4px solid var(--bg-hero); display: flex; align-items: center; justify-content: center; z-index: 1; }
.coin { width: 26px; height: 26px; flex: none; }
.inp.get { color: var(--brand); }
.qk { flex: 1; height: 32px; border-radius: 999px; background: var(--bg-hero-raised); color: #fff; } .qk.on { box-shadow: inset 0 0 0 1.5px var(--brand); color: var(--brand); }
.nr { width: 100%; padding: 10px 12px; gap: 10px; border-radius: 12px; background: var(--bg-hero-raised); }
.nr-i { width: 28px; height: 28px; flex: none; }
.nowrap { white-space: nowrap; }
.tut { padding: 12px 16px; gap: 12px; }
.tu-ic { width: 36px; height: 36px; border-radius: 18px; background: var(--brand-tint); display: flex; align-items: center; justify-content: center; flex: none; }
.nt { padding: 16px; gap: 10px; }
.rc { padding: 16px; gap: 12px; align-items: flex-start; }
.net { width: 36px; height: 36px; flex: none; }
.b { font-weight: 500; }
.s-pending { color: var(--pending); } .s-info { color: var(--info); } .s-success { color: var(--success); } .s-gray { color: var(--text-tertiary); } .s-danger { color: var(--danger); }
.bottom { position: sticky; bottom: 0; background: #fff; border-top: 1px solid var(--border); padding: 12px 16px 28px; z-index: 10; }
.warn { padding: 8px 12px; border-radius: 12px; background: var(--danger-tint); color: var(--danger); flex: none; }
.nw.on { box-shadow: inset 0 0 0 1.5px var(--brand); background: var(--brand-tint); }
.nw.off { background: var(--bg-subtle); .net { opacity: .45; } .t14m { color: var(--text-tertiary); } }
.nw { padding: 14px 16px; gap: 12px; border-radius: 12px; background: #fff; box-shadow: inset 0 0 0 1px var(--border); flex: none; }
</style>
