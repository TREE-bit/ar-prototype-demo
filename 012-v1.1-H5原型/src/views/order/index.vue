<!-- 005 我的订单（Figma 005 ④ / ④b / ④c / ④c-2 / ④c-3 / ④d / 空状态）。/order?s=
     buy ④ 我买入的（当天展开）/ buyYday ④b 点「11-28 周六」展开 / buyEmpty 还没有买入订单
     12-11：status ④f 订单状态筛选 / date ④e 选择日期月历
     sell ④c-4 我卖出的（12-11 #11 改回按母单）/ sellMore ④c-6 上滑加载更多天 / autoRe 进「我卖出的」自动弹重连（同 001 ①u）/ reOtp ④c-2 重连 OTP / reApp ④c-3 重连 APP / resell / resellApp 点「重新卖出」：先重连再重新卖出 / unfreeze ④d OTP 解冻 / sellEmpty 还没有卖出订单
     12-16：买入 = 需要你处理（没结束的都在这里）→ 历史（没结束的也列出来，只显示状态）；卖出 = 进行中母单 → 历史母单。冻结提醒条弃用，卖单行上用「冻结」标签。点买入行进 /order/detail（④g），点卖单进 /sell/details
     12-16 16:44：状态标签都紧跟在金额后面（和首页、卖单行一致），右侧只放按钮和箭头 -->
<template>
  <div class="page">
    <StatusBar />
    <div class="hd row"><span class="t20b grow">{{ t('我的订单') }}</span><button v-if="proto.end !== 'app'" class="circle" @click="toast(t('已刷新'))"><VIcon name="refresh" :size="18" /></button></div>
    <div class="content col">
      <div class="seg row">
        <button class="seg-i t14m row" :class="{ on: tab === 'buy' }" @click="setTab('buy')">{{ t('我买入的') }}<span v-if="!empty" class="bd n12">{{ todo.length }}</span></button>
        <button class="seg-i t14m row" :class="{ 'on sell': tab === 'sell' }" @click="setTab('sell')">{{ t('我卖出的') }}<span v-if="!empty" class="bd n12">{{ sellList.length }}</span></button>
      </div>

      <StateView v-if="empty" :title="tab === 'buy' ? t('还没有买入订单') : t('还没有卖出订单')" :desc="tab === 'buy' ? t('买入 ARB 后，订单会显示在这里') : t('卖出 ARB 后，订单会显示在这里')"
        :btn="tab === 'buy' ? t('去买入') : t('去卖出')" @action="$router.push(tab === 'buy' ? '/home/buy' : '/sell')" />

      <template v-else>
        <!-- 12-11 二次确认 #11：我卖出的改回按母单展示（跟线上，Figma ④c-4 905:18901） -->
        <template v-if="tab === 'sell'">
          <span class="t16b">{{ t('进行中 {n}', sellList.length) }}</span>
          <div class="col" style="gap:12px">
            <div v-for="o in sellList" :key="o.id" class="card"><SellRow icon :o="o" @open="openMom(o)" @act="rowAct(o)" /></div>
          </div>
          <div class="row"><span class="t16b grow">{{ t('历史') }}</span></div>
          <div class="row" style="gap:8px">
            <VChip :state="status !== '全部' ? 'ink' : 'off'" @click="sheet = 'status'">{{ status === '全部' ? t('全部状态') : t(status) }} ▾</VChip>
            <VChip :state="date ? 'ink' : 'off'" @click="sheet = 'date'">{{ date || t('选择日期') }} ▾</VChip>
          </div>
          <div class="card col his">
            <div class="dg row open"><VIcon name="calendar" :size="16" color="#6B727C" /><span class="t14m">{{ t('今天 · {n}-{n}', 11, 29) }}</span><span class="t12 c3">{{ t('{n} 笔', sellHistory.length) }}</span><span class="grow" /></div>
            <!-- 12-16：已完成 / 部分成功 / 失败的母单都能进详情（里面可能有冻结的子单） -->
            <SellRow v-for="o in sellHistory" icon :key="o.id" :o="o" @open="openMom(o)" />
            <!-- ④c-6 更早的日期：上滑到底加载，不做「收起」 -->
            <template v-for="d in more ? sellHistoryMore : []" :key="d.key">
              <div class="dg row open"><VIcon name="calendar" :size="16" color="#6B727C" /><span class="t14m">{{ t(...d.label) }}</span><span class="t12 c3">{{ t('{n} 笔', d.rows.length) }}</span><span class="grow" /></div>
              <SellRow v-for="o in d.rows" icon :key="o.id" :o="o" @open="openMom(o)" />
            </template>
          </div>
          <span class="t12 c3 center">{{ t('点卖单进卖出详情 · 更早的日期上滑加载') }}</span>
        </template>
        <template v-else>
        <span class="t16b">{{ t('需要你处理 {n}', todo.length) }}</span>
        <div class="card col">
          <template v-for="(o, i) in todo" :key="i">
            <div v-if="i" class="hr" />
            <div class="orow col">
              <button class="row" style="gap:8px;text-align:left" @click="$router.push(o.to)">
                <span class="col grow" style="gap:2px;min-width:0"><span class="row" style="gap:6px"><VIcon name="buy" :size="18" color="#FFC40B" /><span class="n17">₹ {{ o.amt }}</span><VTag :tone="TONE[o.tag]">{{ t(o.tag) }}</VTag></span><span class="t12 c2 ellipsis">{{ t(...o.sub) }}</span></span>
                <VIcon name="chevron-right" :size="16" color="#9EA4AC" />
              </button>
              <div v-if="o.act || o.chip" class="row" style="gap:8px">
                <span v-if="o.cd !== undefined" class="chip red row grow"><VIcon name="hourglass" :size="14" /><span class="t12 grow">{{ t('收银台剩余') }}</span><span class="n14">{{ mmss }}</span></span>
                <span v-else-if="o.chip" class="chip row grow" :class="o.chip[0]"><VIcon :name="o.chip[1]" :size="14" /><span class="t12 grow ellipsis2">{{ t(o.chip[2]) }}</span></span>
                <VButton v-if="o.act" :variant="o.act[1]" size="S" @click="act(o.act[2])">{{ t(o.act[0]) }}</VButton>
              </div>
            </div>
          </template>
        </div>

        <div class="row"><span class="t16b grow">{{ t('历史订单') }}</span></div>
        <!-- 12-11（G #7、I #22）：状态筛选 + 选择日期（月历） -->
        <div class="row" style="gap:8px">
          <VChip :state="status !== '全部' ? 'ink' : 'off'" @click="sheet = 'status'">{{ status === '全部' ? t('全部状态') : t(status) }} ▾</VChip>
          <VChip :state="date ? 'ink' : 'off'" @click="sheet = 'date'">{{ date || t('选择日期') }} ▾</VChip>
        </div>
        <div class="card col his">
          <template v-for="(d, di) in his" :key="d.key">
            <div v-if="di" class="hr" />
            <button class="dg row" :class="{ open: open[tab + d.key] }" @click="open[tab + d.key] = !open[tab + d.key]">
              <VIcon name="calendar" :size="16" color="#6B727C" /><span class="t14m">{{ t(...d.label) }}</span><span class="t12 c3">{{ t('{n} 笔', d.n) }}</span><span class="grow" />
              <span v-if="open[tab + d.key]" class="row t12 c3" style="gap:2px">{{ t('收起') }}<VIcon name="chevron-up" :size="14" /></span>
              <span v-else class="row t12m cbt" style="gap:2px">{{ t('点击展开') }}<VIcon name="chevron-down" :size="14" /></span>
            </button>
            <template v-if="open[tab + d.key]">
              <!-- 没结束的订单只显示状态（操作在上面「需要你处理」）；失败且后端返回能申诉（canSubmitAppeal）→ 多一行「发起申诉」，不能申诉的只有标签；提交后还是「失败」，多一行「申诉中」（12-17） -->
              <div v-for="(r, ri) in d.rows" :key="ri" class="hr2 row" role="button" @click="$router.push(r.to)">
                <span class="n12 c2 tm">{{ r.tm }}</span>
                <span class="tl col"><i class="dt" :class="DOT[r.tag] || 'ing'" /><i v-if="ri < d.rows.length - 1" class="vl" /></span>
                <span class="col grow" style="min-width:0">
                  <span class="row" style="gap:6px"><VIcon name="buy" :size="18" color="#FFC40B" /><span class="n17">₹ {{ r.amt }}</span><VTag :tone="TONE[r.tag]">{{ t(r.tag) }}</VTag><span class="grow" /><VIcon name="chevron-right" :size="16" color="#9EA4AC" /></span>
                  <span class="t12 c2 ellipsis" style="text-align:left;margin-top:2px">{{ t(...r.sub) }}</span>
                  <span v-if="r.appealing" class="row" style="margin-top:8px"><span class="chip yellow row grow"><span class="t12 grow ellipsis2" style="text-align:left">{{ t('申诉中，客服核实后更新结果') }}</span></span></span>
                  <!-- B11（12-19 同线上）：已完成 / 手动完成 + 人工卖出订单 + 3 个月内（后端 paymentVoucherButton）→ 上传付款凭证，审核通过额外奖励（金额后台配） -->
                  <span v-else-if="r.voucher === 1" class="row" style="gap:8px;margin-top:8px"><span class="chip yellow row grow"><span class="t12 grow ellipsis2" style="text-align:left">{{ t('上传付款凭证，再得 {n} ARB', 20) }}</span></span><VButton variant="secondary" size="S" @click.stop="voucherUp(r)">{{ t('上传凭证') }}</VButton></span>
                  <span v-else-if="r.voucher === 2" class="row" style="gap:8px;margin-top:8px"><span class="chip gray row grow"><span class="t12 grow ellipsis2" style="text-align:left">{{ t('凭证已上传，审核中') }}</span></span><VButton variant="disabled" size="S">{{ t('已上传') }}</VButton></span>
                  <span v-else-if="r.appeal" class="row" style="gap:8px;margin-top:8px"><span class="chip gray row grow"><span class="t12 grow ellipsis2" style="text-align:left">{{ t('付了款没到账？可申诉') }}</span></span><VButton variant="secondary" size="S" @click.stop="histAppeal(r.to)">{{ t('发起申诉') }}</VButton></span>
                </span>
              </div>
            </template>
          </template>
        </div>
        <span class="t12 c3 center">{{ t('更早的日期上滑加载 · 也可以点「选择日期」直接跳转') }}</span>
        </template>
      </template>
    </div>
    <TabBar active="order" />

    <OtpConnectSheet :show="sheet === 'reOtp'" :desc="otpText(actRow?.upi || '98****1234@paytm', otpPhone(actRow?.upi), unsent ? 'unsent' : 'sent')" :init="s === 'reOtp' ? '4829' : ''" :init-left="48" :unsent="unsent" @sent="unsent = false" @close="sheet = ''" @done="rowDone" />
    <AppConnectSheet :show="sheet === 'reApp'" :upi="actRow?.upi" @close="sheet = ''" @done="rowDone" />

    <!-- ④d OTP 解冻（本页弹层） -->
    <ChipPickSheet :show="sheet === 'status'" :title="t('订单状态')" :options="STATUS" :value="status" :tip="tab === 'sell' ? t('选了状态后，「进行中」分组照常显示') : t('选了状态后，「需要你处理」分组照常显示')" @close="sheet = ''" @confirm="status = $event; sheet = ''" />
    <CalendarSheet :show="sheet === 'date'" :title="t('选择日期')" @close="sheet = ''" @confirm="date = $event || ''; sheet = ''" />
    <BottomSheet :show="sheet === 'unfreeze'" handle :closable="false" :mask-close="false" pad="10px 0 0" :gap="0" @close="sheet = ''">
      <div class="col" style="padding:0 16px 12px;gap:12px">
        <div class="row"><span class="col grow" style="gap:2px"><span class="t16b">{{ t('OTP 解冻') }}</span><span class="t12 c2">{{ t('子单 ₹ {n} · {id}', '8,000', 'MS2563024152619') }}</span></span><button @click="sheet = ''"><VIcon name="close" :size="20" color="#9EA4AC" /></button></div>
        <div class="acc row"><BankIcon name="phonepe" :size="28" /><span class="t14m grow">rahul.k@ybl</span><VProtocol type="OTP" /></div>
        <span class="t14 c2">{{ t('验证码已发送到这个收款账户绑定的手机 {n}****{n}，验证通过后解冻。', 98, 1234) }}</span>
        <OtpInput :value="code" :error="!!codeErr && codeErr.red" />
        <span v-if="codeErr" class="row t12 cdanger" style="gap:4px"><VIcon name="alert" :size="14" />{{ t(codeErr.text) }}</span>
        <span class="row t12 c3" style="gap:4px">{{ t('没收到短信？') }}<button v-if="codeErr && codeErr.resend" class="t12m cbt" @click="code = ''; codeErr = null; toast(t('验证码已重新发送'))">{{ t('重新发送') }}</button><span v-else class="t12m">{{ t('重新发送（{n}s）', 52) }}</span></span>
        <VButton block glow :variant="code.length === 6 ? 'primary' : 'disabled'" @click="unfreeze">{{ t('验证并解冻') }}</VButton>
      </div>
      <NumKeypad @key="codeErr && (code = ''); code.length < 6 && (code += $event); codeErr = null" @del="code = code.slice(0, -1); codeErr = null" />
    </BottomSheet>
  </div>
</template>

<script setup lang="ts">
import { computed, onUnmounted, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import StatusBar from '@/components/v11/StatusBar.vue'
import VIcon from '@/components/v11/VIcon.vue'
import VTag from '@/components/v11/VTag.vue'
import VButton from '@/components/v11/VButton.vue'
import StateView from '@/components/v11/StateView.vue'
import VProtocol from '@/components/v11/VProtocol.vue'
import BankIcon from '@/components/v11/BankIcon.vue'
import TabBar from '@/components/v11/TabBar.vue'
import BottomSheet from '@/components/v11/BottomSheet.vue'
import OtpInput from '@/components/v11/OtpInput.vue'
import NumKeypad from '@/components/v11/NumKeypad.vue'
import { otpFail, type OtpFail } from '@/proto/otpErr'
import OtpConnectSheet from '@/components/v11/OtpConnectSheet.vue'
import AppConnectSheet from '@/components/v11/AppConnectSheet.vue'
import VChip from '@/components/v11/VChip.vue'
import ChipPickSheet from '@/components/v11/ChipPickSheet.vue'
import CalendarSheet from '@/components/v11/CalendarSheet.vue'
import { BUY_TODO, BUY_HIS } from '@/mock/orders'
import { sellRows, reconnected, isResell, sellHistory, sellHistoryMore, type SellMom } from '@/mock/sell'
import SellRow from '@/components/v11/SellRow.vue'
import { t } from '@/proto/i18n'
import { otpPhone, otpText } from '@/proto/otpText'
import { goVia, nav, proto, toast } from '@/proto/store'
// B11 上传付款凭证（原型：点了直接当作已上传）
const voucherUp = (r: { voucher?: 1 | 2 }) => { r.voucher = 2; toast(t('凭证已上传，审核中')) }
// ④g-10b 失败单列表直接「发起申诉」（12-12 P25：列表和详情都有申诉入口）
// 12-16（K1-112）：点了进统一申诉页，不再直接提交；后端返回能申诉（canSubmitAppeal）才显示按钮
// 12-17：先进这笔订单的详情再开申诉页，返回先到详情
const histAppeal = (to: string) => goVia(router, `${to}|/order/appeal?from=fail&${to.slice(to.indexOf('amt='))}`)

const s = (useRoute().query.s as string) || 'buy'
const router = useRouter()
const tab = ref<'buy' | 'sell'>(['sell', 'sellMore', 'reOtp', 'reApp', 'sellEmpty', 'autoRe', 'sellStatus', 'resell', 'resellApp', 'reOtpSendFail', 'reOtpErr', 'reOtpExp', 'reOtpVerFail', 'reAppNo', 'reAppFail', 'reAppInstall'].includes(s) ? 'sell' : 'buy')
// 12-16：栏目记在地址里，从卖出详情返回时停在「我卖出的」
const setTab = (k: 'buy' | 'sell') => { if (k !== tab.value) router.replace('/order?s=' + k) }
const openMom = (o: SellMom) => router.push('/sell/details?s=' + o.detail)
const empty = s === 'buyEmpty' || s === 'sellEmpty'
const todo = computed(() => BUY_TODO)
const his = computed(() => BUY_HIS)
const open = reactive<Record<string, boolean>>({ 'buy11-29': true, 'sell11-29': true, 'buy11-28': s === 'buyYday' })
const TONE: Record<string, 'info' | 'danger' | 'pending' | 'success' | 'neutral'> = { '确认中': 'info', '确认超时': 'danger', '申诉中': 'pending', '待支付': 'pending', '已完成': 'success', '支付超时': 'neutral', '取消': 'neutral', '失败': 'neutral' }
const DOT: Record<string, string> = { '已完成': 'ok', '支付超时': 'bad', '失败': 'bad', '取消': 'bad' }
// 收银台倒计时
const left = ref(272); const timer = window.setInterval(() => { if (left.value > 0) left.value-- }, 1000)
onUnmounted(() => clearInterval(timer))
const mmss = computed(() => `${String(Math.floor(left.value / 60)).padStart(2, '0')}:${String(left.value % 60).padStart(2, '0')}`)

// 我卖出的：滑到页面底部加载更早的日期
const more = ref(s === 'sellMore')
const onScroll = () => { if (tab.value === 'sell' && !more.value && window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) more.value = true }
window.addEventListener('scroll', onScroll, { passive: true })
onUnmounted(() => window.removeEventListener('scroll', onScroll))

const sheet = ref(nav.back ? '' : /^reApp(No|Fail|Install)$/.test(s) ? 'reApp' : ['reOtp', 'reApp', 'status', 'date'].includes(s) ? s : s === 'sellStatus' ? 'status' : ['reOtpSendFail', 'reOtpErr', 'reOtpExp', 'reOtpVerFail'].includes(s) ? 'reOtp' : '')
// 12-12 O14：我卖出的按母单状态筛
const STATUS_BUY = ['全部', '待支付', '确认中', '确认超时', '申诉中', '已完成', '已取消', '支付超时', '失败']
const STATUS_SELL = ['全部', '匹配中', '匹配超时', '超时待完结', '已完成', '部分成功', '失败']
const STATUS = computed(() => (tab.value === 'sell' ? STATUS_SELL : STATUS_BUY))
const status = ref(s === 'status' ? '确认中' : s === 'sellStatus' ? '部分成功' : '全部'); const date = ref('')
const sellList = reactive(sellRows(s === 'resellApp'))
// 卖单行操作：一次只有 1 个按钮（mock/sell.ts sellAct）；「重新卖出」和「重连」都先按协议连接收款账户（12-16 23:10）
const actRow = ref<SellMom>()
const rowAct = (o: SellMom) => { actRow.value = o; unsent.value = false; sheet.value = o.off === 'OTP' ? 'reOtp' : 'reApp' }
// 进「我卖出的」发现进行中的卖单断连，自动弹第一笔，不自动发短信（12-17 13:35 恢复）
const unsent = ref(false)
const rowDone = () => { sheet.value = ''; toast(t(reconnected(actRow.value))) }
if (!nav.back && (s === 'resell' || s === 'resellApp')) rowAct(sellList.find((o) => isResell(o))!)
if (!nav.back && s === 'autoRe') { rowAct(sellList.find((o) => o.off)!); unsent.value = true }
const act = (a: string) => {
  if (a.startsWith('/')) goVia(router, a)
  else { if (a === 'unfreeze') { code.value = ''; codeErr.value = null } sheet.value = a }
}
// OTP 解冻：000000 演示错误
const code = ref(s === 'unfreeze' ? '705' : ''); const codeErr = ref<OtpFail | null>(null)
const unfreeze = () => {
  if (code.value.length < 6) return
  codeErr.value = otpFail(code.value); if (codeErr.value) return
  sheet.value = ''; toast(t('已提交解冻，系统复核中')) // 12-11（J #9）：解冻成功显示「复核中」
}
</script>

<style scoped>
.page { min-height: 100vh; display: flex; flex-direction: column; }
.hd { height: 52px; padding: 0 16px; }
.circle { width: 36px; height: 36px; border-radius: 999px; background: #fff; box-shadow: inset 0 0 0 1px var(--border); display: flex; align-items: center; justify-content: center; }
.content { padding: 8px 16px 16px; gap: 16px; flex: 1; }
.seg { height: 48px; padding: 4px; gap: 4px; border-radius: 999px; background: #fff; }
.seg-i { flex: 1; height: 40px; border-radius: 999px; color: var(--text-secondary); justify-content: center; gap: 6px; }
.seg-i.on { background: var(--brand); color: var(--text-primary); }
.seg-i.on.sell { background: var(--sell); color: #fff; }
.bd { display: inline-flex; align-items: center; justify-content: center; min-width: 18px; height: 18px; padding: 0 5px; border-radius: 9px; background: var(--danger); color: #fff; font-size: 11px; line-height: 1; font-weight: 500; font-variant-numeric: tabular-nums; flex: none; }
.mt { padding: 12px 16px; gap: 12px; border-radius: 16px; background: var(--bg-subtle); }
.mt-ic { width: 40px; height: 40px; border-radius: 20px; background: #fff; display: flex; align-items: center; justify-content: center; flex: none; }
.hr { height: 1px; background: var(--border); }
.orow { padding: 12px 16px; gap: 8px; width: 100%; }
.chip { min-height: 32px; padding: 6px 10px; gap: 6px; border-radius: 12px; background: var(--bg-subtle); color: var(--text-secondary); min-width: 0; }
.chip.red { background: var(--danger-tint); color: var(--danger); }
.chip.yellow { background: var(--pending-tint); color: var(--pending); }
.ellipsis2 { overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; line-height: 16px; }
.his { overflow: hidden; }
.dg { height: 44px; padding: 0 16px; gap: 8px; text-align: left; width: 100%; }
.dg.open { background: var(--bg-subtle); }
.hr2 { cursor: pointer; padding: 10px 16px; gap: 10px; width: 100%; align-items: flex-start; }
.tm { width: 36px; flex: none; padding-top: 3px; }
.tl { width: 10px; align-self: stretch; align-items: center; padding-top: 7px; flex: none; }
.dt { width: 8px; height: 8px; border-radius: 4px; background: var(--border); flex: none; }
.dt.ing { background: var(--info); } .dt.ok { background: var(--success); } .dt.bad { background: var(--danger); }
.vl { width: 1px; flex: 1; background: var(--border); margin: 4px 0 -16px; }
.none { padding: 48px 16px 32px; gap: 8px; align-items: center; margin-top: 8px; }
.n-ic { width: 56px; height: 56px; border-radius: 28px; background: var(--brand-tint-strong); display: flex; align-items: center; justify-content: center; margin-bottom: 4px; }
.acc { padding: 10px 12px; gap: 10px; border-radius: 12px; background: var(--bg-subtle); }
</style>
