<!-- 015 我的申诉（Figma 015 ⑨-1 ~ ⑨-4、⑨-10 ~ ⑨-14）。/main/appeal?s=
     all ⑨-1 全部 / sell ⑨-2 卖出 / buy ⑨-2b 买入 / noAcc ⑨-15 有一笔从没连接过付款账户 / endedOnly ⑨-3 只有已结束 / empty ⑨-4 还没有申诉记录
     （⑨-11 重新提交弹层 12-16 作废，改进 /order/appeal?s=redo）submitted ⑨-12 提交成功 / reOtp ⑨-13 重连 OTP / reApp ⑨-14 重连 APP / push ⑨-10 申诉结果站内信
     已结束点击 → /main/appeal/detail?s=buyOk|buyFail|subOk|subFail（015-2）；进行中点卡片 → 005 订单详情 -->
<template>
  <div class="page">
    <StatusBar />
    <NavBar type="sub" :title="t('我的申诉')" @back="$router.back()" @refresh="toast(t('已刷新'))" @close="$router.push('/main')" />
    <div class="content col">
      <!-- 主卡（12-17 升级）：统计全部进行中，不随分段变化 -->
      <div class="hero col">
        <div class="row" style="gap:12px">
          <span class="h-ic"><VIcon name="appeal" :size="24" color="#FFC40B" /></span>
          <span class="col grow" style="min-width:0"><span class="t12m ch2">{{ t('进行中的申诉') }}</span><span class="row" style="gap:4px;align-items:baseline"><span class="n30" :class="ongoing.length ? 'cgold' : 'cw'">{{ ongoing.length }}</span><span class="t14 ch2">{{ t('笔') }}</span></span></span>
          <span v-if="nOff" class="off row t12m"><VIcon name="link" :size="14" color="#fff" />{{ t('需重连 {n}', nOff) }}</span>
        </div>
        <div v-if="ongoing.length" class="row" style="gap:8px">
          <span v-for="k in (['buy', 'sell'] as const)" :key="k" class="tile row"><VIcon :name="k" :size="18" :color="k === 'buy' ? '#FFC40B' : '#17A05A'" /><span class="t12m ch2 grow ellipsis">{{ k === 'buy' ? t('买入') : t('卖出') }}</span><span class="n17 cw">{{ k === 'buy' ? nBuy : ongoing.length - nBuy }}</span></span>
        </div>
        <span class="t12 ch2">{{ ongoing.length ? t('客服处理中，结果会发到消息中心') : t('没有进行中的申诉') }}</span>
      </div>

      <template v-if="ongoing.length || edAll.length">
        <div class="seg row">
          <button v-for="k in TABS" :key="k" class="seg-i t14m row" :class="{ on: tab === k, sell: k === '卖出' }" @click="tab = k">{{ t(k) }}<span v-if="cnt(k)" class="bd n12">{{ cnt(k) }}</span></button>
        </div>
        <span v-if="tab === '买入'" class="t12 c2">{{ t('可以申诉的买入订单：UPI 栏目确认超时，以及收银台收不到短信或验证不通过的 OTP-UPI / BANK 订单。付款账户断连时，先重连才能继续处理。') }}</span>

        <!-- 进行中（12-17）：和 005「需要你处理」同一套行样式 -->
        <template v-if="og.length">
          <span class="t16b">{{ t('进行中 {n}', og.length) }}</span>
          <div class="card col">
            <template v-for="(a, i) in og" :key="a.id">
              <div v-if="i" class="hr" />
              <div class="orow col">
                <div class="row" role="button" style="gap:8px" @click="$router.push(`${a.dir === 'buy' ? '/order/detail?s=' + (a.act === 'connect' ? 'g4c' : 'g4') : '/order/sub?s=h6'}&amt=${a.amt}`)">
                  <span class="col grow" style="gap:2px;min-width:0">
                    <span class="row" style="gap:6px"><VIcon :name="a.dir" :size="18" :color="CLR[a.dir]" /><span class="n17">₹ {{ fmt(a.amt) }}</span><VTag tone="pending">{{ t('申诉中') }}</VTag></span>
                    <span class="row" style="gap:4px"><span class="t12 c2 ellipsis">{{ t(...a.sub) }}</span><CopyNo v-if="a.no" :no="a.no" /></span>
                  </span>
                  <VIcon name="chevron-right" :size="16" color="#9EA4AC" />
                </div>
                <div class="row" style="gap:8px">
                  <span class="chip row grow" :class="off(a) ? 'red' : 'yellow'"><VIcon :name="a.icon" :size="14" /><span class="t12 grow ellipsis2">{{ t(a.reason) }}</span></span>
                  <VButton v-if="a.act === 'resubmit'" variant="secondary" size="S" @click="$router.push(`/order/appeal?s=redo&amt=${a.amt}`)">{{ t('重新提交材料') }}</VButton>
                  <VButton v-else-if="a.act === 'service'" variant="secondary" size="S" @click="toast(t('已打开 LiveChat'))">{{ t('联系客服') }}</VButton>
                  <VButton v-else-if="a.act === 'connect'" size="S" @click="$router.push(`/order/detail?s=g4c&amt=${a.amt}`)">{{ t('连接付款账户') }}</VButton>
                  <VButton v-else size="S" @click="cur = a; sheet = a.act">{{ a.act === 'reApp' ? t('重连 APP') : t('重连 OTP') }}</VButton>
                </div>
              </div>
            </template>
          </div>
        </template>

        <!-- 已结束（12-17）：和 005「历史订单」同一套时间线。申诉少，按月分组，最近一个月展开 -->
        <template v-if="edAll.length">
          <span class="t16b">{{ t('已结束 {n}', edAll.length) }}</span>
          <div class="card col his">
            <template v-for="(m, mi) in months" :key="m.ym">
              <div v-if="mi" class="hr" />
              <button class="dg row" :class="{ open: isOpen(m.ym, mi) }" @click="open[m.ym] = !isOpen(m.ym, mi)">
                <VIcon name="calendar" :size="16" color="#6B727C" /><span class="n14" style="font-weight:500">{{ m.ym }}</span><span class="t12 c3">{{ t('{n} 笔', m.rows.length) }}</span><span class="grow" />
                <span v-if="isOpen(m.ym, mi)" class="row t12 c3" style="gap:2px">{{ t('收起') }}<VIcon name="chevron-up" :size="14" /></span>
                <span v-else class="row t12m cbt" style="gap:2px">{{ t('点击展开') }}<VIcon name="chevron-down" :size="14" /></span>
              </button>
              <template v-if="isOpen(m.ym, mi)">
                <div v-for="(e, i) in m.rows" :key="e.id" class="hr2 row" role="button" @click="$router.push(`/main/appeal/detail?s=${e.detail}`)">
                  <span class="n12 c2 tm">{{ e.md }}</span>
                  <span class="tl col"><i class="dt" :class="e.ok ? 'ok' : 'bad'" /><i v-if="i < m.rows.length - 1" class="vl" /></span>
                  <span class="col grow" style="min-width:0">
                    <span class="row" style="gap:6px"><VIcon :name="e.dir" :size="18" :color="CLR[e.dir]" /><span class="n17">₹ {{ fmt(e.amt) }}</span><VTag :tone="e.ok ? 'success' : 'neutral'">{{ e.ok ? t('申诉成功') : t('申诉失败') }}</VTag><span class="grow" /><VIcon name="chevron-right" :size="16" color="#9EA4AC" /></span>
                    <span class="row" style="gap:4px;margin-top:2px"><span class="t12 c2 ellipsis">{{ t(...e.sub) }}</span><CopyNo v-if="e.no" :no="e.no" /></span>
                  </span>
                </div>
              </template>
            </template>
          </div>
        </template>
      </template>

      <!-- ⑨-4 还没有申诉记录 -->
      <div v-else class="none col">
        <span class="n-ic"><VIcon name="appeal" :size="26" color="#6B727C" /></span>
        <span class="t16b">{{ t('还没有申诉记录') }}</span>
        <span class="t12 c3 center">{{ t('买入订单确认超时时，可以在订单详情里发起申诉') }}</span>
      </div>
    </div>

    <!-- ⑨-10 申诉有结果 · 站内信推送（点横幅进详情） -->
    <Transition name="drop">
      <button v-if="push" class="push col" @click="push = false; $router.push('/main/appeal/detail?s=buyOk')">
        <span class="row t12 c2" style="gap:6px"><span class="ar n12">AR</span><b class="t12m">AR Wallet</b><span class="grow" /><span class="c3">{{ t('现在') }}</span></span>
        <span class="t14m">{{ t('交易 · 申诉结果通知') }}</span>
        <span class="t12 c2 ellipsis">{{ t('你买入 ₹ {n} 的申诉已处理：申诉成功，ARB 已到账。', '16,000') }}</span>
      </button>
    </Transition>

    <!-- ⑨-13 重连 OTP（同 001 ①j，买入写付款账户） -->
    <OtpConnectSheet :show="sheet === 'reOtp'" :title="t('重连 OTP 付款账户')" :desc="t('这笔申诉（₹ {n}）的付款账户 {upi}（PhonePe · OTP）已断开，验证后客服继续处理申诉。验证码已发送到 {phone}，填满 {n} 位自动重连。', fmt(cur?.amt || 5000), 'rahul.k@ybl', '+91 98****3210', 6)" :init="otpInit" :init-left="48" @close="sheet = ''" @done="reconnected" />

    <!-- ⑨-14 重连 APP（12-17 统一用 AppConnectSheet，去掉 5 秒自动打开） -->
    <AppConnectSheet :show="sheet === 'reApp'" role="pay" @close="sheet = ''" @done="reconnected" />
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRoute } from 'vue-router'
import StatusBar from '@/components/v11/StatusBar.vue'
import NavBar from '@/components/v11/NavBar.vue'
import CopyNo from '@/components/v11/CopyNo.vue'
import VIcon from '@/components/v11/VIcon.vue'
import VButton from '@/components/v11/VButton.vue'
import AppConnectSheet from '@/components/v11/AppConnectSheet.vue'
import VTag from '@/components/v11/VTag.vue'
import OtpConnectSheet from '@/components/v11/OtpConnectSheet.vue'
import { ONGOING, ENDED, type Ongoing } from '@/mock/appeal'
import { t } from '@/proto/i18n'
import { nav, toast } from '@/proto/store'

const s = (useRoute().query.s as string) || 'all'
const fmt = (n: number) => n.toLocaleString('en-US')
const TABS = ['全部', '买入', '卖出']
const tab = ref(s === 'sell' ? '卖出' : s === 'buy' ? '买入' : '全部')
const ongoing = reactive<Ongoing[]>(s === 'empty' || s === 'endedOnly' ? [] : ONGOING.map((a) => (s === 'noAcc' && a.id === 'a1' ? { ...a, act: 'connect' as const, reason: '材料已提交，还没连接付款账户', icon: 'link' } : { ...a })))
const edAll0 = s === 'empty' ? [] : ENDED
const nBuy = computed(() => ongoing.filter((a) => a.dir === 'buy').length)
const off = (a: Ongoing) => a.act === 'reOtp' || a.act === 'reApp'
const nOff = computed(() => ongoing.filter(off).length)
const CLR = { buy: '#FFC40B', sell: '#17A05A' }
const by = <T extends { dir: string }>(l: T[], k: string) => (k === '全部' ? l : l.filter((x) => x.dir === (k === '买入' ? 'buy' : 'sell')))
const cnt = (k: string) => by(ongoing, k).length // 分段上的角标 = 进行中的笔数
const og = computed(() => by(ongoing, tab.value))
const edAll = computed(() => by(edAll0, tab.value))
const months = computed(() => [...new Set(edAll.value.map((e) => e.ym))].map((ym) => ({ ym, rows: edAll.value.filter((e) => e.ym === ym) })))
const open = reactive<Record<string, boolean>>({})
const isOpen = (ym: string, i: number) => open[ym] ?? i === 0

const sheet = ref('')
const cur = ref<Ongoing | null>(null)
// 重连成功 → 卡片回到「已提交申诉，客服处理中」+ 重新提交材料
const reconnected = () => {
  sheet.value = ''; toast(t('连接成功'))
  if (cur.value) Object.assign(cur.value, { reason: '客服处理中，可补充材料', icon: 'appeal', act: 'resubmit' })
}
const otpInit = ref('')

const push = ref(s === 'push')
if (s === 'push') setTimeout(() => (push.value = false), 6000)
if (s === 'submitted') setTimeout(() => toast(t('材料已提交，客服会重新核对')), 300)
if (!nav.back && /^reOtp(SendFail|Err|Exp|VerFail)$/.test(s)) { cur.value = ongoing.find((a) => a.act === 'reOtp')!; sheet.value = 'reOtp' }
if (!nav.back && s === 'reOtp') { cur.value = ongoing.find((a) => a.act === 'reOtp')!; otpInit.value = '4829'; sheet.value = 'reOtp' }
if (!nav.back && s.startsWith('reApp')) { cur.value = ongoing.find((a) => a.act === 'reApp')!; sheet.value = 'reApp' }
</script>

<style scoped>
.page { min-height: 100vh; display: flex; flex-direction: column; }
.content { padding: 8px 16px 32px; gap: 16px; flex: 1; }
.hero { position: relative; overflow: hidden; padding: 18px 20px 16px; gap: 14px; border-radius: 20px; background: radial-gradient(160px 120px at 0 0, rgba(255, 196, 11, .16), transparent) var(--bg-hero); }
.h-ic { width: 48px; height: 48px; border-radius: 24px; background: var(--bg-hero-raised); display: flex; align-items: center; justify-content: center; flex: none; }
.off { height: 28px; padding: 0 10px; gap: 4px; border-radius: 999px; background: var(--danger); color: #fff; flex: none; white-space: nowrap; }
.tile { flex: 1; height: 44px; padding: 0 14px; gap: 8px; border-radius: 12px; background: var(--bg-hero-raised); min-width: 0; }
/* 以下和 005 订单列表一致 */
.seg { height: 48px; padding: 4px; gap: 4px; border-radius: 999px; background: #fff; }
.seg-i { flex: 1; height: 40px; border-radius: 999px; color: var(--text-secondary); justify-content: center; gap: 6px; }
.seg-i.on { background: var(--brand); color: var(--text-primary); }
.seg-i.on.sell { background: var(--sell); color: #fff; }
.bd { display: inline-flex; align-items: center; justify-content: center; min-width: 18px; height: 18px; padding: 0 5px; border-radius: 9px; background: var(--danger); color: #fff; font-size: 11px; line-height: 1; font-weight: 500; font-variant-numeric: tabular-nums; flex: none; }
.hr { height: 1px; background: var(--border); }
.orow { padding: 12px 16px; gap: 8px; width: 100%; }
.chip { min-height: 32px; padding: 6px 10px; gap: 6px; border-radius: 12px; min-width: 0; }
.chip.red { background: var(--danger-tint); color: var(--danger); }
.chip.yellow { background: var(--pending-tint); color: var(--pending); }
.ellipsis2 { overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; line-height: 16px; }
.his { overflow: hidden; }
.dg { height: 44px; padding: 0 16px; gap: 8px; text-align: left; width: 100%; }
.dg.open { background: var(--bg-subtle); }
.hr2 { cursor: pointer; padding: 10px 16px; gap: 10px; width: 100%; align-items: flex-start; }
.tm { width: 36px; flex: none; padding-top: 3px; }
.tl { width: 10px; align-self: stretch; align-items: center; padding-top: 7px; flex: none; }
.dt { width: 8px; height: 8px; border-radius: 4px; flex: none; }
.dt.ok { background: var(--success); } .dt.bad { background: var(--danger); }
.vl { width: 1px; flex: 1; background: var(--border); margin: 4px 0 -16px; }
.none { padding: 120px 16px 0; gap: 12px; align-items: center; }
.n-ic { width: 56px; height: 56px; border-radius: 28px; background: var(--bg-subtle); display: flex; align-items: center; justify-content: center; margin-bottom: 8px; }
.push { position: fixed; left: 8px; right: 8px; top: 30px; z-index: 60; padding: 14px; gap: 4px; border-radius: 20px; background: rgba(255, 255, 255, .96); box-shadow: var(--shadow-float); text-align: left; max-width: 374px; margin: 0 auto; }
.ar { width: 20px; height: 20px; border-radius: 6px; background: var(--brand); color: var(--text-primary); font-weight: 500; font-size: 11px; display: flex; align-items: center; justify-content: center; }
.drop-enter-active, .drop-leave-active { transition: transform .3s, opacity .3s; } .drop-enter-from, .drop-leave-to { transform: translateY(-120%); opacity: 0; }
</style>
