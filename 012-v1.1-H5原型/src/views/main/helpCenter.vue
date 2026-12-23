<!-- 019 客服工单 · 自助服务中心（Figma 019 ⑬-1 ~ ⑬-11）。/helpCenter?s=
     home ⑬-1（2 笔处理中）/ homeNone 没有处理中的工单（可提交新工单）/ busy ⑬-9 有处理中的工单 · 不能提交新工单 / done ⑬-4 提交成功弹框
     order ⑬-2 选择订单（&q=1 买入 / &q=5 卖出）/ form ⑬-3 提交资料 · 全部资料类型（⑬-6 12-17 并入）
     progress ⑬-5 工单进度 / progressEmpty ⑬-7 还没有工单 / （⑬-8 补充资料 12-16 作废）guest 没登录 · 自助服务中心 / guestForm 没登录 · 提交资料 / push ⑬-10 工单结果站内信 / query ⑬-11 未登录查询进度
     12-17：8 类问题同线上，每类要填的资料由后台配置，见 PROBLEMS；只有截图必传是 12-09 定的，上线以后台必填设置为准 -->
<template>
  <div class="page">
    <StatusBar />
    <NavBar type="sub" :title="t(TITLE[v])" @back="$router.back()" @refresh="toast(t('已刷新'))" @close="$router.push('/main')" />

    <!-- ⑬-1 自助服务中心 -->
    <div v-if="v === 'home'" class="content col">
      <!-- 12-16（K3-281）：没登录（登录页「客服中心」进来）→ 只列后台设成「不限登录」的问题 -->
      <div v-if="guest" class="hero col"><span class="t16b cw">{{ t('没登录也能提交工单') }}</span><span class="t12 ch2">{{ t('填注册手机号就能提交；其他问题请登录后提交') }}</span></div>
      <div v-else class="hero col">
        <span class="row t12m ch2" style="gap:6px"><VIcon name="g-ticket" :size="16" />{{ t('我的工单') }}</span>
        <span class="row" style="gap:6px;align-items:baseline"><span class="n30" :class="busyN ? 'cgold' : 'cw'">{{ busyN }}</span><span class="t14 ch2">{{ t('笔处理中') }}</span></span>
        <span class="t12 ch2">{{ t('选择问题并提交资料，处理结果在工单进度查看') }}</span>
      </div>
      <div class="card col">
        <button class="lr row" @click="go(guest ? 'query' : 'progress')"><VIcon name="g-ticket" :size="20" /><span class="t14 grow">{{ t('工单进度') }}</span><span v-if="!guest" class="t12 c3">{{ t('{n} 笔处理中', busyN) }}</span><VIcon name="chevron-right" :size="16" color="#9EA4AC" /></button>
        <div class="hr" />
        <button class="lr row" @click="toast(t('已打开 LiveChat'))"><VIcon name="g-headset" :size="20" /><span class="t14 grow">{{ t('在线客服') }}</span><span class="t12 c3">LiveChat</span><VIcon name="chevron-right" :size="16" color="#9EA4AC" /></button>
      </div>
      <span class="t16b">{{ t('选择你遇到的问题') }}</span>
      <div class="card col">
        <template v-for="(p, i) in shownQ" :key="p.n">
          <div v-if="i" class="hr" />
          <button class="lr row" @click="pick(p.n)"><b class="sn n12">{{ i + 1 }}</b><span class="t14 grow">{{ t(p.t) }}</span><VIcon name="chevron-right" :size="16" color="#9EA4AC" /></button>
        </template>
      </div>
    </div>

    <!-- ⑬-2 选择订单 -->
    <div v-else-if="v === 'order'" class="content col">
      <div class="qb row"><VIcon name="g-ticket" :size="18" color="#6B727C" /><span class="t14">{{ t(P.t) }}</span></div>
      <span class="row" style="gap:8px;align-items:baseline"><span class="t16b">{{ P.rel === 2 ? t('选择要反馈的卖出订单') : t('选择要反馈的买入订单') }}</span><span class="t12 c3">{{ t('最近 {n} 个月', 2) }}</span></span>
      <div class="card col">
        <template v-for="(o, i) in orders" :key="o.no">
          <div v-if="i" class="hr" />
          <!-- 12-17：同线上，待支付 / 确认中 / 确认超时 / 申诉中的、已经有工单在处理的订单不列 -->
          <button class="or row" @click="go('form', { q, o: o.no })">
            <span class="col grow" style="gap:4px">
              <span class="row" style="gap:8px"><span class="n17">₹ {{ o.amt }}</span><VTag tone="neutral">{{ t(o.st) }}</VTag></span>
              <span class="t12 c3">{{ t('订单号 {id} · {n}-{n} {n}', o.no, ...o.at) }}</span>
            </span>
            <VIcon name="chevron-right" :size="16" color="#9EA4AC" />
          </button>
        </template>
      </div>
    </div>

    <!-- ⑬-3 / ⑬-6 / ⑬-8 提交资料 -->
    <template v-else-if="v === 'form'">
      <div class="content col">
        <!-- 12-22（H5-R2-15，同线上 #1169）：驳回后重新提交，文字带出，附件要重新上传 -->
        <div v-if="re" class="rt row t12"><VIcon name="info" :size="14" />{{ t('文字已带出上次填的，图片、视频、PDF 需要重新上传') }}</div>
        <!-- 12-16（K3-281）：没登录 → 多填一项注册手机号 -->
        <div v-if="guest" class="card col box f16">
          <span class="t16b">{{ t('注册手机号') }}</span>
          <div class="fg"><label class="ipt row" style="gap:8px"><span class="flag" /><span class="n14">+91</span><span class="vl" /><input v-model="f.phone" class="t14 grow num" inputmode="numeric" maxlength="10" :placeholder="t('请输入注册手机号')" @input="f.phone = f.phone.replace(/\D/g, '')" /></label>
          <span class="t12 c3 hint">{{ t('没登录时，用它查询工单进度') }}</span></div>
        </div>
        <div v-if="order" class="card col box oi">
          <span class="t16b">{{ t('订单信息') }}</span>
          <div class="ir row"><span class="t12 c2 grow">{{ t('订单号') }}</span><span class="n12 tp">{{ order.no }}</span><button style="margin-left:6px" @click="toast(t('已复制'))"><VIcon name="copy" :size="14" color="#A87A00" /></button></div>
          <div class="ir row"><span class="t12 c2 grow">{{ t('订单金额') }}</span><span class="n12 tp">₹ {{ order.amt }}</span></div>
        </div>
        <div class="card col box f16">
          <span class="t16b">{{ t('文字信息') }}</span>
          <div v-if="has('utr')" class="fg">
            <span class="t12m c2">UTR</span>
            <input v-model="f.utr" class="ipt t14" inputmode="numeric" maxlength="12" :placeholder="t('请输入 {n} 位 UTR', 12)" @input="f.utr = f.utr.replace(/\D/g, '')" />
            <span class="t12 c3 hint">{{ t('在 UPI APP 的付款记录里可以找到') }}</span>
          </div>
          <div v-if="has('upi')" class="fg">
            <span class="t12m c2">UPI ID</span>
            <input v-model="f.upi" class="ipt t14" maxlength="60" :placeholder="q === 6 ? t('请输入被封禁的 UPI ID') : t('请输入 UPI ID')" />
          </div>
          <div class="fg"><span class="t12m c2">{{ t('问题描述（选填）') }}</span>
          <textarea v-model="f.desc" class="ipt ta t14" maxlength="200" :placeholder="P.rel ? t('简单说说遇到的情况，例如付款时间、金额') : t('例如什么时候开始无法使用')" />
          <span class="t12 c3 hint">{{ f.desc.length }}/200</span></div>
        </div>
        <!-- 图片（必传，最多 3 张） -->
        <div class="card col box">
          <span class="row" style="gap:8px"><span class="t16b">{{ t(IMG_T) }}</span><span class="req t11m">{{ t('必传') }}</span></span>
          <span class="t12 c2">{{ t(IMG_D, 3, 5) }}</span>
          <div class="row" style="gap:8px">
            <span v-for="(m, i) in f.imgs" :key="i" class="th"><img :src="m" alt="" /><button class="del" @click="f.imgs.splice(i, 1)"><VIcon name="close" :size="10" color="#fff" /></button></span>
            <button v-if="f.imgs.length < 3" class="add col t11m c3" @click="f.imgs.push(M_PAY)"><VIcon name="image" :size="18" color="#A87A00" />＋ {{ f.imgs.length }}/3</button>
          </div>
        </div>
        <template v-if="has('video')">
          <!-- 视频（12-09：选填） -->
          <div class="card col box">
            <span class="row" style="gap:8px"><span class="t16b">{{ t('视频 · 付款录屏') }}</span><span class="opt t11m">{{ t('选填') }}</span></span>
            <span class="t12 c2">{{ t('从打开 UPI APP 到付款记录的录屏，{n} 段，{n} 秒内，≤ {n} MB', 1, 60, 50) }}</span>
            <div class="row">
              <span v-if="f.video" class="th"><img :src="M_VIDEO" alt="" /><button class="del" @click="f.video = false"><VIcon name="close" :size="10" color="#fff" /></button></span>
              <button v-else class="add col t11m c3" @click="f.video = true"><VIcon name="image" :size="18" color="#A87A00" />＋ 0/1</button>
            </div>
          </div>
          <!-- PDF（12-09：选填） -->
          <div class="card col box">
            <span class="row" style="gap:8px"><span class="t16b">{{ t('PDF · 银行流水') }}</span><span class="opt t11m">{{ t('选填') }}</span></span>
            <span class="t12 c2">{{ t('近 {n} 天银行流水，{n} 个文件，≤ {n} MB', 7, 1, 10) }}</span>
            <div v-if="f.pdf" class="pdf row"><span class="pi t11m">PDF</span><span class="col grow" style="gap:2px"><span class="t14m">statement_1201.pdf</span><span class="t12 c3">{{ t('{n} MB · 已上传', '1.2') }}</span></span><button @click="f.pdf = false"><VIcon name="close" :size="18" /></button></div>
            <button v-else class="add wide row t12 cbt" @click="f.pdf = true"><VIcon name="download" :size="16" color="#A87A00" />＋ PDF</button>
            <div class="fg"><span class="t12m c2">{{ t('PDF 密码（选填）') }}</span>
            <input v-model="f.pwd" class="ipt t14" :placeholder="t('没有密码不用填')" />
            <span class="t12 c3 hint">{{ t('文件有密码才需要填写') }}</span></div>
          </div>
        </template>
      </div>
      <div class="bottom col">
        <span class="t12 c3 center">{{ t('提交后不能修改，处理结果在工单进度查看') }}</span>
        <VButton block glow :variant="canSubmit ? 'primary' : 'disabled'" @click="submit">{{ t('提交工单') }}</VButton>
      </div>
    </template>

    <!-- ⑬-5 工单进度 / ⑬-7 还没有工单 -->
    <div v-else-if="v === 'progress'" class="content col">
      <template v-if="tickets.length">
        <div v-for="k in tickets" :key="k.no" class="card col box">
          <span class="row" style="gap:8px"><span class="t14m grow">{{ t(k.q) }}</span><VTag :tone="TONE[k.st]">{{ t(k.st) }}</VTag></span>
          <span class="t12 c3">{{ t('单号 {n} · 提交于 {n}-{n} {n}', k.no, ...k.at) }}</span>
          <div class="rp row" :class="{ bad: k.st === '已驳回' }"><VIcon :name="k.st === '已驳回' ? 'alert' : 'chat'" :size="16" :color="k.st === '已驳回' ? '#E5484D' : '#6B727C'" /><span class="t12 grow" :class="k.st === '已驳回' ? 'cdanger' : 'c2'">{{ t(...k.reply) }}</span></div>
          <span v-if="!guest && k.st === '已驳回'" class="t12 c3">{{ t('按驳回原因补好资料后可以重新提交，客服会重新核实') }}</span>
          <!-- 12-11 二次确认 #24（K-Q23）：驳回后可重新提交资料（跟线上） -->
          <VButton v-if="!guest && k.st === '已驳回'" variant="secondary" size="S" style="align-self:flex-end" @click="go('form', { q: 1, re: k.no })">{{ t('重新提交资料') }}</VButton>
        </div>
      </template>
      <div v-else class="none col">
        <span class="n-ic"><VIcon name="g-ticket" :size="24" /></span>
        <span class="t16b">{{ t('还没有工单') }}</span>
        <span class="t12 c3">{{ t('遇到问题可以在自助服务中心提交') }}</span>
      </div>
    </div>

    <!-- ⑬-11 未登录 · 查询工单进度 -->
    <template v-else-if="v === 'query'">
      <div class="content col" style="gap:16px">
        <div class="col" style="gap:4px;margin-top:8px"><span class="t20b">{{ t('验证手机号') }}</span><span class="t14 c2">{{ t('没登录时，用注册手机号验证后查看你的工单') }}</span></div>
        <div class="fg"><span class="t12m c2">{{ t('手机号') }}</span>
        <label class="ipt row" style="gap:8px"><span class="flag" /><span class="n14">+91</span><span class="vl" /><input v-model="qp" class="t14 grow num" inputmode="numeric" /></label></div>
        <div class="fg"><span class="t12m c2">{{ t('短信验证码') }}</span>
        <label class="ipt row" style="gap:8px"><input v-model="qc" class="t14 grow num" inputmode="numeric" maxlength="6" /><span class="t12m cbt">{{ t('重新发送（{n}s）', 52) }}</span></label></div>
      </div>
      <div class="bottom col">
        <span class="t12 c3 center">{{ t('验证通过后查看你的工单进度') }}</span>
        <VButton block glow :variant="qc.length === 6 ? 'primary' : 'disabled'" @click="qc === '000000' ? toast(t('验证码错误，请重新输入'), false) : go('progress', { guest: 1 })">{{ t('查询') }}</VButton>
      </div>
    </template>

    <!-- ⑬-4 提交成功 -->
    <CenterDialog :show="sheet === 'done'" @close="sheet = ''">
      <span class="dic ok"><VIcon name="check-circle" :size="26" color="#17A05A" /></span>
      <div class="col" style="gap:4px;align-items:center"><span class="t16b">{{ t('工单已提交') }}</span><span class="t12 c2 center">{{ t('客服通常 {n} 分钟内处理，结果可以在工单进度查看', 120) }}</span></div>
      <VButton block glow @click="sheet = ''; go(guest ? 'query' : 'progress')">{{ t('查看工单进度') }}</VButton>
      <button class="t12m c2" @click="sheet = ''">{{ t('知道了') }}</button>
    </CenterDialog>

    <!-- ⑬-10 工单有结果 · 站内信推送 -->
    <Transition name="drop">
      <button v-if="push" class="push col" @click="push = false; $router.push('/main/message?s=ticket')">
        <span class="row t12 c2" style="gap:6px"><span class="ar n12">AR</span><b class="t12m">AR Wallet</b><span class="grow" /><span class="c3">{{ t('现在') }}</span></span>
        <span class="t14m">{{ t('客服 · 工单结果通知') }}</span>
        <span class="t12 c2 ellipsis">{{ t('你的「我的 UPI ID 已被封禁」工单已处理：已解除禁用。') }}</span>
      </button>
    </Transition>
  </div>
</template>

<script lang="ts">
import { reactive } from 'vue'
// 原型内跨页保留的工单（提交后追加「待处理」）
type TSt = '待处理' | '处理中' | '已驳回' | '复审中' | '已处理'
interface Ticket { q: string; o?: string; st: TSt; no: string; at: string[]; reply: [string, ...(string | number)[]] }
const TICKETS = reactive<Ticket[]>([
  { q: '充值未到账', st: '待处理', no: '2024120200001', at: ['12', '02', '12:12'], reply: ['你的工单已提交成功，客服会在 {n} 分钟内处理。', 120] },
  { q: '提现未到账', st: '处理中', no: '2024120100017', at: ['12', '01', '20:05'], reply: ['客服正在处理你的问题，请耐心等待，最多 {n} 分钟。', 60] },
  { q: '充值未到账', st: '已驳回', no: '2024113000008', at: ['11', '30', '12:12'], reply: ['驳回原因：订单金额 {n}，实际支付 {n}，请核对付款金额。', '1,000', 500] },
  { q: '我的 UPI ID 已被封禁', st: '已处理', no: '2024112800003', at: ['11', '28', '09:30'], reply: ['已处理完毕：UPI ID 已解除禁用，可以正常交易。'] },
])
</script>

<script setup lang="ts">
import { computed, reactive as rx, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import StatusBar from '@/components/v11/StatusBar.vue'
import NavBar from '@/components/v11/NavBar.vue'
import VIcon from '@/components/v11/VIcon.vue'
import VButton from '@/components/v11/VButton.vue'
import VTag from '@/components/v11/VTag.vue'
import CenterDialog from '@/components/v11/CenterDialog.vue'
import M_PAY from '@/assets/appeal/m-pay.png'
import M_VIDEO from '@/assets/appeal/m-video.png'
import { t } from '@/proto/i18n'
import { toast } from '@/proto/store'

const route = useRoute(); const router = useRouter()
const qy = route.query as Record<string, string>
const s = qy.s || 'home'
const VIEW: Record<string, string> = { home: 'home', homeNone: 'home', done: 'home', order: 'order', form: 'form', formRe: 'form', guest: 'home', guestForm: 'form', progress: 'progress', progressEmpty: 'progress', push: 'progress', query: 'query' }
const v = VIEW[s] || 'home'
const q = +(qy.q || (s === 'guestForm' ? 6 : 1))
const guest = !!qy.guest || s === 'guest' || s === 'guestForm'
const TITLE: Record<string, string> = { home: '自助服务中心', order: '选择订单', form: '提交资料', progress: '工单进度', query: '查询工单进度' }
// 8 类问题同线上（12-17 截图）。rel 关联订单：1 买入 / 2 卖出 / 0 不关联；f = 要填的资料。线上由后台「工单配置」下发，
// 第 3 ~ 8 类的 rel 和 f 是示意，等后台配置截图再对齐。资料类型共 8 种：UTR、订单号、UPI ID、图片、视频、PDF、其他（多行文字）、订单金额
type Field = 'utr' | 'upi' | 'video'
const PROBLEMS: { t: string; rel: 0 | 1 | 2; f: Field[] }[] = [
  { t: '充值未到账', rel: 1, f: ['utr', 'upi', 'video'] },
  { t: '提现未到账', rel: 2, f: ['utr', 'upi', 'video'] },
  { t: '购买验证码发送失败', rel: 0, f: [] },
  { t: '我的 ARB 余额被扣除', rel: 0, f: [] },
  { t: '我的 ARB 已被冻结', rel: 0, f: [] },
  { t: '我的 UPI ID 已被封禁', rel: 0, f: ['upi'] },
  { t: '我的账户已被停用', rel: 0, f: [] },
  { t: '我的账户被诈骗', rel: 0, f: [] },
]
const P = PROBLEMS[q - 1]
const has = (k: Field) => P.f.includes(k)
// 「不限登录」由后台按问题设置，示意 3 个
const OPEN_Q = [6, 7, 8]
const shownQ = computed(() => PROBLEMS.map((x, i) => ({ t: x.t, n: i + 1 })).filter((p) => !guest || OPEN_Q.includes(p.n)))
const ORDERS = [
  { amt: '16,059', st: '失败', no: 'MS2563024152623', at: ['12', '02', '10:02'] },
  { amt: '5,000', st: '支付超时', no: 'MS2563024150087', at: ['12', '01', '21:40'] },
  { amt: '2,000', st: '已取消', no: 'MS2563024149912', at: ['12', '01', '18:15'] },
  { amt: '12,000', st: '已完成', no: 'MS2563024140331', at: ['11', '30', '09:20'] },
]
const orders = computed(() => ORDERS.filter((o) => !TICKETS.some((k) => k.o === o.no && k.st !== '已处理')))
const order = P.rel ? (ORDERS.find((o) => o.no === qy.o) || ORDERS[0]) : null
const TONE: Record<string, 'pending' | 'info' | 'danger' | 'success'> = { '待处理': 'pending', '处理中': 'info', '已驳回': 'danger', '复审中': 'info', '已处理': 'success' }

// 处理中 = 待处理 + 处理中（homeNone 演示没有处理中的工单）
if (s === 'homeNone') TICKETS.forEach((k) => { if (k.st === '待处理' || k.st === '处理中') k.st = '已处理' })
const tickets = computed(() => (s === 'progressEmpty' ? [] : TICKETS))
const busyN = computed(() => TICKETS.filter((k) => ['待处理', '处理中', '复审中'].includes(k.st)).length)

const go = (to: string, extra: Record<string, unknown> = {}) => router.push({ path: '/helpCenter', query: { s: to, ...extra } as Record<string, string> })
// 关联订单的先选订单，其余直接进资料页
const pick = (i: number) => {
  if (PROBLEMS[i - 1].rel) go('order', { q: i })
  else go('form', { q: i, ...(guest ? { guest: 1 } : {}) })
}

const IMG_T = P.rel ? '图片 · 付款截图' : q === 6 ? '图片 · 被封禁提示截图' : '图片 · 问题截图'
const IMG_D = P.rel ? 'UPI APP 付款成功页截图，最多 {n} 张，每张 ≤ {n} MB' : q === 6 ? 'UPI APP 里提示被封禁的页面截图，最多 {n} 张，每张 ≤ {n} MB' : '出现问题的页面截图，最多 {n} 张，每张 ≤ {n} MB'
const re = !!qy.re || s === 'formRe'
const f = rx({ phone: s === 'guestForm' ? '9876543210' : '', utr: re && has('utr') ? '324567890123' : '', upi: '', desc: re ? 'Paid at 14:10, not received yet' : '', pwd: '', imgs: (P.rel && !re ? [M_PAY] : []) as string[], video: !!P.rel && !re, pdf: !!P.rel && !re })
const canSubmit = computed(() => !!f.imgs.length && (!guest || f.phone.length === 10))
const submit = () => {
  if (!canSubmit.value) return
  if (f.utr && f.utr.length !== 12) return toast(t('请输入 {n} 位 UTR', 12), false)
  if (f.upi && !/^[\w.%+-]+@[\w.-]+$/.test(f.upi)) return toast(t('UPI ID 格式不正确'), false)
  // 驳回后重新提交：改的是原来那张工单，状态变复审中
  const old = TICKETS.find((k) => k.no === qy.re)
  if (old) { old.st = '复审中'; old.reply = ['你提交的资料已更新，客服会重新核实，请耐心等待。']; return go('progress') }
  // 同一个问题还有没处理完的工单（不关联订单的），不能再交（同线上）
  if (!P.rel && TICKETS.some((k) => k.q === P.t && k.st !== '已处理')) return toast(t('已提交过工单，请等待处理'), false)
  TICKETS.unshift({ q: P.t, o: order?.no, st: '待处理', no: '2024120200002', at: ['12', '02', '12:40'], reply: ['你的工单已提交成功，客服会在 {n} 分钟内处理。', 120] })
  router.push({ path: '/helpCenter', query: { s: 'done', ...(guest ? { guest: '1' } : {}) } })
}
// 直接打开「提交成功」状态：刚交的这笔也算处理中（2 + 1 = 3）
if (s === 'done' && busyN.value < 3) TICKETS.unshift({ q: PROBLEMS[0].t, st: '待处理', no: '2024120200002', at: ['12', '02', '12:40'], reply: ['你的工单已提交成功，客服会在 {n} 分钟内处理。', 120] })

const sheet = ref(s === 'done' ? 'done' : '')
const push = ref(s === 'push')
if (s === 'push') setTimeout(() => (push.value = false), 4000)
const qp = ref('98765 43210'); const qc = ref(s === 'query' ? '482916' : '')
</script>

<style scoped>
.page { min-height: 100vh; display: flex; flex-direction: column; }
.content { padding: 8px 16px 24px; gap: 12px; flex: 1; }
.hero { padding: 20px; gap: 6px; border-radius: 20px; background: var(--bg-hero); color: var(--brand); }
.hr { height: 1px; background: var(--border); }
.lr { height: 50px; padding: 0 16px; gap: 12px; text-align: left; width: 100%; }
.sn { width: 22px; height: 22px; border-radius: 11px; background: var(--bg-subtle); color: var(--text-secondary); display: flex; align-items: center; justify-content: center; flex: none; font-weight: 500; }
.qb { padding: 12px 14px; gap: 8px; border-radius: 12px; background: var(--bg-subtle); }
.or { padding: 12px 16px; gap: 10px; text-align: left; width: 100%; }
.box { padding: 16px; gap: 10px; } .box.f16 { gap: 16px; } .box.oi { padding: 14px 16px 9px; gap: 0; } .oi > .t16b { margin-bottom: 5px; }
.ir { height: 30px; }
.tp { color: var(--text-primary); font-weight: 500; }
.ipt { height: 48px; padding: 0 14px; border-radius: 12px; background: var(--bg-subtle); flex: none; }
.ta { height: 96px; padding: 14px; resize: none; width: 100%; border: 0; outline: none; font-family: inherit; }
.ipt::placeholder, .ipt input::placeholder { color: var(--text-tertiary); }
.ipt:focus { background: var(--bg-subtle); box-shadow: inset 0 0 0 1.5px var(--brand); }
.req { height: 20px; padding: 0 8px; border-radius: 6px; background: var(--pending-tint); color: var(--pending); display: inline-flex; align-items: center; }
.opt { height: 20px; padding: 0 8px; border-radius: 6px; background: var(--bg-subtle); color: var(--text-secondary); display: inline-flex; align-items: center; }
.th { width: 72px; height: 72px; position: relative; flex: none; }
.th img { width: 72px; height: 72px; border-radius: 12px; display: block; }
.del { position: absolute; right: -4px; top: -4px; width: 18px; height: 18px; border-radius: 9px; background: rgba(31, 38, 47, .75); display: flex; align-items: center; justify-content: center; }
.add { width: 72px; height: 72px; border-radius: 12px; background: var(--bg-subtle); outline: 1px dashed var(--brand-text); outline-offset: -1px; align-items: center; justify-content: center; gap: 2px; flex: none; }
.add.wide { width: 100%; height: 56px; gap: 6px; }
.pdf { padding: 10px 12px; gap: 12px; border-radius: 12px; background: var(--bg-subtle); }
.pi { width: 32px; height: 38px; border-radius: 6px; background: var(--danger); color: #fff; display: flex; align-items: center; justify-content: center; flex: none; }
.rp { padding: 10px 12px; gap: 8px; border-radius: 12px; background: var(--bg-subtle); align-items: flex-start; }
.rp.bad { background: var(--danger-tint); }
.none { padding: 120px 16px 0; gap: 12px; align-items: center; }
.n-ic { width: 48px; height: 48px; border-radius: 24px; background: var(--bg-subtle); display: flex; align-items: center; justify-content: center; margin-bottom: 4px; color: var(--text-secondary); }
.bottom { position: sticky; bottom: 0; padding: 12px 16px 28px; gap: 8px; background: #fff; border-top: 1px solid var(--border); }
.dic { width: 56px; height: 56px; border-radius: 28px; display: flex; align-items: center; justify-content: center; flex: none; }
.dic.ok { background: var(--success-tint); } .dic.bad { background: var(--danger-tint); color: var(--danger); }
.flag { width: 20px; height: 14px; border-radius: 2px; background: linear-gradient(#FF9933 33%, #fff 33% 66%, #138808 66%); flex: none; }
.vl { width: 1px; height: 18px; background: var(--border); }
.push { position: fixed; left: 8px; right: 8px; top: 30px; z-index: 60; padding: 14px; gap: 4px; border-radius: 20px; background: rgba(255, 255, 255, .96); box-shadow: var(--shadow-float); text-align: left; max-width: 374px; margin: 0 auto; }
.ar { width: 20px; height: 20px; border-radius: 6px; background: var(--brand); color: var(--text-primary); font-weight: 500; font-size: 11px; display: flex; align-items: center; justify-content: center; }
.drop-enter-active, .drop-leave-active { transition: transform .3s, opacity .3s; } .drop-enter-from, .drop-leave-to { transform: translateY(-120%); opacity: 0; }
.rt { padding: 10px 12px; gap: 6px; border-radius: 12px; background: var(--brand-tint); color: var(--brand-text); }
</style>
