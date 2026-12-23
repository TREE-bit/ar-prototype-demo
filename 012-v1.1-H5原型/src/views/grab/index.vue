<!-- 022 智能抢单（Figma 022，方案 B：白底 + 顶部浅金渐变）。路由 /grab?s=
     matching ⑯-4 匹配中 / cancelAsk ⑯-5 取消匹配确认 / cancelBusy 正在下单，暂时取消不了（12-22） / matched ⑯-6 匹配成功·待支付 / noMatch ⑯-7 这一轮没匹配到 / cancelOrder ⑯-10（从 ⑯-6 取消订单）
     抢单前的画面（⑯-1a / ⑯-1 抢单弹层、⑯-2 选付款账户、⑯-3 APP 未登录、⑯-11 其他钱包、⑯-9 进行中订单已到上限）在 002 买入页 -->
<template>
  <div class="page">
    <div class="bg-glow" />
    <StatusBar />
    <NavBar type="sub" :title="t('智能抢单')" @back="$router.back()" @refresh="toast(t('已刷新'))" @close="go('/home')" />

    <div class="content col">
      <!-- 抢单条件卡 -->
      <div v-if="step !== 'matched'" class="wc cond col">
        <div class="row" style="gap:8px"><span class="t12 c2 grow ellipsis">{{ t(`${run.ch} · 智能抢单`) }}</span><span class="t12m cbt nowrap">{{ t('买入奖励 最高 +{n}%', rate) }}</span></div>
        <span class="n22">₹ {{ fmt(2000) }} – {{ fmt(10000) }}</span>
        <!-- 12-16 晚：去掉「修改 ›」，匹配中不能换付款银行；要换先取消匹配 -->
        <span class="t12 c2 ellipsis">{{ t('收款方式 {code} · 付款账户 {name}', run.ch === 'BANK' ? 'BANK' : 'UPI', PAY) }}</span>
      </div>

      <!-- ⑯-4 匹配中 -->
      <template v-if="step === 'matching'">
        <div class="anim col">
          <div class="halo"><div class="halo2"><div class="coin col"><img :src="arcoin" class="coin-a" alt="" /><span class="coin-t">{{ t('匹配中') }}</span></div></div></div>
          <span class="t12 c2">{{ t('已用时 {n}', mmss(used)) }}</span>
        </div>
        <div class="wc steps col">
          <div v-for="(st, i) in STEPS" :key="st" class="row" style="gap:10px">
            <span class="sd" :class="i < cur ? 'done' : i === cur ? 'cur' : ''"><VIcon v-if="i !== cur" name="check" :size="12" :color="i < cur ? '#fff' : '#C9CDD2'" /></span>
            <span class="t14" :class="{ c3: i > cur, t14m: i === cur }">{{ t(st) }}</span>
          </div>
        </div>
        <span class="t12 c3 center">{{ t('一般 {n} 秒内能匹配到，可以先离开这个页面', 20) }}</span>
      </template>

      <!-- ⑯-6 匹配成功 · 待支付 -->
      <template v-if="step === 'matched'">
        <div class="wc ok col">
          <span class="ok-ic"><VIcon name="check-circle" :size="26" color="#17A05A" /></span>
          <span class="t20b">{{ t('匹配成功，待支付') }}</span>
          <span class="t14 c2">{{ t('已为你匹配到最佳订单') }}</span>
        </div>
        <div class="wc info col">
          <div class="row"><span class="t12 c3 grow">{{ t('本笔应付金额') }}</span><span class="rw t12m">{{ t('奖励 +{n} ARB', 25 * rate) }}</span></div>
          <div class="row" style="align-items:flex-end;gap:8px">
            <span class="n30 grow">₹ {{ fmt(2500) }}</span>
            <span class="col" style="align-items:flex-end"><span class="t12 c2">{{ t('剩余付款时间') }}</span><span class="n17 cdanger">{{ mmss(payLeft) }}</span></span>
          </div>
          <div class="hr" />
          <div v-for="f in INFO" :key="f.k" class="row" style="gap:8px"><span class="t12 c3 grow nowrap">{{ t(f.k) }}</span><span class="t14m ellipsis">{{ f.v }}</span></div>
        </div>
      </template>

      <!-- ⑯-7 这一轮没匹配到 -->
      <div v-if="step === 'noMatch'" class="col nm">
        <div class="mag"><img :src="arcoin" class="mag-a" alt="" /><span class="mag-h" /><VIcon name="spark" :size="16" color="#FFC40B" class="sp1" /><VIcon name="spark" :size="10" color="#FFC40B" class="sp2" /></div>
        <span class="t20b">{{ t('这一轮没匹配到订单') }}</span>
        <span class="t14 c2 center">{{ t('已经匹配了多次，目前没有 ₹ {n} – {n} 的订单。可以再试一次，或者换个金额', fmt(2000), fmt(10000)) }}</span>
      </div>
    </div>

    <div class="bottom col">
      <VButton v-if="step === 'matching'" variant="secondary" block @click="sheet = 'ask'">{{ t('取消匹配') }}</VButton>
      <template v-if="step === 'matched'">
        <span class="t12 c3 center">{{ t('{n} 秒后自动进入收银台付款', auto) }}</span>
        <VButton block glow @click="toCashier()">{{ t('去支付 ₹ {n}', fmt(2500)) }}</VButton>
        <button class="t12m c2" style="height:24px" @click="sheet = 'cancel'">{{ t('取消订单') }}</button>
      </template>
      <template v-if="step === 'noMatch'">
        <div class="row" style="gap:10px">
          <VButton variant="secondary" style="width:112px" @click="grabRun.t0 = 0; go('/home/buy?s=grab')">{{ t('调整金额') }}</VButton>
          <VButton class="grow" glow @click="restart">{{ t('再次匹配') }}</VButton>
        </div>
        <button class="t12m cbt" style="height:24px" @click="grabRun.t0 = 0; go('/home/buy')">{{ t('返回挂单列表') }}</button>
      </template>
    </div>

    <!-- ⑯-5 取消匹配确认 -->
    <CenterDialog :show="sheet === 'ask'" @close="sheet = ''">
      <div class="col" style="gap:12px;align-items:center"><div class="t16b">{{ t('确定取消匹配？') }}</div><div class="t14 c2 center">{{ t('取消后会停止搜索，当前的匹配进度不保留') }}</div></div>
      <div class="row" style="gap:10px;align-self:stretch">
        <VButton variant="secondary" size="M" class="grow" @click="sheet = ''; grabRun.t0 = 0; go('/home/buy')">{{ t('确认取消') }}</VButton>
        <VButton size="M" class="grow" @click="sheet = ''">{{ t('继续匹配') }}</VButton>
      </div>
    </CenterDialog>

    <!-- ⑯-10 取消订单 · 选原因 -->
    <CancelBuySheet :show="sheet === 'cancel'" :amount="2500" @close="sheet = ''" @done="sheet = ''; grabRun.t0 = 0; toast(t('订单已取消')); go('/home/buy')" />
  </div>
</template>

<script setup lang="ts">
import { onUnmounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import StatusBar from '@/components/v11/StatusBar.vue'
import NavBar from '@/components/v11/NavBar.vue'
import VIcon from '@/components/v11/VIcon.vue'
import VButton from '@/components/v11/VButton.vue'
import CenterDialog from '@/components/v11/CenterDialog.vue'
import CancelBuySheet from '@/components/v11/CancelBuySheet.vue'
import arcoin from '@/assets/svg/arcoin.svg'
import { t } from '@/proto/i18n'
import { fmt } from '@/proto/fmt'
import { toast } from '@/proto/store'
import { cashierUrl, grabRun } from '@/proto/grab'
import { payAccs } from '@/mock/payAccs'
import { BANK_LIST } from '@/mock/collection'

const route = useRoute(); const router = useRouter()
const s = (route.query.s as string) || 'matching'
const go = (p: string) => router.push(p)
// 选的付款账户和栏目（从状态面板进来用示意值）
const run = route.query.s ? { ch: 'OTP-UPI' as const, acc: '', w: '' } : { ...grabRun }
const bname = (k: string) => BANK_LIST.find((b) => b.key === k)?.name || k
const sel = payAccs.find((a) => a.id === run.acc)
const PAY = sel ? `${bname(sel.bank)} · ${sel.upi}` : run.w ? bname(run.w) : 'MobiKwik · 98****4410@ikwik'
const rate = run.ch === 'BANK' ? 2 : 3
const STEPS = ['锁定金额范围', '正在搜索可用订单', '匹配最佳订单']
const INFO = [{ k: '完成后到账', v: `${fmt(2500)} + ${25 * rate} = ${fmt(2500 + 25 * rate)} ARB` }, { k: '收款方式', v: run.ch === 'BANK' ? t('银行卡') : 'UPI' }, { k: '付款账户', v: PAY }]
const mmss = (n: number) => `${String(Math.floor(n / 60)).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`

const step = ref<'matching' | 'matched' | 'noMatch'>(s === 'matched' || s === 'cancelOrder' ? 'matched' : s === 'noMatch' ? 'noMatch' : 'matching')
const sheet = ref(s === 'cancelAsk' ? 'ask' : s === 'cancelOrder' ? 'cancel' : '')
// 12-22 R05：确认取消时后端正好在下单（1206）→ 不取消，留在匹配页等结果
if (s === 'cancelBusy') toast(t('正在下单，请稍等结果'), false)
const used = ref(8); const cur = ref(1); const payLeft = ref(14 * 60 + 59); const auto = ref(3)
// 原型：匹配中 → 8 秒后匹配成功（状态面板停留的状态不自动跳）→ 3 秒后自动进收银台
const autoplay = !route.query.s || route.query.play === '1'
// 12-16（K1-307）：离开再回来，继续显示匹配进度或结果（不发站内通知）
if (!route.query.s) {
  if (route.query.play === '1' || !grabRun.t0) grabRun.t0 = Date.now()
  const sec = Math.floor((Date.now() - grabRun.t0) / 1000)
  used.value = sec; if (sec >= 6) cur.value = 2
  if (sec >= 12) { step.value = 'matched'; payLeft.value = Math.max(0, 15 * 60 - (sec - 12)) }
}
const timer = window.setInterval(() => {
  if (sheet.value) return
  if (step.value === 'matching') { used.value++; if (autoplay && used.value === 6) cur.value = 2; if (autoplay && used.value >= 12) step.value = 'matched' }
  else if (step.value === 'matched') { if (payLeft.value > 0) payLeft.value--; if (autoplay && --auto.value <= 0) toCashier(true) }
}, 1000)
onUnmounted(() => clearInterval(timer))
const toCashier = (auto = false) => { clearInterval(timer); grabRun.t0 = 0; router.replace(cashierUrl(run.ch, 2500, { acc: run.acc, w: run.w, auto })) }
const restart = () => { grabRun.t0 = Date.now(); step.value = 'matching'; used.value = 0; cur.value = 1; router.replace('/grab?play=1') }
</script>

<style scoped lang="scss">
.page { min-height: 100vh; display: flex; flex-direction: column; background: #fff; position: relative; }
.bg-glow { position: absolute; left: 0; right: 0; top: 0; height: 520px; background: linear-gradient(180deg, var(--brand-tint-strong), #fff); pointer-events: none; }
.page > :not(.bg-glow):not(.bottom) { position: relative; }
.content { padding: 8px 16px 24px; gap: 12px; flex: 1; }
.wc { background: #fff; border: 1px solid var(--border); border-radius: 16px; box-shadow: var(--shadow-card); }
.cond { border-radius: 20px; padding: 16px 18px; gap: 8px; }
.anim { height: 290px; align-items: center; justify-content: center; gap: 12px; }
.halo { width: 240px; height: 240px; border-radius: 50%; background: radial-gradient(circle, rgba(255, 196, 11, .14), rgba(255, 196, 11, .04) 70%); display: flex; align-items: center; justify-content: center; animation: pulse 2s ease-in-out infinite; }
.halo2 { width: 180px; height: 180px; border-radius: 50%; background: rgba(255, 196, 11, .12); display: flex; align-items: center; justify-content: center; }
.coin { width: 124px; height: 124px; border-radius: 50%; background: radial-gradient(circle at 35% 30%, #FFE27A, #FFC40B 55%, #E9A800); box-shadow: inset 0 0 0 5px rgba(255, 255, 255, .35), 0 8px 20px rgba(201, 151, 0, .35); align-items: center; justify-content: center; gap: 0; }
.coin-a { width: 64px; height: 50px; object-fit: cover; object-position: center 30%; opacity: .55; }
.coin-t { font-size: 16px; line-height: 24px; font-weight: 700; color: var(--brand-text-deep); }
@keyframes pulse { 50% { transform: scale(1.04); } }
.steps { padding: 16px; gap: 12px; }
.sd { width: 20px; height: 20px; border-radius: 10px; background: #fff; box-shadow: inset 0 0 0 1.5px #DADDE1; display: flex; align-items: center; justify-content: center; flex: none; }
.sd.done { background: var(--brand); box-shadow: none; }
.sd.cur { box-shadow: inset 0 0 0 3px var(--brand); animation: pulse 1.2s infinite; }
.ok { border-radius: 20px; padding: 20px 16px; gap: 8px; align-items: center; }
.ok-ic { width: 52px; height: 52px; border-radius: 26px; background: var(--brand-tint); display: flex; align-items: center; justify-content: center; }
.info { padding: 16px; gap: 12px; }
.rw { height: 20px; padding: 2px 8px; border-radius: 999px; background: var(--reward-tint); color: var(--reward); }
.hr { height: 1px; background: var(--border); }
.nowrap { white-space: nowrap; }
.nm { align-items: center; gap: 10px; padding: 40px 8px 0; }
.mag { position: relative; width: 120px; height: 120px; border-radius: 60px; background: radial-gradient(circle, #FFF6D8, #FFF1C2 70%); box-shadow: inset 0 0 0 1px rgba(226, 174, 18, .4), 0 8px 24px rgba(201, 151, 0, .18); margin-bottom: 14px; }
.mag-a { position: absolute; left: 26px; top: 24px; width: 56px; height: 56px; border-radius: 28px; object-fit: cover; box-shadow: 0 0 0 5px #E9B400, 0 0 0 7px #FFE27A; }
.mag-h { position: absolute; left: 76px; top: 78px; width: 30px; height: 9px; border-radius: 5px; background: linear-gradient(90deg, #E9B400 0 22%, #1F262F 22%); transform: rotate(45deg); transform-origin: left center; }
.sp1 { position: absolute; right: 18px; top: 18px; } .sp2 { position: absolute; right: 10px; top: 38px; }
.bottom { position: sticky; bottom: 0; background: #fff; border-top: 1px solid var(--border); padding: 12px 16px 28px; gap: 8px; z-index: 10; align-items: stretch; }
.bottom > button { align-self: center; }
.bottom > button.t12m { margin: -4px 0; }
</style>
