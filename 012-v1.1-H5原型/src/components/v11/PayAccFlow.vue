<!-- 选付款账户（022 ⑯-2 / 002 ②k）→ APP 账号未登录（⑯-3）/ 用其他支付 APP（⑯-11）。12-11（G #3 #4）：抢单每次都弹；买入 OTP-UPI / BANK 点「买入」也先弹，选好进收银台 -->
<template>
  <!-- ⑯-2 选择付款账户（参考 003 选择收款账户） -->
  <BottomSheet :show="step === 'pick'" handle :closable="false" pad="10px 20px 28px" :gap="16" @close="close">
    <div class="row" style="gap:8px;flex:none">
      <div class="col grow" style="gap:2px"><span class="t16b">{{ appeal ? t('还差一步：连接付款账户') : change ? t('更换付款账户') : t('选择付款账户') }}</span><span class="t12 c2">{{ none ? (appeal ? t('还没有绑定过账户，先连接一个') : t('还没有绑定过账户，选一个付款用的支付 APP')) : appeal ? t('材料已提交 · 选这笔订单用的付款账户，客服才能核对流水') : change ? t('已连接的账户免填；已断连的自动带出手机号，只填验证码') : buyAmount ? t('买入 ₹ {n} · 必须用选中的账户给这笔订单付款', buyAmount) : t('共绑定 {n} 个付款账户 · 抢到订单后用它付款', accTotal) }}</span></div>
      <button style="align-self:flex-start" @click="close"><VIcon name="close" :size="20" color="#9EA4AC" /></button>
    </div>
    <div class="warn t12m">{{ appeal ? t('要选实际付款用的账户，选错了客服核对不到流水') : t('必须用选中的账号付款，否则订单 {n}% 失败，损失自己承担', 100) }}</div>
    <!-- 12-16 17:42：没有绑定过收款方式（Figma 001 ①q-2） -->
    <div v-if="none" class="nobind col"><VIcon name="link" :size="24" /><span class="t16b">{{ t('还没有绑定收款方式') }}</span><span class="t12 c2">{{ appeal ? t('从下面选付款用的支付 APP 连接') : t('从下面选一个，进收银台再填手机号和验证码') }}</span></div>
    <label v-if="!none" class="search row" :class="{ on: q }">
      <VIcon name="search" :size="18" color="#9EA4AC" /><input v-model="q" class="t14 grow" :placeholder="t('搜索 UPI ID')" />
    </label>
    <div v-if="!change && !none" class="row" style="gap:8px;flex:none">
      <VChip v-for="p in ['全部', 'APP', 'OTP']" :key="p" :state="pf === p ? 'sel' : 'off'" @click="pf = p">{{ p === '全部' ? t('全部') : p }}</VChip>
      <span class="grow" /><span class="t12 c3">{{ t('显示 {n} / {n}', list.length, hits.length) }}</span>
    </div>
    <!-- 12-16（K1-333）：还没有 APP 付款账户 → 加入口去 012 添加。12-17 从蓝色改成浅灰底 + 墨黑金图标，和协议标签协调；Figma v11/AddAppAccount -->
    <button v-if="!change && (variant === 'noApp' || none)" class="addapp row" @click="router.push('/main/collection/add')">
      <span class="aa-ic"><VIcon name="smartphone" :size="18" color="#FFC40B" /></span>
      <span class="col grow" style="gap:2px;text-align:left;min-width:0"><span class="t14m ellipsis">{{ t('添加 APP 付款账户') }}</span><span class="t12 c2 ellipsis">{{ t('结账更快，奖励更高') }}</span></span>
      <span class="aa-b t12m">{{ t('去添加') }}</span>
    </button>
    <!-- 12-16 晚：先展示 10 个，超过 10 个列表最下面有「展开全部」；搜索和全部 / APP / OTP 筛选都按全部账户算，不是只筛前 10 个 -->
    <div v-if="!none" ref="listEl" class="list col">
      <!-- 12-16（K1-332）：不能用的账户置灰，点了 Toast 说原因；短信次数用完的点了弹框。18:15：标签只留「已连接 / 已断连」，不写原因 -->
      <button v-for="a in list" :key="a.id" class="ao row" :class="{ on: !pickW && pick === a.id, dis: off[a.id] }" @click="tap(a)">
        <BankIcon :name="a.bank" :size="32" />
        <span class="col grow" style="gap:4px;text-align:left;min-width:0">
          <UpiText class="t14m" :v="a.upi" />
          <span class="row" style="gap:6px"><VProtocol :type="a.proto" /><VTag :tone="a.ok ? 'success' : 'danger'">{{ a.ok ? t('已连接') : t('已断连') }}</VTag></span>
        </span>
        <span class="radio" :class="{ on: !pickW && pick === a.id }" />
      </button>
      <button v-if="hits.length > MAX" class="t12m cbt allb row" @click="all = !all">{{ all ? t('收起') : t('展开全部（还有 {n} 项）', hits.length - MAX) }}<VIcon :name="all ? 'chevron-up' : 'chevron-down'" :size="14" /></button>
    </div>
    <span class="t12m c2" style="flex:none">{{ none && appeal ? t('选支付 APP 连接（填手机号 + 验证码）') : appeal ? t('付款用的是其他支付 APP（填手机号 + 验证码连接）') : t('用其他支付 APP 付款（进收银台再填手机号和验证码）') }}</span>
    <div class="ow">
      <button v-for="w in (more ? OTHERS : OTHERS.slice(0, 4))" :key="w.id" class="owi col" :class="{ on: pickW === w.id }" @click="appeal ? (other = w, step = 'other', openO()) : (pickW = w.id)">
        <BankIcon :name="w.id" :size="32" /><span class="t12 c2">{{ w.name }}</span>
      </button>
    </div>
    <button class="t12m cbt" style="align-self:center;flex:none" @click="more = !more">{{ more ? t('收起') : t('展开全部 ▾') }}</button>
    <VButton block :glow="can" :variant="can ? 'primary' : 'disabled'" @click="can && start()">{{ appeal || change ? t('确定') : to ? t('确定，去付款') : t('开始匹配') }}</VButton>
  </BottomSheet>

  <!-- 12-16（K1-332）：这个账户今天的短信验证码次数用完了 -->
  <BlockDialog :show="limitDlg" tone="danger" :title="t('这个账户今天的短信次数用完了')" :desc="t('{upi} 今天不能再收验证码，请换一个账户，或者换一家银行付款', 'rahul.k@navi')" :btn="t('换一个账户')" :link="t('换一家银行')" @primary="limitDlg = false" @secondary="limitDlg = false; more = true" />

  <!-- ⑯-3 选的 APP 账户没登录 → APP 断连弹框（4 种样子都在组件里，12-17 统一） -->
  <AppConnectSheet :show="step === 'login'" role="pay" swap :upi="cur.upi" :bank="bankName" @close="step = 'pick'" @swap="step = 'pick'" @done="go" />

  <!-- 只有申诉会弹：选的 OTP 账户断连了 → 填验证码。买入、抢单、收银台更换都不弹，进收银台再填（12-17） -->
  <OtpConnectSheet :show="step === 'otp'" :title="t('连接付款账户')" :desc="otpText(cur.upi, cur.phone || '98****1234', passOf ? 'pass' : 'sent')" :pass="passOf" @close="step = 'pick'" @done="go" />

  <!-- 只有申诉会弹（12-17）：用其他支付 APP · 填手机号 + 验证码连接 OTP -->
  <BottomSheet :show="step === 'other'" handle :closable="false" pad="10px 20px 0" :gap="16" @close="step = 'pick'">
    <div class="row" style="gap:8px;flex:none">
      <div class="col grow" style="gap:2px"><span class="t16b">{{ appeal ? t('连接付款账户') : t('用 {name} 付款', other.name) }}</span><span class="t12 c2">{{ t('填这个支付 APP 注册的手机号，收到验证码就能连接') }}</span></div>
      <button style="align-self:flex-start" @click="step = 'pick'"><VIcon name="close" :size="20" color="#9EA4AC" /></button>
    </div>
    <div class="row" style="gap:8px;flex:none"><BankIcon :name="other.id" :size="24" /><span class="t12 c2">{{ other.full }}</span></div>
    <div class="warn t12m">{{ appeal ? t('要选实际付款用的账户，选错了客服核对不到流水') : t('必须用选中的账号付款，否则订单 {n}% 失败，损失自己承担', 100) }}</div>
    <span class="t12m c2" style="flex:none;margin-bottom:-10px">{{ t('支付 APP 注册手机号') }}</span>
    <div class="row" style="gap:10px;flex:none">
      <!-- 12-16 23:34：新连接的支付 APP 手机号默认为空，自己填；填满 10 位点「发送验证码」，改了要重新发 -->
      <button class="ph n14 grow" :class="{ cur: field === 'ph' }" @click="field = 'ph'"><template v-if="phoneStr">{{ phoneStr }}</template><span v-else-if="field !== 'ph'" class="c3 t14">{{ t('请输入手机号') }}</span><i v-if="field === 'ph'" class="caret" /></button>
      <VButton :variant="phOk && left === 0 ? 'secondary' : 'disabled'" size="M" @click="sendO">{{ left > 0 ? t('重新发送（{n}s）', left) : sent ? t('重新发送') : t('发送验证码') }}</VButton>
    </div>
    <span class="t12m c2" style="flex:none">{{ t('短信验证码') }}</span>
    <div @click="sent && (field = 'code')"><OtpInput :value="code" :disabled="!sent" :error="!!err && errRed" /></div>
    <span v-if="err" class="row t12 cdanger" style="gap:4px;flex:none"><VIcon name="alert" :size="14" />{{ err }}</span>
    <span v-else class="t12 c3" style="flex:none">{{ sent ? t('验证码已发到 {n}，{n} 分钟内有效', maskPh(phoneStr), 5) : t('填好手机号后点「发送验证码」') }}</span>
    <VButton :variant="code.length === 6 ? 'primary' : 'disabled'" block @click="code.length === 6 && linkO()">{{ t('连接付款账户') }}</VButton>
    <NumKeypad style="margin:0 -20px" @key="keyO" @del="delO" />
  </BottomSheet>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import BottomSheet from './BottomSheet.vue'
import UpiText from './UpiText.vue'
import BlockDialog from './BlockDialog.vue'
import AppConnectSheet from './AppConnectSheet.vue'
import VIcon from './VIcon.vue'
import VButton from './VButton.vue'
import VChip from './VChip.vue'
import VTag from './VTag.vue'
import VProtocol from './VProtocol.vue'
import BankIcon from './BankIcon.vue'
import OtpConnectSheet from './OtpConnectSheet.vue'
import OtpInput from './OtpInput.vue'
import NumKeypad from './NumKeypad.vue'
import { t } from '@/proto/i18n'
import { otpText } from '@/proto/otpText'
import { otpFail } from '@/proto/otpErr'
import { maskPh } from '@/proto/fmt'
import { accTotal } from '@/mock/sell'
import { payAccs } from '@/mock/payAccs'
import { BANK_LIST } from '@/mock/collection'
import { toast } from '@/proto/store'
import { cashierUrl, grabRun, type PayCh } from '@/proto/grab'

const props = withDefaults(defineProps<{ init?: string; to?: string; buyAmount?: string; variant?: '' | 'off' | 'otpLimit' | 'noApp' | 'none' | 'iphone'; change?: boolean; channel?: PayCh; atEnd?: boolean; first?: string; appeal?: boolean; bank?: string; initCode?: string }>(), { channel: 'OTP-UPI', bank: '', initCode: '', init: '', to: '', buyAmount: '', variant: '', change: false, appeal: false })
// appeal：UPI 栏目申诉提交材料后连接付款账户（12-16 17:42），连上 emit done，不跳转
const none = computed(() => props.variant === 'none')
const emit = defineEmits(['close', 'pick', 'back', 'done']) // back = 会员自己点 × / 遮罩关掉（12-16：抢单时回到上一步的抢单弹层）
const router = useRouter()
const step = ref(props.init)
watch(() => props.init, (v) => { step.value = v; if (v === 'other') { other.value = OTHERS.find((o) => o.id === props.bank) || OTHERS[0]; openO(props.initCode) } })
const close = () => { step.value = ''; emit('close'); emit('back') }
const SMS = '98765 43210'
const OTHERS = [
  { id: 'airtel', name: 'Airtel', full: 'Airtel Payments' }, { id: 'paytm', name: 'Paytm', full: 'Paytm' },
  { id: 'freecharge', name: 'Freecharge', full: 'Freecharge' }, { id: 'jio', name: 'Jio', full: 'Jio Payments' },
  { id: 'navi', name: 'Navi', full: 'Navi' }, { id: 'supermoney', name: 'super.money', full: 'super.money' }, { id: 'pop', name: 'POP', full: 'POP UPI' }, { id: 'slice', name: 'slice', full: 'slice' },
]
const q = ref(''); const pf = ref('全部'); const pick = ref('a1'); const more = ref(false)
const pickW = ref('') // 选的其他支付 APP（和上面的账户二选一）
const can = computed(() => !none.value || !!pickW.value)
// 收银台「更换」：已连接的在前，只列 OTP 账户（12-16 K1-146）；APP 收银台不能更换（12-17 21:08）
// 直接进「去银行 APP 登录」的画面：第一个 APP 账户当断连的演示
const mine = props.init === 'login' ? payAccs.map((a) => (a.id === 'a1' ? { ...a, ok: false } : a)) : payAccs
// 更换：已连接的在前、断连的在后；示意数据只放 10 个以内，已连接和断连的都能看到
function changeList() { const l = payAccs.filter((a) => a.proto === 'OTP'); return [...l.filter((a) => a.ok).slice(0, 4), ...l.filter((a) => !a.ok)] }
const base = props.change ? changeList() : mine.filter((a) => props.variant !== 'noApp' || a.proto === 'OTP')
const MAX = 10; const all = ref(false); const listEl = ref<HTMLElement>()
watch([q, pf], () => (all.value = false))
if (props.atEnd) onMounted(() => setTimeout(() => listEl.value?.scrollTo(0, 99999), 50))
if (props.change || props.variant === 'noApp') pick.value = base[0].id
if (props.first) pick.value = props.first
const hits = computed(() => base.filter((a) => (pf.value === '全部' || a.proto === pf.value) && (!q.value || a.upi.toLowerCase().includes(q.value.trim().toLowerCase()))))
const list = computed(() => (all.value ? hits.value : hits.value.slice(0, MAX)))
const cur = computed(() => mine.find((a) => a.id === pick.value)!)
const bankName = computed(() => BANK_LIST.find((b) => b.key === cur.value.bank)?.name || cur.value.bank)
const passOf = computed(() => (['moneyview', 'slice'].includes(cur.value.bank) ? cur.value.bank as 'moneyview' | 'slice' : ''))
// 点确定（12-17 定）：已连接 → 往下走；断连的 APP 账户 → 先去银行 APP 登录，连上才能进收银台；
// 断连的 OTP 账户、其他支付 APP → 不弹，直接往下走，手机号和验证码都在收银台里填。只有申诉没有收银台，OTP 在这里连
const start = () => {
  if (pickW.value || cur.value.ok) return go()
  if (cur.value.proto === 'APP') step.value = 'login'
  else if (props.appeal) step.value = 'otp'
  else go()
}
// 点不能用的账户
const OTP_LIMIT = '今天的短信次数用完了'
const off: Record<string, string> = props.variant === 'off' || props.variant === 'otpLimit' ? { a2: '超出银行限额', a4: '收款信息已关闭', a5: OTP_LIMIT } : {}
// iPhone：APP 账户看得到、选不了，所以到不了 APP 收银台（12-17 19:02，同线上）
if (props.variant === 'iphone') { mine.forEach((a) => { if (a.proto === 'APP') off[a.id] = 'iPhone 不支持用 APP 账户付款' }); pick.value = mine.find((a) => a.proto === 'OTP')!.id }
const limitDlg = ref(props.variant === 'otpLimit')
const tap = (a: { id: string }) => { const why = off[a.id]; if (!why) { pick.value = a.id; pickW.value = '' } else if (why === OTP_LIMIT) limitDlg.value = true; else toast(props.variant === 'iphone' ? t(why) : t(why) + ' · ' + t('请换一个账户'), false) }
const go = () => {
  const w = pickW.value; const was = step.value; step.value = ''
  if (props.appeal) return emit('done')
  // linked = 已连接或刚登录好；phone = 断连的 OTP 账户绑定的手机号，收银台自动带出
  if (props.change && w) return emit('pick', { id: w, name: OTHERS.find((o) => o.id === w)!.name })
  if (props.change) return emit('pick', { id: cur.value.bank, name: bankName.value, upi: cur.value.upi, linked: cur.value.ok || was === 'login', phone: cur.value.ok ? '' : cur.value.phone })
  const p = w ? { w } : { acc: cur.value.id }
  emit('close')
  if (props.to) return router.push(cashierUrl(props.channel, Number(props.buyAmount.replace(/\D/g, '')) || 0, p))
  Object.assign(grabRun, { t0: 0, ch: props.channel, acc: '', w: '' }, p); router.push('/grab')
}
const other = ref(OTHERS.find((o) => o.id === props.bank) || OTHERS[0]); const phoneStr = ref(''); const code = ref(''); const sent = ref(false); const left = ref(0); const err = ref(''); const field = ref<'ph' | 'code'>('ph')
// 连接其他支付 APP：手机号空着，先填手机号 → 发送验证码 → 填 6 位。c = 状态面板直接看填好的样子
function openO(c = '') { phoneStr.value = c ? SMS : ''; code.value = c; sent.value = !!c; left.value = c ? 58 : 0; err.value = ''; field.value = c ? 'code' : 'ph' }
const phOk = computed(() => phoneStr.value.replace(/\D/g, '').length === 10)
const sendO = () => { if (!phOk.value || left.value > 0) return; sent.value = true; left.value = 58; code.value = ''; err.value = ''; field.value = 'code'; toast(t('验证码已发送')) }
const setPh = (d: string) => { phoneStr.value = d.replace(/^(\d{5})(?=\d)/, '$1 '); sent.value = false; left.value = 0; code.value = ''; err.value = '' }
const keyO = (k: string) => {
  if (field.value === 'ph') { const d = phoneStr.value.replace(/\D/g, ''); if (d.length < 10) setPh(d + k); return }
  if (err.value) { code.value = ''; err.value = '' }
  if (code.value.length < 6) code.value += k
}
const delO = () => { if (field.value === 'ph') setPh(phoneStr.value.replace(/\D/g, '').slice(0, -1)); else { code.value = code.value.slice(0, -1); err.value = '' } }
const errRed = ref(true)
const linkO = () => { const f = otpFail(code.value); if (!f) return go(); err.value = t(f.text); errRed.value = f.red; if (f.resend) left.value = 0 }
if (step.value === 'other') openO(props.initCode)
const timer = window.setInterval(() => { if (left.value > 0) left.value-- }, 1000)
onUnmounted(() => clearInterval(timer))
</script>

<style scoped>
.ph { text-align: left; }
.ph.cur { box-shadow: inset 0 0 0 1.5px var(--brand); }
.caret { display: inline-block; width: 1.5px; height: 18px; margin-left: 1px; vertical-align: -3px; background: var(--brand); animation: blink 1s steps(1) infinite; }
@keyframes blink { 50% { opacity: 0; } }
.warn { padding: 8px 12px; border-radius: 12px; background: var(--danger-tint); color: var(--danger); flex: none; }
.search { height: 44px; padding: 0 16px; gap: 8px; border-radius: 999px; background: var(--bg-subtle); flex: none; }
.search.on { box-shadow: inset 0 0 0 1px var(--brand); }
.allb { height: 36px; justify-content: center; gap: 4px; flex: none; }
.list { gap: 8px; max-height: 226px; overflow-y: auto; flex: none; }
.ao { min-height: 70px; padding: 0 14px; gap: 12px; border-radius: 12px; background: #fff; box-shadow: inset 0 0 0 1px var(--border); flex: none; }
/* 不可选（同 Figma AccountOption Disabled）：图标和账号变浅、单选圈灰底，标签不变浅 */
.ao.dis > :first-child { opacity: .4; }
.ao.dis .t14m { color: var(--text-tertiary); }
.ao.dis .radio { background: var(--bg-subtle); }
.nobind { padding: 20px 16px; gap: 4px; border-radius: 12px; background: var(--bg-subtle); align-items: center; text-align: center; flex: none; }
.addapp { height: 64px; padding: 0 14px; gap: 12px; border-radius: 12px; background: var(--bg-subtle); flex: none; }
.aa-ic { width: 32px; height: 32px; border-radius: 16px; background: var(--bg-hero); display: flex; align-items: center; justify-content: center; flex: none; }
.aa-b { height: 32px; line-height: 32px; padding: 0 14px; border-radius: 999px; background: #fff; box-shadow: inset 0 0 0 1px var(--border); white-space: nowrap; flex: none; }
.ao.on { background: var(--brand-tint); box-shadow: inset 0 0 0 1.5px var(--brand); }
.radio { width: 20px; height: 20px; border-radius: 10px; box-shadow: inset 0 0 0 1.5px var(--border); flex: none; }
.radio.on { box-shadow: inset 0 0 0 6px var(--brand); }
.ow { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; flex: none; }
.owi.on { background: var(--brand-tint) !important; box-shadow: inset 0 0 0 1.5px var(--brand) !important; }
.owi { height: 76px; gap: 6px; align-items: center; justify-content: center; border-radius: 12px; background: #fff; box-shadow: inset 0 0 0 1px var(--border); }
.ph { height: 48px; padding: 0 14px; border-radius: 12px; background: var(--bg-subtle); min-width: 0; border: 0; outline: 0; }
.ph:focus { box-shadow: inset 0 0 0 1.5px var(--brand); }
</style>
