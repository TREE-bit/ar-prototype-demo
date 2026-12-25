<!-- 银行 APP 连接弹框（12-17 19:02 改，规则看 proto/appConnect.ts）：去登录 / 没检测到登录 / 没装（仅钱包 APP）；H5 唤醒失败用 WakeFailSheet，下载用 AppDownloadSheet。
     第 1 次点「打开」直接唤醒；第 2 次起先查连接，没连上在弹框里出红字，再唤醒一次。从银行 APP 切回来自动查一次（原型不演示）。
     H5 有「还没装？去下载」。iPhone 不弹，只提示请用安卓手机。
     otp = APP 解冻时银行支持 OTP，多一个「改用 OTP 验证」（12-22 H5-R2-02）
     add = 012 添加账户；reg = 已经登记过号码；grant = 开自动交易前先去银行 APP 授权（后台开了「强制授权」的银行）；hint = 后端返回的登录失败原因
     原型演示（12-19 改）：不走控制台时一路顺利 ——「已登录，继续」直接连上，「打开」后再点一次也连上；
     控制台选了「没检测到登录」类状态（?s=…AppNo / LoginNo）才演示：没点过「打开」就点继续 = 没检测到，第 2 次点「打开」= 没检测到，再点一次 = 连上 -->
<template>
  <BottomSheet :show="show && !over" title="" :mask-close="false" pad="20px 16px 28px" :title-h="20" @close="$emit('close')">
    <div class="ic" :class="{ bad: red }"><VIcon name="smartphone" :size="28" /></div>
    <div class="col" style="gap:6px;align-items:center"><div class="t16b center">{{ x.title }}</div><div class="t14 c2 center" style="text-wrap:balance">{{ x.desc }}</div></div>
    <div v-if="tip" class="rs row t12m"><VIcon name="refresh" :size="14" /><span class="grow">{{ tip }}</span></div>
    <div v-if="red" class="tp row t12m"><VIcon name="alert" :size="14" /><span>{{ hint ? t(hint) : b(grant ? t('还没检测到授权，完成后才能开启') : t('PhonePe 还没登录这个账户，登录后才能继续')) }}</span></div>
    <div v-if="cur === 'install'" class="warn row t12"><VIcon name="alert" :size="16" /><span class="grow">{{ b(t('手机上已有 PhonePe？先卸载它，再安装，不然装不上。')) }}</span></div>
    <!-- 12-22（H5-R2-05）：Paytm Business、BharatPe Business 没有唤起链接，不放「打开」，只留「已登录，继续」 -->
    <VButton v-if="!manual" block @click="primary">{{ x.btn }}</VButton>
    <VButton v-if="cur !== 'install'" block :variant="manual ? 'primary' : 'secondary'" @click="check">{{ grant ? t('已授权，继续') : t('已登录，继续') }}</VButton>
    <button v-if="otp && cur !== 'install'" class="t14m cbt" style="height:32px;flex:none" @click="$emit('otp')">{{ t('改用 OTP 验证') }}</button>
    <button v-if="link" class="t14m c2" style="height:32px;flex:none" @click="linkAct">{{ link }}</button>
  </BottomSheet>
  <WakeFailSheet :show="show && over === 'fail'" :name="bank" :web="web" @close="$emit('close')" @download="over = 'dl'" @retry="over = ''; wake()" />
  <AppDownloadSheet :show="show && over === 'dl'" :bank="bankKey" :name="bank" @close="over = ''" @installed="over = ''; step = 'login'; opened = 0" />
</template>
<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import BottomSheet from './BottomSheet.vue'
import VIcon from './VIcon.vue'
import VButton from './VButton.vue'
import WakeFailSheet from './WakeFailSheet.vue'
import AppDownloadSheet from './AppDownloadSheet.vue'
import { BANK_LIST } from '@/mock/collection'
import { t } from '@/proto/i18n'
import { proto, toast } from '@/proto/store'
import { isIphone, stepOf } from '@/proto/appConnect'
// role 付款 / 收款账户；swap = 这里能换账户（卖出、抢单、买入、收银台更换），多一个「换一个…账户」
const props = withDefaults(defineProps<{ show: boolean; role?: 'recv' | 'pay'; upi?: string; phone?: string; bank?: string; swap?: boolean; add?: boolean; reg?: boolean; grant?: boolean; hint?: string; tip?: string; otp?: boolean }>(), { role: 'recv', upi: 'rahul.k@ybl', phone: '+91 98****3210', bank: 'PhonePe', swap: false, add: false, reg: false, grant: false, hint: '', tip: '', otp: false })
const emit = defineEmits<{ close: []; done: []; swap: []; otp: [] }>()
const b = (s: string) => s.replace(/PhonePe/g, props.bank)
const nb = (s: string) => s.replace(/ /g, '\u00A0') // 手机号不折行
const bankKey = computed(() => BANK_LIST.find((x) => x.name === props.bank)?.key || 'phonepe')
const manual = computed(() => !!BANK_LIST.find((x) => x.name === props.bank)?.noWake && !props.grant && cur.value !== 'install')
const s = useRoute().query.s
const step = ref<'login' | 'notLogged' | 'install'>('login'); const opened = ref(0); const strict = ref(false); const over = ref<'' | 'fail' | 'dl'>(''); const web = ref(false)
let demo = stepOf(s)
watch(() => props.show, (v) => {
  if (!v) return
  if (isIphone(s)) { toast(t('iPhone 不支持这个操作，请用安卓手机'), false); return emit('close') }
  const d = demo; demo = 'login'; opened.value = 0; over.value = ''; web.value = d === 'web'; strict.value = d === 'notLogged'
  if (d === 'install') proto.end = 'app'
  if (d === 'fail' || d === 'web') { proto.end = 'h5'; over.value = 'fail'; step.value = 'login' } else step.value = d
}, { immediate: true })
// 切回 H5 看时没有「没装」，只剩「去登录」
const cur = computed(() => (proto.end !== 'app' && step.value === 'install' ? 'login' : step.value))
const red = computed(() => cur.value === 'notLogged')
const x = computed(() => {
  const open = b(t('打开 PhonePe')); const ph = nb(props.phone)
  if (cur.value === 'install') return { title: b(t('需要先安装 PhonePe')), desc: b(props.add && !props.reg ? t('要装 AR 钱包提供的 PhonePe，再用收款的手机号登录。') : t('要装 AR 钱包提供的 PhonePe，再用 {phone} 登录。', ph)), btn: b(t('去下载 PhonePe')) }
  if (props.grant) return { title: b(t('先在 PhonePe 授权')), desc: b(t('打开 PhonePe 按提示授权，才能开启自动交易。')), btn: open }
  const noPh = props.role === 'pay' && !props.phone // 付款账户没有手机号（12-25）
  const go = b(noPh ? t('打开 AR 钱包提供的 PhonePe，登录这个付款账户，再回到这里。') : props.add && !props.reg ? t('打开 AR 钱包提供的 PhonePe，用收款的手机号登录，再回到这里。') : t('打开 AR 钱包提供的 PhonePe，用 {phone} 登录，再回到这里。', ph))
  const self = b(noPh ? t('请自己打开 PhonePe，登录这个付款账户，再回到这里。') : t('{upi} 已断连。请自己打开 PhonePe，用 {phone} 登录，再回到这里。', props.upi, ph))
  if (manual.value) return { title: b(cur.value === 'notLogged' && !props.hint ? t('还没检测到 PhonePe 登录') : props.add ? t('请登录 PhonePe') : props.role === 'pay' ? t('请在 PhonePe 登录付款账户') : t('请在 PhonePe 登录收款账户')), desc: props.add ? b(t('请自己打开 PhonePe，用收款的手机号登录，再回到这里。')) : self, btn: open }
  if (cur.value === 'notLogged' && !props.hint) return { title: b(t('还没检测到 PhonePe 登录')), desc: go, btn: open }
  if (props.add) return { title: b(t('请登录 PhonePe')), desc: go, btn: open }
  return { title: b(props.role === 'pay' ? t('请在 PhonePe 登录付款账户') : t('请在 PhonePe 登录收款账户')), desc: noPh ? go : b(t('{upi} 已断连。打开 AR 钱包提供的 PhonePe，用 {phone} 登录，再回到这里。', props.upi, ph)), btn: open }
})
// 最下面的文字按钮：H5 = 去下载；钱包 APP 能查到装没装，不用给下载，换成换账户 / 稍后
const link = computed(() => (proto.end !== 'app' && !props.grant ? t('还没装？去下载') : props.swap ? (props.role === 'pay' ? t('换一个付款账户') : t('换一个收款账户')) : cur.value === 'install' ? (props.add ? t('稍后再去') : t('稍后再连接')) : ''))
const linkAct = () => { if (proto.end !== 'app' && !props.grant) over.value = 'dl'; else if (props.swap) emit('swap'); else emit('close') }
const wake = () => { opened.value++; toast(b(t('已打开 PhonePe'))) }
const primary = () => {
  if (cur.value === 'install') { over.value = 'dl'; return }
  if (!strict.value && opened.value) return emit('done') // 默认：打开过再点就当登录好了
  if (opened.value === 1) { step.value = 'notLogged'; return wake() } // 控制台演示：第 2 次点先查，没连上 → 红字 + 再唤醒
  if (opened.value > 1) return emit('done')
  wake()
}
const check = () => { if (opened.value || !strict.value) return emit('done'); step.value = 'notLogged' } // 默认直接连上；控制台演示没检测到时才出红字
</script>
<style scoped>
.ic { width: 56px; height: 56px; border-radius: 999px; background: var(--brand-tint-strong); color: var(--brand-text); display: flex; align-items: center; justify-content: center; align-self: center; flex: none; }
.ic.bad { background: var(--danger-tint); color: var(--danger); }
.tp { padding: 8px 12px; gap: 6px; border-radius: 12px; background: var(--danger-tint); color: var(--danger); flex: none; }
.rs { padding: 8px 12px; gap: 6px; border-radius: 12px; background: var(--sell-tint); color: var(--sell); flex: none; }
.warn { padding: 10px 12px; gap: 8px; border-radius: 12px; background: var(--pending-tint); color: var(--pending); align-items: flex-start; flex: none; }
</style>
