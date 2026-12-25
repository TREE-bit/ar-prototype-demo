<!-- 005 买入详情（④g）/ 卖出子单详情（④h），同一个模板。/order/detail?s=  ·  /order/sub?s=
     买入：g1 确认中·UPI 栏目 / g2 已连接 OTP / g3 确认超时·UPI 栏目 / g4 申诉中·已连接付款账户 / g4c 申诉中·还没连接 / g5 确认中·OTP-UPI / g5b 确认中·BANK / g6 确认中·OTP 断连 / g6c 重连 OTP / g6d 确认中·APP 断连（12-16：OTP-UPI / BANK 没有确认超时，g6b 变更 UPI 银行弃用）
           g1c / g1d OTP 确认到账弹层 / g4b 收银台 OTP 申诉 / g10c 失败 / g11 有支付凭证（12-17 去掉系统冻结备注）
           g7 已完成 / g8 支付超时 / g9 取消 / g10c 失败（12-22：只有这一种，不能申诉）
     子单：h1 待支付 / h2 确认中 / h3 确认中·OTP 断连 / h3b 确认中·APP 断连 / h4 确认超时 / h5 确认超时·OTP 断连 / h6 申诉中（买家发起）/ h7 失败·冻结 / h7b 失败·冻结（联系客服）/ h7k 失败·冻结（账户还连着，12-25）/ h12 解冻后复核中 / h12c 已扣除 / h12d 已解冻（12-25）
           h8 已完成 / h9 支付超时 / h10 取消 / h11 失败
     USDT 买入（023，/usdt/detail?s=&net=BEP20）：u4 确认中 / u5 已完成 / u6 购买失败 / u8 支付超时 / u9 人工审核 -->
<template>
  <div class="page">
    <StatusBar />
    <NavBar type="sub" :title="buy ? t('订单详情') : t('子单详情')" @back="$router.back()" @refresh="toast(t('已刷新'))" @close="$router.push(usdt ? '/usdt/recharge' : buy ? '/order' : '/order?s=sell')" />
    <div class="content col">
      <!-- 主卡（12-16 17:42）：票据样式 + 大号状态标签，和卖出母单的状态条区分开 -->
      <OrderTicket :type="buy ? 'buy' : 'sell'" :title="buy ? t('买入订单 · ' + C.ch) : t('卖出子单')" :status="C.frozen ? t(C.tag) + ' · ' + t('冻结') : t(C.tag)" :tone="TONE[C.tag]" :icon="C.frozen ? 'snow' : IC[C.tag]"
        :amount="usdt ? '100.00 USDT' : '₹ ' + fmt(buy ? buyAmt : subAmt)" :desc="t(...C.sub)" :gold="C.gold" />

      <div class="card col box">
        <!-- 12-25：USDT 没有进度条，同线上 -->
        <span v-if="!usdt" class="t14m">{{ C.appeal ? t('申诉进度') : t('订单进度') }}</span>
        <div v-if="!usdt" class="row steps">
          <template v-for="(st, i) in C.steps" :key="i">
            <span v-if="i" class="ln" :class="{ on: st[1] !== 'off' }" />
            <span class="row st"><span class="dot" :class="st[1]" /><span class="t12 nowrap" :class="{ c3: st[1] === 'off', cdanger: st[1] === 'fail', t12m: st[1] === 'cur' || st[1] === 'fail' }">{{ t(st[0]) }}</span></span>
          </template>
        </div>
        <div class="tip row" :class="C.tip[0]">
          <VIcon :name="C.icon || (C.tip[0] === 'red' ? 'alert' : C.tip[0] === 'green' ? 'check-circle' : 'info')" :size="16" :color="C.tip[0] === 'gray' ? '#A87A00' : undefined" />
          <span class="t12 grow">{{ t(...(C.tip.slice(1) as [string])) }}</span>
        </div>
      </div>

      <!-- 申诉材料（④g-4） -->
      <div v-if="C.mats" class="card col box">
        <div class="row"><span class="row grow" style="gap:8px"><span class="t14m">{{ t('申诉材料') }}</span><span class="t12 c3">{{ t('你提交的') }}</span></span>
          <VButton variant="secondary" size="S" @click="toAppeal('redo')">{{ t('重新提交材料') }}</VButton></div>
        <div class="row" style="gap:8px"><MediaThumb :src="M_PAY16" /><MediaThumb :src="M_BANK" /><MediaThumb :src="M_VIDEO" video /></div>
      </div>

      <!-- 支付凭证（12-16 K1-116）：奖励订单上传过才显示 -->
      <div v-if="C.voucher" class="card col box">
        <span class="t14m">{{ t('支付凭证') }}</span>
        <div class="row"><MediaThumb :src="M_PAY" /></div>
      </div>

      <div class="card col box">
        <span class="t14m">{{ t('订单信息') }}</span>
        <div v-for="f in rows" :key="f[0]" class="row" style="min-height:20px;gap:8px">
          <span class="t12 c2" :class="{ grow: f[0] !== '冻结原因' }" style="white-space:nowrap">{{ t(f[0]) }}</span>
          <span class="t12m" :class="f[0] === '冻结原因' ? 'grow' : 'row'" :style="f[0] === '冻结原因' ? 'text-align:right' : 'gap:4px'">{{ /[一-龥]/.test(f[1]) ? t(f[1]) : f[1] }}<button v-if="f[2]" class="row" @click="toast(t('已复制'))"><VIcon name="copy" :size="14" color="#A87A00" /></button></span>
        </div>
        <!-- 12-11 二次确认 #10（K-Q13）：子单详情不放「所属卖单 · 查看卖出详情」跳转 -->
      </div>

      <!-- 操作按钮（12-16 18:26）：超过一屏时固定在屏幕底部，小字跟着内容滚动；没超过一屏时跟在内容后面 -->
      <template v-for="(b, i) in over ? [] : C.btns || []" :key="i">
        <VButton :variant="b[1]" block :glow="b[1] === 'primary'" @click="act(b[2])">{{ t(b[0]) }}</VButton>
      </template>
      <div v-if="over && !C.noFoot" class="row t12 c3" style="justify-content:center;gap:4px">{{ t(C.foot || '遇到问题？') }}<button class="row t12m cbt" style="gap:2px" @click="cs()">{{ t('联系客服') }}<VIcon name="chevron-right" :size="14" /></button></div>
      <div v-if="!over && !C.noFoot" class="row t12 c3" style="justify-content:center;gap:4px">{{ t(C.foot || '遇到问题？') }}<button class="row t12m cbt" style="gap:2px" @click="cs()">{{ t('联系客服') }}<VIcon name="chevron-right" :size="14" /></button></div>
    </div>
    <div v-if="over" class="bottom col">
      <template v-for="(b, i) in C.btns || []" :key="i">
        <VButton :variant="b[1]" block :glow="b[1] === 'primary'" @click="act(b[2])">{{ t(b[0]) }}</VButton>
      </template>
    </div>

    <!-- 重连 / 解冻 / OTP 确认到账 -->
    <OtpConnectSheet :show="sheet === 'otp'" :title="otp.title" :desc="otp.desc" :init="otp.init" :init-left="48" @close="sheet = ''" @done="otpDone" />
    <AppConnectSheet :show="sheet === 'app'" :role="buy ? 'pay' : 'recv'" @close="sheet = ''" :otp="s === 'h7d'" @otp="act('unfreeze')" @done="s === 'h7d' ? go('h12', '已提交解冻，系统复核中') : go(buy ? 'g5' : 'h2', '连接成功')" />

    <!-- ④g-1b OTP 确认到账：自己选银行 + 手机号 + 验证码 -->
    <OtpReceiptSheet :show="sheet === 'receipt'" :filled="s0 === 'g1d'" @close="sheet = ''" @done="go('g2', '连接成功')" @nolink="noLink" />

    <!-- ④g-4c 申诉后还没连接付款账户（12-16 17:42）：复用首页智能抢单的选付款账户弹框 -->
    <PayAccFlow appeal :init="sheet === 'payAcc' ? 'pick' : ''" @back="sheet = ''" @done="go('g4', '连接成功')" />
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import StatusBar from '@/components/v11/StatusBar.vue'
import NavBar from '@/components/v11/NavBar.vue'
import VIcon from '@/components/v11/VIcon.vue'
import OrderTicket from '@/components/v11/OrderTicket.vue'
import PayAccFlow from '@/components/v11/PayAccFlow.vue'
import VButton from '@/components/v11/VButton.vue'
import MediaThumb from '@/components/v11/MediaThumb.vue'
import OtpReceiptSheet from '@/components/v11/OtpReceiptSheet.vue'
import OtpConnectSheet from '@/components/v11/OtpConnectSheet.vue'
import AppConnectSheet from '@/components/v11/AppConnectSheet.vue'
import M_PAY from '@/assets/appeal/m-pay.png'
import M_PAY16 from '@/assets/appeal/m-pay-16000.png' // 申诉材料：UPI 栏目 ₹ 16,000；m-pay 是支付凭证 ₹ 16,059
import M_BANK from '@/assets/appeal/m-bank.png'
import M_VIDEO from '@/assets/appeal/m-video.png'
import { t } from '@/proto/i18n'
import { otpText } from '@/proto/otpText'
import { nav, toast } from '@/proto/store'
import { fmt } from '@/proto/fmt'
import { BANK_ADDR, UPI_ADDR } from '@/mock/cashier'

const route = useRoute(); const router = useRouter()
const usdt = route.path === '/usdt/detail'
const buy = route.path === '/order/detail' || usdt
const net = (route.query.net as string) === 'BEP20' ? 'BEP20' : 'TRC20'
const s0 = (route.query.s as string) || (usdt ? 'u4' : buy ? 'g1' : 'h2')
const SFX = /(SendFail|Err|Exp|VerFail|App(No|Fail|Install)?)$/ // 弹层的状态后缀，底下的订单状态不变
const s = ({ g6c: 'g6', g1c: 'g1', g1d: 'g1', g1dNo: 'g1', h7c: 'h7', h7dOtp: 'h7d', h7dNo: 'h7d' } as Record<string, string>)[s0] || ({ g6c: 'g6', g1c: 'g1', g1d: 'g1', h7c: 'h7' } as Record<string, string>)[s0.replace(SFX, '')] || s0.replace(SFX, '')
// 从卖出详情点进来带上这笔子单的金额和单号（12-16）
const subAmt = Number(route.query.amt) || 8000
// 买入：从首页申诉页返回时带上这笔订单的金额（12-16）
// 12-16 晚：UPI 栏目金额都是整百；奖励比例按栏目（UPI 栏目 5% / BANK 2% / OTP-UPI 3%）
const qch = s.startsWith('g10') ? String(route.query.ch || '') : '' // 列表点进来带通道
const upiCh = qch ? qch === 'UPI 栏目' : ['g1', 'g2', 'g3', 'g4', 'g4c', 'g9'].includes(s)
const buyAmt = Number(route.query.amt) || (upiCh ? 16000 : 16059)
const RATE = upiCh ? 5 : s === 'g5b' ? 2 : 3; const RWD = Math.round(buyAmt * RATE / 100)
const toAppeal = (st?: string) => router.push({ path: '/order/appeal', query: { ...(st ? { s: st } : {}), ...(s === 'g4c' ? { conn: '0' } : {}), ...(route.query.amt ? { amt: String(buyAmt) } : {}) } })
const subNo = ((n) => (!n ? 'MS2563024152627' : n.startsWith('MS') ? n : 'MS2563024' + n))((route.query.no as string) || '')
type Tx = [string, ...(string | number)[]]
type Step = [string, 'on' | 'cur' | 'fail' | 'off']
interface Cfg { ch?: string; tag: string; sub: Tx; gold?: boolean; steps: Step[]; tip: [string, string, ...(string | number)[]]; appeal?: boolean; btns?: [string, 'primary' | 'secondary', string][]; foot?: string; noFoot?: boolean; extra?: [string, string][]; acc?: string; noPay?: boolean; icon?: string; mats?: boolean; voucher?: boolean; bank?: boolean; frozen?: boolean; why?: number }
const B4 = (a: Step[1], b: Step[1], c: Step[1], d: Step[1], third = '系统确认'): Step[] => [['创建订单', a], ['付款', b], [third, c], ['完成', d]]
const U4 = (a: Step[1], b: Step[1], c: Step[1], d: Step[1]): Step[] => [['创建订单', a], ['转账', b], ['链上确认', c], ['完成', d]]
const S4 = (a: Step[1], b: Step[1], c: Step[1], d: Step[1]): Step[] => [['已匹配', a], ['买家付款', b], ['确认到账', c], ['完成', d]]
const CFG: Record<string, Cfg> = {
  g1: { ch: 'UPI 栏目', tag: '确认中', sub: ['买入可得 {n} ARB（含奖励 +{n}%）', fmt(buyAmt + RWD), RATE], gold: true, steps: B4('on', 'on', 'cur', 'off'), tip: ['gray', '系统正在核对收款流水。你也可以连接 OTP 协议，提供自己的付款流水，让系统自动判定。'], btns: [['OTP 确认到账', 'primary', 'otpConfirm']], foot: '长时间没有确认？' },
  g2: { ch: 'UPI 栏目', tag: '确认中', sub: ['OTP 自动确认中'], steps: B4('on', 'on', 'cur', 'off'), tip: ['green', '你已连接 OTP 协议，系统正在用你的付款流水自动确认，不需要再操作。'], extra: [['付款流水', '已通过 OTP 提供']] },
  g3: { ch: 'UPI 栏目', tag: '确认超时', sub: ['系统还没确认到账'], steps: B4('on', 'on', 'fail', 'off'), tip: ['red', '系统还没确认到账。你可以连接 OTP 提供自己的付款流水让系统判定，或者发起申诉。'], btns: [['OTP 确认到账', 'primary', 'otpConfirm'], ['发起申诉', 'secondary', 'appeal']] },
  g4: { mats: true, acc: 'rahul.k@ybl · OTP', ch: 'UPI 栏目', tag: '申诉中', sub: ['申诉处理中，客服核实后会更新订单状态'], appeal: true, steps: [['提交申诉##步骤', 'on'], ['客服处理', 'cur'], ['完成', 'off']], tip: ['yellow', '申诉已提交，等待客服处理，申诉提交后不能撤回。请在申诉后 {n} 小时内联系客服补充说明。', 48], btns: [['联系客服', 'secondary', 'service']], extra: [['申诉时间', '2026-11-29 14:30:05']] },
  // 12-16 17:42：UPI 栏目提交材料后，还要连接付款账户
  g4c: { mats: true, ch: 'UPI 栏目', tag: '申诉中', sub: ['还差一步：连接付款账户'], appeal: true, steps: [['提交申诉##步骤', 'on'], ['客服处理', 'cur'], ['完成', 'off']], tip: ['yellow', '材料已提交，还要连接你付款用的账户，客服才能核对流水。提交后不能撤回。'], btns: [['连接付款账户', 'primary', 'payAcc'], ['联系客服', 'secondary', 'service']], extra: [['申诉时间', '2026-11-29 14:30:05']] },
  // 12-16：收银台 OTP 申诉（收不到短信 / 验证不通过）提交后，同一个申诉状态
  g4b: { mats: true, ch: 'OTP-UPI', tag: '申诉中', sub: ['申诉处理中，客服核实后会更新订单状态'], appeal: true, steps: [['提交申诉##步骤', 'on'], ['客服处理', 'cur'], ['完成', 'off']], tip: ['yellow', '申诉已提交，等待客服处理，申诉提交后不能撤回。请在申诉后 {n} 小时内联系客服补充说明。', 48], acc: 'rahul.k@ybl · OTP', btns: [['联系客服', 'secondary', 'service']], extra: [['申诉时间', '2026-11-29 14:30:05']] },
  g5: { ch: 'OTP-UPI', tag: '确认中', sub: ['买入可得 {n} ARB（含奖励 +{n}%）', fmt(buyAmt + RWD), RATE], gold: true, steps: B4('on', 'on', 'cur', 'off'), tip: ['green', '系统正在通过你的 OTP 协议读取付款流水，自动确认到账，你不需要操作。'], acc: 'rahul.k@ybl · OTP' },
  g5b: { bank: true, ch: 'BANK', tag: '确认中', sub: ['买入可得 {n} ARB（含奖励 +{n}%）', fmt(buyAmt + RWD), RATE], gold: true, steps: B4('on', 'on', 'cur', 'off'), tip: ['green', '系统正在通过你的 OTP 协议读取付款流水，自动确认到账，你不需要操作。'], acc: 'rahul.k@ybl · OTP' },
  // 12-16 17:42：OTP-UPI / BANK 断连时还是「确认中」，没有「确认超时」；只有收银台能换付款账户
  g6: { ch: 'OTP-UPI', tag: '确认中', sub: ['OTP 已断连'], steps: B4('on', 'on', 'cur', 'off'), tip: ['red', 'OTP 协议已断连，系统拿不到你的付款流水。请尽快重连，不然订单会失败。'], acc: 'rahul.k@ybl · OTP', btns: [['重连 OTP', 'primary', 'reOtpBuy']] },
  g6d: { ch: 'OTP-UPI', tag: '确认中', sub: ['APP 已断连'], steps: B4('on', 'on', 'cur', 'off'), tip: ['red', 'APP 协议已断连，系统拿不到你的付款流水。请尽快去银行 APP 登录这个付款账户，不然订单会失败。'], acc: 'rahul.k@ybl · APP', btns: [['重连 APP', 'primary', 'reApp']] },
  g7: { ch: 'OTP-UPI', tag: '已完成', sub: ['{n} ARB 已到账（含奖励 {n} ARB）', fmt(buyAmt + RWD), RWD], gold: true, steps: B4('on', 'on', 'on', 'on'), tip: ['green', '买入成功，你已经完成了本次交易。'], acc: 'rahul.k@ybl · OTP' },
  g8: { ch: 'OTP-UPI', tag: '支付超时', sub: ['订单已关闭'], steps: [['创建订单', 'on'], ['支付超时', 'fail']], tip: ['gray', '收银台时间内没有完成付款，订单已关闭，不能重新买入。如果你其实已经付款，请联系客服。'], acc: 'rahul.k@ybl · OTP', noPay: true },
  g9: { ch: 'UPI 栏目', tag: '取消', sub: ['订单已取消'], steps: [['创建订单', 'on'], ['已取消', 'fail']], tip: ['gray', '取消原因：放单确认超时，订单已取消，不能重新买入。'], noPay: true },
  // 12-22（同线上）：失败只有这一种，不能申诉；写失败原因 +「有疑问请联系客服」
  g10c: { ch: 'OTP-UPI', tag: '失败', sub: ['订单失败'], steps: B4('on', 'on', 'fail', 'off'), tip: ['gray', '系统根据付款流水判定这笔没有到账，订单失败。有疑问请联系客服。'], acc: 'rahul.k@ybl · OTP', foot: '对结果有疑问？' },
  // 12-16 17:42：支付凭证只有奖励订单才有（收银台上传过截图）。12-17：冻结的订单直接失败，去掉「订单已被系统冻结」备注
  g11: { ch: 'OTP-UPI', tag: '确认中', sub: ['买入可得 {n} ARB（含奖励 +{n}%）', fmt(buyAmt + RWD), RATE], gold: true, steps: B4('on', 'on', 'cur', 'off'), tip: ['green', '系统正在通过你的 OTP 协议读取付款流水，自动确认到账，你不需要操作。'], acc: 'rahul.k@ybl · OTP', voucher: true },
  u4: { noFoot: true, ch: 'USDT', tag: '确认中', sub: ['买入可得 {n} ARB', '9,100'], gold: true, steps: U4('on', 'on', 'cur', 'off'), tip: ['green', '平台正在确认这笔链上转账，请耐心等待，不需要操作。'] },
  u5: { noFoot: true, ch: 'USDT', tag: '已完成', sub: ['{n} ARB 已到账', '9,100'], gold: true, steps: U4('on', 'on', 'on', 'on'), tip: ['green', '买入成功，ARB 已到你的可用余额。'] },
  u6: { ch: 'USDT', tag: '购买失败', sub: ['订单失败'], steps: U4('on', 'on', 'fail', 'off'), tip: ['gray', '失败原因：平台没有收到你的任何款项'], foot: '对结果有疑问？' },
  u8: { ch: 'USDT', tag: '支付超时', sub: ['订单已关闭'], steps: U4('on', 'fail', 'off', 'off'), tip: ['gray', '转账时间内没有收到你的 USDT，订单已关闭。如果你已经转账，请联系客服。'], noPay: true, noFoot: true },
  u9: { noFoot: true, ch: 'USDT', tag: '人工审核', sub: ['人工审核中'], gold: true, steps: U4('on', 'on', 'cur', 'off'), tip: ['yellow', '这笔订单交给人工审核，请耐心等待，结果可以在 USDT 买入记录查看。'], icon: 'hourglass' },
  // 12-18 预评审 N14：4 种特殊状态套详情模板（16 人工审核点了不进详情，不在这里）
  g12: { ch: 'UPI 栏目', tag: '金额错误', sub: ['付款金额和订单不一致'], steps: B4('on', 'on', 'fail', 'off'), tip: ['red', '你的付款金额和订单金额不一致，系统没法自动确认。请联系客服处理，不要再次付款。'], foot: '金额不对？', btns: [['联系客服', 'primary', 'service']] },
  g14: { ch: 'UPI 栏目', tag: '放单中', sub: ['订单处理中'], steps: B4('on', 'on', 'cur', 'off'), tip: ['gray', '订单正在处理，完成后自动更新，不用操作。'] },
  g15: { ch: 'OTP-UPI', tag: '已完成', sub: ['客服已手动完成这笔订单'], gold: true, steps: B4('on', 'on', 'on', 'on'), tip: ['green', '这笔订单已由客服手动完成，ARB 已到账。'] },
  h1: { tag: '待支付', sub: ['已匹配买家，等待买家付款'], steps: S4('on', 'cur', 'off', 'off'), tip: ['gray', '买家正在付款，你不需要操作。买家超时未付款，这笔数量会退回卖单继续匹配。'], acc: 'rahul.k@ybl · APP' },
  h2: { tag: '确认中', sub: ['买家已付款，正在确认到账'], steps: S4('on', 'on', 'cur', 'off'), tip: ['green', '系统正在通过收款协议自动确认到账，你不需要操作。'] },
  h3: { tag: '确认中', sub: ['OTP 已断连'], steps: S4('on', 'on', 'cur', 'off'), tip: ['red', 'OTP 协议已断连，系统无法确认这笔是否到账。重新连接后继续确认。'], btns: [['重连 OTP', 'primary', 'reOtpSub']] },
  h3b: { tag: '确认中', sub: ['APP 已断连'], steps: S4('on', 'on', 'cur', 'off'), tip: ['red', 'APP 协议已断连，系统无法确认这笔是否到账。去银行 APP 登录这个收款账户后继续确认。'], acc: 'rahul.k@ybl · APP', btns: [['重连 APP', 'primary', 'reApp']] },
  h4: { tag: '确认超时', sub: ['还没确认到账'], steps: S4('on', 'on', 'fail', 'off'), tip: ['gray', '买家付款还没确认到账，系统会继续核对，你不需要操作。'] },
  h5: { tag: '确认超时', sub: ['OTP 已断连'], steps: S4('on', 'on', 'fail', 'off'), tip: ['red', 'OTP 协议已断连，系统无法确认这笔是否到账。重新连接后继续确认。'], btns: [['重连 OTP', 'primary', 'reOtpSub']] },
  // 12-18 预评审 N08：确认超时重连后状态不变，系统自动确认，没有按钮
  h5b: { tag: '确认超时', sub: ['已重连 · 系统自动确认中'], steps: S4('on', 'on', 'fail', 'off'), tip: ['blue', '已重新连接。这笔子单还是「确认超时」，系统会自动核对到账，不用操作，确认后自动完成。'] },
  h6: { noFoot: true, tag: '申诉中', sub: ['买家已发起申诉'], appeal: true, steps: [['买家申诉', 'on'], ['客服处理', 'cur'], ['完成', 'off']], tip: ['yellow', '买家发起了申诉，客服正在处理，你不需要操作，有疑问可以联系客服。卖家不能发起申诉；如果 OTP 断连，这里会出现重连入口。'], btns: [['联系客服', 'secondary', 'service']] },
  h7: { why: 1, frozen: true, tag: '失败', sub: ['已冻结 · OTP 验证收款手机后解冻'], steps: [['子单失败', 'fail'], ['冻结中', 'cur'], ['已解冻', 'off']], tip: ['red', '这笔子单已失败，收款账户的 OTP 协议校验异常，平台已冻结。验证收款手机号后解冻。'], btns: [['OTP 解冻', 'primary', 'unfreeze']] },
  // 12-17 23:03：收款账户是 APP 且断连 → 先去银行 APP 登录，登录成功自动提交解冻；账户还连着时点解冻直接提交（同线上）
  h7d: { why: 1, frozen: true, tag: '失败', sub: ['已冻结 · 登录银行 APP 后解冻'], steps: [['子单失败', 'fail'], ['冻结中', 'cur'], ['已解冻', 'off']], tip: ['red', '这笔子单已失败，收款账户的 APP 协议校验异常，平台已冻结。去银行 APP 登录这个收款账户后解冻。'], acc: 'rahul.k@ybl · APP', btns: [['APP 解冻', 'primary', 'reApp']] },
  // 12-16（K1-192）：按钮由问题单接口返回；5 种原因只能联系客服：买家没提交 UTR、买家无法提交 UTR、收款 UPI 有误、系统流水问题、买家订单失败后又申诉
  // 12-25：账户还连着 → 点「解冻」直接提交
  h7k: { frozen: true, why: 3, tag: '失败', sub: ['已冻结 · 点「解冻」提交复核'], steps: [['子单失败', 'fail'], ['冻结中', 'cur'], ['已解冻', 'off']], tip: ['red', '这笔子单已失败，资金已冻结。点「解冻」后，系统会复核这笔钱有没有到账。'], btns: [['解冻##按钮', 'primary', 'submitUnfreeze']] },
  h7b: { why: 5, frozen: true, tag: '失败', sub: ['已冻结 · 需要客服核实后解冻'], steps: [['子单失败', 'fail'], ['冻结中', 'cur'], ['已解冻', 'off']], tip: ['red', '这笔子单已失败，这笔收款需要客服核实，平台已冻结。请联系客服处理。'], btns: [['联系客服', 'primary', 'service']] },
  h12: { why: 1, tag: '复核中', sub: ['解冻已提交 · 系统正在复核'], steps: [['子单失败', 'fail'], ['复核中', 'cur'], ['已解冻', 'off']], tip: ['blue', '解冻已提交，系统正在复核这笔资金：复核到你已收到钱 → 资金扣除、子单失败；没收到 → 解冻并退回卖单。结果可以回到这里查看。'], icon: 'hourglass' },
  // 12-18 预评审 N06：复核时账户又断开 → 解冻失败，只能联系客服
  // 12-25：复核完的 2 种结果，没有按钮
  h12c: { why: 1, tag: '失败', sub: ['已扣除'], steps: [['子单失败', 'fail'], ['复核中', 'on'], ['已扣除', 'on']], tip: ['gray', '系统复核到你已收到这笔钱，资金已扣除'], foot: '对结果有疑问？' },
  h12d: { why: 3, tag: '失败', sub: ['已解冻'], steps: [['子单失败', 'fail'], ['复核中', 'on'], ['已解冻', 'on']], tip: ['green', '系统复核没有查到这笔到账，{n} ARB 已解冻。', fmt(subAmt)] },
  h12b: { why: 1, frozen: true, tag: '失败', sub: ['解冻失败 · 请联系客服'], steps: [['子单失败', 'fail'], ['冻结中', 'on'], ['解冻失败', 'fail']], tip: ['red', '解冻没有成功：复核时收款账户又断开了，资金还在冻结。请联系客服处理，不能自己再次解冻。'], btns: [['联系客服', 'primary', 'service']] },
  // 12-18 预评审 N18：问题单接口只有近 60 天，查不到冻结原因时统一兜底
  h7n: { frozen: true, tag: '失败', sub: ['已冻结'], steps: [['子单失败', 'fail'], ['冻结中', 'cur'], ['已解冻', 'off']], tip: ['red', '这笔子单已冻结，请联系客服处理。'], btns: [['联系客服', 'primary', 'service']] },
  h8: { tag: '已完成', sub: ['已到账 · 奖励 {n} ARB 已发放', 9], gold: true, steps: S4('on', 'on', 'on', 'on'), tip: ['green', '买家付款已到账，你已经完成了本次交易。'], acc: 'rahul.k@ybl · APP' },
  h9: { tag: '支付超时', sub: ['{n} ARB 已退回卖单', fmt(subAmt)], steps: [['已匹配', 'on'], ['支付超时', 'fail']], tip: ['gray', '买家没有在规定时间内付款，{n} ARB 已退回卖单继续匹配。', fmt(subAmt)], acc: 'rahul.k@ybl · APP' },
  h10: { tag: '取消', sub: ['{n} ARB 已退回卖单', fmt(subAmt)], steps: [['已匹配', 'on'], ['已取消', 'fail']], tip: ['gray', '买家取消了订单，{n} ARB 已退回卖单继续匹配。', fmt(subAmt)], acc: 'rahul.k@ybl · APP' },
  h11: { tag: '失败', sub: ['{n} ARB 已退回卖单', fmt(subAmt)], steps: S4('on', 'on', 'fail', 'off'), tip: ['gray', '系统根据银行流水判定这笔没有到账，子单失败，{n} ARB 已退回卖单继续匹配。', fmt(subAmt)], acc: 'rahul.k@ybl · APP', foot: '对结果有疑问？' },
}
// 冻结原因（12-25）：子单详情写大白话，编号同后端 FreezeReasonEnum（没有 2、8）；查不到原因时不显示这一行
const WHY: Record<number, string> = { 1: '收款账户断开太久，没有及时重连', 3: '银行记录还在处理', 4: '买家还没提交付款编号（UTR）', 5: '买家提交不了付款编号（UTR）', 6: '收款 UPI 和订单对不上', 7: '系统暂时读不到银行记录', 9: '买家在订单失败后又提交了申诉' }
const C = CFG[s] || CFG[buy ? 'g1' : 'h2']
if (qch) C.ch = qch
const TONE: Record<string, 'info' | 'danger' | 'pending' | 'success' | 'neutral'> = { '购买失败': 'danger', '金额错误': 'danger', '放单中': 'info', '确认中': 'info', '人工审核': 'pending', '确认超时': 'danger', '申诉中': 'pending', '待支付': 'pending', '已完成': 'success', '支付超时': 'neutral', '取消': 'neutral', '失败': 'neutral', '复核中': 'info' }
const IC: Record<string, string> = { '申诉中': 'appeal', '支付超时': 'history', '复核中': 'hourglass' }
// 收款地址（12-16 17:42）：UPI 显示 UPI ID，银行卡显示账号 / IFSC / 银行名称 / 收款人姓名，都来自 BuyOrderDetailsVo
const rows = computed<[string, string, boolean?][]>(() => {
  if (usdt) {
    const u: [string, string, boolean?][] = [['转账金额', '100.00 USDT'], ['买入数量', `${net === 'BEP20' ? '8,900' : '9,100'} ARB`], ['奖励', `${net === 'BEP20' ? 89 : 91} ARB`], ['汇率', `1 USDT = ${net === 'BEP20' ? 89 : 91} ARB`], ['订单号', 'MR32324848484', true], ['下单时间', '2026-12-03 11:20']]
    if (!C.noPay) u.push(['支付时间', '2026-12-03 11:24'])
    return u
  }
  if (!buy) return [['子单号', subNo, true], ['收款账户', C.acc || 'rahul.k@ybl · OTP'], ['UTR', '2023112700023', true], ['奖励', '9 ARB'], ...(C.why ? [['冻结原因', WHY[C.why]] as [string, string]] : []), ['创建时间', '2026-11-29 14:58:30']]
  const r: [string, string, boolean?][] = [['订单号', 'MS2563024152623', true], ['买入通道', C.ch!], ['收款方式', C.bank ? '银行卡' : 'UPI'], ...(C.bank ? BANK_ADDR : UPI_ADDR)]
  if (C.acc) r.push(['付款账户', C.acc])
  r.push(C.noPay ? ['UTR', '付款后填写'] : ['UTR', '2023112700023', true], ['交易奖励', `+${RWD} ARB`], ['创建时间', '2026-11-29 13:40:12'])
  if (!C.noPay) r.push(['支付时间', '2026-11-29 13:44:50'])
  ;(C.extra || []).forEach((x) => r.push(x))
  return r
})

// 内容超过一屏 → 按钮固定在底部。先按普通排法量高度，再决定
const over = ref(false)
const measure = () => { if (!C.btns?.length) return; over.value = false; nextTick(() => { over.value = document.documentElement.scrollHeight > window.innerHeight + 2 }) }
onMounted(() => { measure(); document.fonts?.ready.then(measure); window.addEventListener('resize', measure) })
onUnmounted(() => window.removeEventListener('resize', measure))

// 操作
const sheet = ref(!nav.back && (s0 === 'g1c' || s0 === 'g1d') ? 'receipt' : '')
const otp = ref({ title: '', desc: '', init: '', next: '', msg: '' })
const openOtp = (title: string, desc: string, next: string, msg: string, init = '') => { otp.value = { title, desc, init, next, msg }; sheet.value = 'otp' }
// 12-22（H5-R2-01）：只有冻结单进 019 工单，其他都开在线客服，带上单号
const cs = () => (C.frozen ? router.push('/helpCenter') : toast(t('已打开 LiveChat')))
const go = (st: string, msg: string) => { sheet.value = ''; toast(t(msg)); router.replace({ path: route.path, query: { ...route.query, s: st } }) }
// 12-23：OTP 确认到账时验证码对但账户没连上 → 只提示，订单照常处理，可以再点一次
const noLink = () => { sheet.value = ''; toast(t('账户没连上，请重新连接'), false) }
if (s0 === 'g1dNo' && !nav.back) onMounted(noLink)
const otpDone = () => go(otp.value.next, otp.value.msg)
const act = (a: string) => {
  if (a === 'otpConfirm') sheet.value = 'receipt'
  else if (a === 'reOtpBuy') openOtp(t('连接付款账户'), otpText('rahul.k@ybl', '98****1234'), 'g5', '连接成功')
  else if (a === 'reOtpSub') openOtp(t('连接收款账户'), otpText('98****1234@paytm', '98****1234'), s === 'h5' ? 'h5b' : 'h2', '连接成功') // 12-18 N08：确认超时重连后不回确认中
  else if (a === 'unfreeze') openOtp(t('OTP 解冻'), t('验证码已发送到这个收款账户绑定的手机 {n}****{n}，验证通过后解冻。', 98, 1234), 'h12', '已提交解冻，系统复核中')
  else if (a === 'submitUnfreeze') go('h12', '已提交解冻，系统复核中')
  else if (a === 'reApp') sheet.value = 'app'
  else if (a === 'payAcc') sheet.value = 'payAcc'
  else if (a === 'appeal') toAppeal()
  else if (a === 'service') cs()
}
// 从别的页返回时不重新弹（12-17）
if (!nav.back) {
  if (s0.startsWith('g6c')) act('reOtpBuy')
  if (/^(g6d|h3b|h7d)App/.test(s0)) act('reApp')
  if (/^h3(SendFail|Err|Exp|VerFail)$/.test(s0)) act('reOtpSub')
  if (s0 === 'h7c' || s0 === 'h7dOtp') act('unfreeze')
  // 12-22（H5-R2-02 · #1124）：验证通过，但后端发不起流水（1226）→ 留在详情，只提示
  if (s0 === 'h7dNo') setTimeout(() => toast(t('暂时无法解冻，请稍后再试或联系客服'), false), 300)
}
</script>

<style scoped>
.page { min-height: 100vh; display: flex; flex-direction: column; }
.content { padding: 8px 16px 32px; gap: 16px; flex: 1; }
.bottom { position: sticky; bottom: 0; background: #fff; padding: 12px 16px 28px; gap: 12px; border-top: 1px solid var(--border); z-index: 5; }
.box { padding: 16px; gap: 12px; }
.steps { gap: 6px; }
.ln { flex: 1; min-width: 12px; height: 2px; background: var(--border); }
.ln.on { background: var(--brand); }
.st { flex: none; gap: 4px; }
.nowrap { white-space: nowrap; }
.dot { width: 10px; height: 10px; border-radius: 5px; background: var(--border); flex: none; }
.dot.on { background: var(--brand); }
.dot.cur { background: #fff; box-shadow: inset 0 0 0 2.5px var(--brand); }
.dot.fail { background: var(--danger); }
.tip { padding: 10px 12px; gap: 8px; border-radius: 12px; align-items: flex-start; }
.tip.gray { background: var(--bg-subtle); color: var(--text-secondary); }
.tip.green { background: var(--success-tint); color: var(--success); }
.tip.red { background: var(--danger-tint); color: var(--danger); }
.tip.yellow { background: var(--pending-tint); color: var(--pending); }
.tip.blue { background: var(--info-tint, #E8F1FF); color: var(--info, #2A61C7); }
</style>
