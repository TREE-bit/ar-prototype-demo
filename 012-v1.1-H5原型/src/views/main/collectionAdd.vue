<!-- 012 ③ 添加收款方式（Figma 012 ⑤-7 ~ ⑤-13、⑤-17 ~ ⑤-19）。/main/collection/add?s=
     bank ⑤-7 选择银行 / smsPass ⑤-12c MoneyView 短信添加加 Passcode（12-12 D08）/ maint ⑤-18 维护中 Toast / iphone ⑤-18 iPhone 不支持 Toast / method ⑤-8 选择添加方式 / methodBound ⑤-8b 已绑 APP
     钱包 APP：download ⑤-19 首次添加先下载 / addApp ⑤-19b 去登录 / addAppNo ⑤-19c 没检测到登录 / addAppUsed 号码已被使用（12-17 19:02） / addAppInstall ⑤-19e 还没装好
     H5：appPhone ⑤-9 填银行手机号 / appGo ⑤-10 安装并登录 / appGoNo ⑤-10b 没检测到登录
     sms ⑤-12 短信验证 / pin ⑤-12a 短信方式先输支付密码 / noFlow ⑤-17 银行账户没有流水
     选完方式先输支付密码（每次都要）。APP 方式 12-17 起没有短信验证码；appPin ⑤-9a APP 方式先输支付密码
     原型演示：控制台选 maint 时 Twid = 维护中、选 iphone 时 Slice = iPhone 不支持（12-19 改：不走控制台时都能选），MobiKwik = 已经装好银行 APP（跳过下载）；验证码 000000 / 888888 / 999999 演示错误 / 过期 / 没连上；
     手机号含 00000 演示没有流水；支付密码 0000 演示输错（每次添加都要输） -->
<template>
  <div class="page">
    <StatusBar />
    <NavBar type="sub" :title="t('添加收款方式')" @back="view === 'sms' ? (view = 'bank') : $router.back()" @refresh="toast(t('已刷新'))" @close="$router.push('/main/collection')" />

    <!-- ⑤-7 选择银行 -->
    <template v-if="view === 'bank'">
      <div class="content col">
        <span class="t14m">{{ t('选择收款银行') }}</span>
        <div class="row t12 c2" style="gap:12px">
          <span class="row" style="gap:4px"><VIcon name="check" :size="14" color="#17A05A" />{{ t('当前支持') }}</span>
          <span class="row" style="gap:4px"><span class="c3">{{ t('卖出') }}</span>{{ t('暂不支持') }}</span>
        </div>
        <div class="grid">
          <button v-for="b in BANK_LIST" :key="b.key" class="tile col" :class="{ on: sel === b.key }" :style="{ background: `linear-gradient(90deg, ${b.g[0]}, ${b.g[1]})` }" @click="pick(b)">
            <span class="row" style="gap:8px;width:100%"><BankIcon :name="b.key" :size="32" /><span class="t14m cw ellipsis">{{ b.name }}</span></span>
            <span class="row" style="gap:6px">
              <span class="sp t11m" :class="{ no: !b.buy }"><VIcon v-if="b.buy" name="check" :size="12" color="#fff" />{{ t('买入') }}</span>
              <span class="sp t11m" :class="{ no: !b.sell }"><VIcon v-if="b.sell" name="check" :size="12" color="#fff" />{{ t('卖出') }}</span>
            </span>
            <span v-if="sel === b.key" class="ck"><VIcon name="check" :size="14" color="#1F262F" /></span>
          </button>
        </div>
      </div>
      <div class="bottom col" style="gap:8px">
        <span class="t12 c3 center">{{ t('已选 PhonePe · 下一步选择添加方式').replace('PhonePe', bank.name) }}</span>
        <VButton block glow @click="openMethod">{{ t('下一步') }}</VButton>
      </div>
    </template>

    <!-- ⑤-12 短信验证 · 手机号 + 验证码 -->
    <template v-else>
      <div class="content col">
        <div class="card row" style="padding:16px;gap:12px">
          <BankIcon :name="bank.key" :size="40" />
          <span class="col grow" style="gap:2px"><span class="t14m">{{ bank.name }}</span><span class="t12 c2">{{ t('短信验证添加 · 同一银行可添加多个') }}</span></span>
          <VProtocol type="OTP" />
        </div>
        <div class="card col" style="padding:16px;gap:16px">
          <div class="fg"><span class="t12m c2">{{ t('银行注册手机号') }}</span>
          <!-- 12-17 23:25：支付密码没验证前，背景只有手机号（同 Figma ⑤-12a） -->
          <input v-if="locked" class="ipt t14 num c3" value="+91 98****3210" readonly />
          <input v-else v-model="phone" class="ipt t14 num" :class="{ er: phErr }" inputmode="numeric" @focus="focus = false" @input="sent = false; code = ''; codeErr = ''; phErr = ''" />
          <span v-if="phErr" class="t12 cdanger">{{ t(phErr) }}</span>
          <span v-else class="t12 c3">{{ sent ? t('验证码已发送至该手机号') : t('须与 PhonePe APP 的登录账号完全一致').replace('PhonePe', bank.name) }}</span></div>
          <template v-if="!locked">
          <span class="t12m c2">{{ t('短信验证码') }}</span>
          <div @click="sent && (focus = true)"><OtpInput :value="code" :error="!!codeErr && codeRed" :disabled="!sent" /></div>
          <span v-if="codeErr" class="row t12 cdanger" style="gap:4px"><VIcon name="alert" :size="14" />{{ codeErr }}</span>
          <div class="row t12">
            <span v-if="sent && left > 0" class="c3">{{ t('重新发送（{n}s）', left) }}</span>
            <button v-else class="t12m cbt" @click="send">{{ sent ? t('重新发送') : t('发送验证码') }}</button>
            <span class="grow" /><span class="row" style="gap:4px"><span class="c2">{{ t('收不到验证码？') }}</span><button class="t12m cbt" @click="toast(t('已打开 LiveChat'))">{{ t('联系客服') }}</button></span>
          </div>
          <!-- 12-12（K 复核 D08）：MoneyView / Slice 添加时多一项 4 位 Passcode / PIN（同 021 ⑮-21，跟线上 KycLink） -->
          <template v-if="needPass">
            <input v-model="pass" class="ipt pc t14 num" inputmode="numeric" maxlength="4" :placeholder="sel === 'slice' ? t('请输入 Slice PIN 码（{n} 位数字）', 4) : t('请输入 MoneyView Passcode（{n} 位数字）', 4)" @focus="focus = false" @input="pass = pass.replace(/\D/g, '')" />
          </template>
          </template>
        </div>
        <div class="tp row"><VIcon name="info" :size="16" color="#6B727C" /><span class="t12 c2 grow">{{ t('请用本人在 PhonePe 注册的手机号，收款姓名须与实名一致（{name}）', 'RAHUL KUMAR').replace('PhonePe', bank.name) }}{{ needPass ? t('。Money View / Slice 还要填 Passcode。') : '' }}</span></div>
      </div>
      <div class="bottom col" :style="focus ? 'padding:0' : 'gap:8px'">
        <NumKeypad v-if="focus" @key="codeKey" @del="code = code.slice(0, -1); codeErr = ''" />
        <template v-else>
          <span class="t12 c3 center">{{ locked ? t('验证支付密码后填手机号和短信验证码') : needPass ? t('已验证支付密码 · 填完验证码和 Passcode 即可添加') : t('已验证支付密码 · 填完验证码即可添加') }}</span>
          <VButton block glow :variant="canAdd && !locked ? 'primary' : 'disabled'" @click="confirmAdd">{{ t('确认添加') }}</VButton>
        </template>
      </div>
    </template>

    <!-- ⑤-8 / ⑤-8b 选择添加方式 -->
    <BottomSheet :show="sheet === 'method'" handle :closable="false" pad="10px 16px 28px" :gap="16" @close="sheet = ''">
      <div class="row" style="gap:8px;justify-content:center;position:relative;flex:none">
        <BankIcon :name="bank.key" :size="24" /><span class="t16b">{{ t('添加 PhonePe 收款账户').replace('PhonePe', bank.name) }}</span>
        <button class="x" @click="sheet = ''"><VIcon name="close" :size="20" color="#9EA4AC" /></button>
      </div>
      <div class="col" style="gap:12px">
        <button class="opt row" :class="{ on: way === 'APP', dis: !!noApp }" @click="noApp ? noAppTap() : (way = 'APP')">
          <span class="col grow" style="gap:4px">
            <span class="row" style="gap:8px"><VProtocol type="APP" /><span class="t14m">{{ t('APP 授权（推荐）') }}</span></span>
            <span class="t12 c2">{{ noApp === 'bound' ? t('该银行已绑定 APP 账号，换号请到收款账户里「更换账号」') : noApp === 'bank' ? t('这个银行暂不支持 APP 授权，请用短信验证') : noApp === 'iphone' ? t('iPhone 不支持 APP 授权，请用短信验证') : t('下载并登录银行 APP 完成授权，免验证码、收款更快；每个银行只能绑定 {n} 个账号', 1) }}</span>
          </span>
          <VTag v-if="noApp === 'bound'" tone="neutral">{{ t('已绑定') }}</VTag>
          <span v-else-if="!noApp" class="rd" :class="{ on: way === 'APP' }"><VIcon v-if="way === 'APP'" name="check" :size="14" color="#1F262F" /></span>
        </button>
        <button class="opt row" :class="{ on: way === 'OTP' }" @click="way = 'OTP'">
          <span class="col grow" style="gap:4px">
            <span class="row" style="gap:8px"><VProtocol type="OTP" /><span class="t14m">{{ t('短信验证') }}</span></span>
            <span class="t12 c2">{{ t('填写银行注册手机号 + 短信验证码即可添加，同一银行可添加多个账号') }}</span>
          </span>
          <span class="rd" :class="{ on: way === 'OTP' }"><VIcon v-if="way === 'OTP'" name="check" :size="14" color="#1F262F" /></span>
        </button>
      </div>
      <VButton block glow @click="nextMethod">{{ t('下一步') }}</VButton>
    </BottomSheet>

    <!-- ⑤-9 H5：APP 方式填银行手机号 + 会员注册手机号验证码（12-18 改回同线上；钱包 APP 里不用填） -->
    <BottomSheet :show="sheet === 'appPhone'" handle :closable="false" pad="10px 16px 28px" :gap="16" @close="sheet = ''">
      <div class="row" style="gap:8px;justify-content:center;position:relative;flex:none">
        <BankIcon :name="bank.key" :size="24" /><span class="t16b">{{ t('绑定 PhonePe 账号').replace('PhonePe', bank.name) }}</span>
        <button class="x" @click="sheet = ''"><VIcon name="close" :size="20" color="#9EA4AC" /></button>
      </div>
      <div class="fg" style="flex:none"><span class="t12m c2">{{ t('银行注册手机号') }}</span>
      <input v-model="phone" class="ipt t14 num" :class="{ er: phErr }" inputmode="numeric" @input="phErr = ''" />
      <span v-if="phErr" class="t12 cdanger">{{ t(phErr) }}</span>
      <span v-else class="t12 c3">{{ t('须与 PhonePe APP 的登录账号完全一致').replace('PhonePe', bank.name) }}</span></div>
      <!-- 12-18 改回同线上：要会员注册手机号的短信验证码（reserveFakeApp 校验支付密码 + 验证码）；钱包 APP 端不变 -->
      <MemberSmsCode v-model="appCode" :presend="s === 'appPhone'" />
      <div class="tp row"><VIcon name="smartphone" :size="16" color="#6B727C" /><span class="t12 c2 grow">{{ bt('下一步安装 AR 钱包提供的 PhonePe，用这个手机号登录就添加好了', bank.name) }}</span></div>
      <VButton block glow :variant="fmtPhone(phone) && appCodeOk ? 'primary' : 'disabled'" @click="toActivate">{{ t('下一步') }}</VButton>
    </BottomSheet>
    <!-- ⑤-10 ~ ⑤-10c H5：安装并登录 -->
    <AppActivateSheet :show="sheet === 'appGo'" :bank="bank.key" :name="bank.name" :phone="maskPh(fmtPhone(phone))" :init="({ appGoNo: 'no', appGoFail: 'fail', appGoWeb: 'web' } as Record<string, string>)[s]" :installed="s === 'appGoOpen'" @close="later" @done="appDone" />
    <!-- ⑤-19 ~ ⑤-19e 钱包 APP：没装 → 下载弹框；装好了 → 登录弹框。used = 登录的号码已被别的会员用了，后端要返回失败原因 -->
    <AppDownloadSheet :show="sheet === 'dl'" :bank="bank.key" :name="bank.name" :init="dlInit" @close="sheet = ''" @installed="sheet = 'appAdd'" />
    <AppConnectSheet :show="sheet === 'appAdd'" add :bank="bank.name" :hint="s === 'addAppUsed' ? '登录的手机号已被使用，请换一个手机号登录' : ''" @close="sheet = ''" @done="appDone" />

    <!-- ⑤-9a / ⑤-12a 选完方式先验证支付密码（每次都要，12-16） -->
    <BottomSheet :show="sheet === 'pin'" :closable="false" :mask-close="false" pad="16px 0 0" :gap="0" @close="sheet = ''">
      <div class="col" style="padding:0 16px 16px;gap:16px">
        <div class="row" style="justify-content:flex-end;height:20px"><button @click="sheet = ''"><VIcon name="close" :size="20" color="#9EA4AC" /></button></div>
        <div class="col" style="gap:4px;align-items:center"><span class="t16b">{{ t('先验证支付密码') }}</span><span class="t12 c2 center">{{ afterPin === 'APP' ? t('每次添加收款账户都要验证') : t('每次添加收款账户都要验证，通过后发送短信验证码') }}</span></div>
        <PinInput :value="pin" :error="pinErr" />
        <span v-if="pinErr" class="t12 cdanger center">{{ t('支付密码错误，还可以输入 {n} 次', pinLeft) }}</span>
        <button class="t12m cbt" style="align-self:center" @click="$router.push('/main/paymentPwd?s=forgot')">{{ t('忘记支付密码？') }}</button>
      </div>
      <NumKeypad @key="pinKey" @del="pin = pin.slice(0, -1); pinErr = false" />
    </BottomSheet>

    <!-- ⑤-17 银行账户没有流水（不能添加） -->
    <CenterDialog :show="sheet === 'noFlow'" @close="sheet = ''">
      <span class="dic bad"><VIcon name="landmark" :size="26" color="#E5484D" /></span>
      <div class="col" style="gap:4px;align-items:center"><span class="t16b">{{ t('银行账户没有流水') }}</span><span class="t12 c2 center">{{ t('账户必须有流水才能添加。先用这个账户买一笔 ARB，或用它收款 / 付款一次，再来添加') }}</span></div>
      <!-- 12-16（K2-222）：Freecharge → 换一个账户（清空重填）；Amazon 等 → 前往买入 -->
      <VButton v-if="sel === 'freecharge'" block glow @click="refill">{{ t('换一个账户') }}</VButton>
      <VButton v-else block glow @click="sheet = ''; $router.push('/home/buy')">{{ t('前往买入') }}</VButton>
      <button class="t12m c2" @click="sheet = ''">{{ t('知道了') }}</button>
    </CenterDialog>
  </div>
</template>

<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import StatusBar from '@/components/v11/StatusBar.vue'
import NavBar from '@/components/v11/NavBar.vue'
import VIcon from '@/components/v11/VIcon.vue'
import VTag from '@/components/v11/VTag.vue'
import VButton from '@/components/v11/VButton.vue'
import VProtocol from '@/components/v11/VProtocol.vue'
import BankIcon from '@/components/v11/BankIcon.vue'
import BottomSheet from '@/components/v11/BottomSheet.vue'
import CenterDialog from '@/components/v11/CenterDialog.vue'
import OtpInput from '@/components/v11/OtpInput.vue'
import PinInput from '@/components/v11/PinInput.vue'
import NumKeypad from '@/components/v11/NumKeypad.vue'
import MemberSmsCode from '@/components/v11/MemberSmsCode.vue'
import AppConnectSheet from '@/components/v11/AppConnectSheet.vue'
import AppActivateSheet from '@/components/v11/AppActivateSheet.vue'
import { APP_ACCS, BANK_LIST, bankOf, type Bank } from '@/mock/collection'
import { bt, fmtPhone } from './collectionUtil'
import { pinBlocked, pinFail } from '@/proto/pinLock'
import { t } from '@/proto/i18n'
import { otpFail } from '@/proto/otpErr'
import { proto, toast } from '@/proto/store'
import AppDownloadSheet from '@/components/v11/AppDownloadSheet.vue'
import { isIphone } from '@/proto/appConnect'
import { maskPh } from '@/proto/fmt'

const router = useRouter()
const cardIn = !!useRoute().query.card
const s = (useRoute().query.s as string) || 'bank'
const locked = computed(() => view.value === 'sms' && sheet.value === 'pin') // 还没验证支付密码
const view = ref<'bank' | 'sms'>(/^(sms|pin$|noFlow)/.test(s) ? 'sms' : 'bank')
const sheet = ref('')
const sel = ref((useRoute().query.bank as string) || 'phonepe')
const bank = computed(() => bankOf(sel.value))

// ⑤-7 选择银行：维护中 / iPhone 不支持 → Toast，不能选
const pick = (b: Bank) => {
  if (b.maint && s === 'maint') return toast(t('银行维护中，请稍后再试'), false)
  if (b.ios && s === 'iphone') return toast(t('iPhone 设备不支持使用该银行'), false)
  sel.value = b.key
}
// ⑤-8 选择添加方式：APP 推荐默认选中；该银行已绑 APP → APP 置灰，只能选短信验证
const forceFree = ref(false)
// APP 方式不能选的 3 种：iPhone（同线上，H5 认得出 iPhone）、银行只支持短信（后端返回）、已绑过 APP
const noApp = computed(() => (isIphone(s) ? 'iphone' : !bank.value.app ? 'bank' : appBound.value ? 'bound' : ''))
const noAppTap = () => { if (noApp.value === 'iphone') toast(t('iPhone 不支持这个操作，请用安卓手机'), false) }
const appBound = computed(() => !forceFree.value && APP_ACCS.some((a) => a.bank === sel.value))
const way = ref<'APP' | 'OTP'>('APP')
const openMethod = () => { way.value = noApp.value ? 'OTP' : 'APP'; sheet.value = 'method' }
// 12-11 二次确认 #20 #21（K-Q20）：跟线上，先输支付密码再填手机号 + 验证码；APP、短信两种方式都一样
const afterPin = ref<'APP' | 'OTP'>('OTP')
const goWay = (w: 'APP' | 'OTP') => {
  if (w === 'APP') { sheet.value = proto.end !== 'app' ? 'appPhone' : bank.value.installed ? 'appAdd' : 'dl'; return }
  sheet.value = ''; view.value = 'sms'; send()
}
const nextMethod = () => {
  // 12-16（K2-105）：每次添加都要输支付密码，不再「同一天只有第一次」
  if (pinBlocked()) return
  afterPin.value = way.value; pin.value = ''; pinErr.value = false; sheet.value = 'pin'
}

// 填号码时后端会返回的错误（12-17 19:02 补）：已被使用 1124 / 已封禁 1116 / UPI 已被使用 1133 / 取不到 UPI 1143
const PE = { used: '这个手机号已被使用，请换一个', ban: '这个手机号已被封禁，请换一个', upi: '这个手机号的 UPI 已被使用，请换一个', noUpi: '没有查到这个手机号的 UPI，请先在银行 APP 里开通' }
const phErr = ref('')
const appCode = ref('')
const appCodeOk = computed(() => appCode.value.length === 6 && appCode.value !== '000000')
const toActivate = () => { const p = fmtPhone(phone.value); if (!p || !appCodeOk.value) return; if (p.includes('00000')) { phErr.value = PE.used; return } sheet.value = 'appGo' } // 原型：00000 演示已被使用
const dlInit = ({ downloadFail: 'fail', downloadBad: 'bad', downloadPerm: 'perm' } as const)[s] || 'ask'

// APP：钱包 APP（12-17）下载安装 → 登录，不填手机号、没有短信；H5（12-18 改回同线上）：填手机号 + 会员注册手机号验证码 → 安装并登录 → 用号码查登录了没有
const phone = ref('+91 98765 43210')
const appDone = () => router.push({ path: '/main/collection', query: { s: 'addOkApp', bank: sel.value, phone: fmtPhone(phone.value) } })
const later = () => router.push({ path: '/main/collection', query: { s: 'app', pend: sel.value, phone: fmtPhone(phone.value) } })

// 短信：手机号 + 6 位验证码 → 支付密码 → 回到列表 + 成功弹框
const sent = ref(false); const left = ref(0); const code = ref(''); const codeErr = ref(''); const codeRed = ref(true); const focus = ref(false)
let st = 0
const send = () => {
  if (!fmtPhone(phone.value)) return toast(t('请输入正确的手机号'), false)
  sent.value = true; code.value = ''; codeErr.value = ''; focus.value = true; left.value = 59
  clearInterval(st); st = window.setInterval(() => { if (left.value > 0) left.value-- }, 1000)
}
onUnmounted(() => clearInterval(st))
const codeKey = (k: string) => {
  if (code.value.length >= 6) return
  codeErr.value = ''; code.value += k
  if (code.value.length === 6) {
    const f = otpFail(code.value)
    if (f) { codeErr.value = t(f.text); codeRed.value = f.red; if (f.resend) left.value = 0 }
    else setTimeout(() => (focus.value = false), 200)
  }
}
const needPass = computed(() => ['moneyview', 'slice'].includes(sel.value))
const pass = ref('')
const canAdd = computed(() => sent.value && code.value.length === 6 && !codeErr.value && (!needPass.value || pass.value.length === 4))
const confirmAdd = () => {
  if (!canAdd.value) return
  if (phone.value.includes('00000')) { sheet.value = 'noFlow'; return }
  done() // 支付密码已在选完方式后输过
}
const refill = () => { sheet.value = ''; phone.value = ''; code.value = ''; sent.value = false; left.value = 0 }
const pin = ref(''); const pinErr = ref(false); const pinLeft = ref(2)
const pinKey = (k: string) => {
  if (pin.value.length >= 4) { if (!pinErr.value) return; pin.value = '' }
  pinErr.value = false; pin.value += k
  if (pin.value.length === 4) setTimeout(() => {
    if (pin.value === '0000') { pinLeft.value = pinFail(); if (!pinLeft.value) { pin.value = ''; sheet.value = ''; return } pinErr.value = true; return }
    goWay(afterPin.value)
  }, 250)
}
// 12-11（I #30）：从奖励卡「去激活」进来（?card=1）→ 回列表弹 ⑤-14b 奖励卡已激活
const done = () => router.push({ path: '/main/collection', query: { s: 'addOk', bank: sel.value, phone: fmtPhone(phone.value), ...(cardIn ? { card: '1' } : {}) } })

// 状态面板直达
const INIT: Record<string, () => void> = {
  maint: () => setTimeout(() => toast(t('银行维护中，请稍后再试'), false), 300),
  iphone: () => setTimeout(() => toast(t('iPhone 设备不支持使用该银行'), false), 300),
  method: () => { forceFree.value = true; openMethod() },
  methodBound: () => openMethod(),
  methodIphone: () => openMethod(),
  methodOtp: () => { sel.value = 'freo'; openMethod() },
  appPhone: () => { forceFree.value = true; proto.end = 'h5'; sheet.value = 'appPhone' },
  appPhoneUsed: () => { INIT.appPhone(); phErr.value = PE.used },
  appPhoneBan: () => { INIT.appPhone(); phErr.value = PE.ban },
  appPin: () => { forceFree.value = true; afterPin.value = 'APP'; pin.value = '12'; sheet.value = 'pin' },
  appGo: () => { proto.end = 'h5'; sheet.value = 'appGo' },
  appGoOpen: () => INIT.appGo(),
  appGoNo: () => INIT.appGo(),
  appGoFail: () => INIT.appGo(),
  appGoWeb: () => INIT.appGo(),
  download: () => { proto.end = 'app'; sheet.value = 'dl' },
  downloadFail: () => INIT.download(),
  downloadBad: () => INIT.download(),
  downloadPerm: () => INIT.download(),
  addApp: () => { proto.end = 'app'; sheet.value = 'appAdd' },
  addAppNo: () => INIT.addApp(),
  addAppUsed: () => INIT.addApp(),
  addAppInstall: () => INIT.addApp(),
  smsUsed: () => { phone.value = '+91 77329 92121'; phErr.value = PE.used },
  smsUpiUsed: () => { phone.value = '+91 77329 92121'; phErr.value = PE.upi },
  smsNoUpi: () => { phone.value = '+91 77329 92121'; phErr.value = PE.noUpi },
  smsPass: () => { sel.value = 'moneyview'; sent.value = true; code.value = '482916'; pass.value = '73'; left.value = 58; clearInterval(st); st = window.setInterval(() => { if (left.value > 0) left.value-- }, 1000) },
  sms: () => { sent.value = true; code.value = '482916'; left.value = 58; clearInterval(st); st = window.setInterval(() => { if (left.value > 0) left.value-- }, 1000) },
  pin: () => { afterPin.value = 'OTP'; pin.value = '12'; sheet.value = 'pin' },
  noFlowFc: () => { sel.value = 'freecharge'; INIT.sms(); sheet.value = 'noFlow' },
  noFlow: () => { INIT.sms(); sheet.value = 'noFlow' },
}
INIT[s]?.()
</script>

<style scoped>
.page { min-height: 100vh; display: flex; flex-direction: column; }
.content { padding: 8px 16px 24px; gap: 16px; flex: 1; }
.grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 16px; }
.tile { height: 92px; padding: 12px; border-radius: 16px; justify-content: space-between; align-items: flex-start; position: relative; text-align: left; }
.tile.on { box-shadow: inset 0 0 0 3px var(--brand); }
.sp { height: 18px; padding: 2px 6px; gap: 2px; border-radius: 999px; background: rgba(255, 255, 255, .24); color: #fff; display: inline-flex; align-items: center; }
.sp.no { background: rgba(0, 0, 0, .22); color: rgba(255, 255, 255, .6); text-decoration: line-through; }
.ck { position: absolute; right: 8px; top: 8px; width: 22px; height: 22px; border-radius: 11px; background: var(--brand); display: flex; align-items: center; justify-content: center; box-shadow: 0 0 0 1.5px #fff; }
.bottom { position: sticky; bottom: 0; padding: 12px 16px 28px; background: #fff; border-top: 1px solid var(--border); }
.x { position: absolute; right: 0; top: 2px; }
.opt { min-height: 80px; padding: 11px 16px; gap: 12px; border-radius: 12px; background: #fff; box-shadow: inset 0 0 0 1px var(--border); text-align: left; align-items: center; }
.opt.on { background: var(--brand-tint); box-shadow: inset 0 0 0 1.5px var(--brand); }
.opt.dis { background: var(--bg-subtle); box-shadow: none; }
.opt.dis .t14m, .opt.dis .t12.c2 { color: var(--text-tertiary); }
.opt.dis :deep(.pt) { opacity: .5; }
.rd { width: 22px; height: 22px; border-radius: 11px; box-shadow: inset 0 0 0 1.5px var(--border); display: flex; align-items: center; justify-content: center; flex: none; }
.rd.on { background: var(--brand); box-shadow: none; }
.ipt { height: 48px; padding: 0 14px; border-radius: 12px; background: var(--bg-subtle); flex: none; }
.ipt.er, .ipt.er:focus { box-shadow: inset 0 0 0 1.5px var(--danger); }
.ipt:focus { background: var(--bg-subtle); box-shadow: inset 0 0 0 1.5px var(--brand); }
.pc { background: #fff; box-shadow: inset 0 0 0 1px var(--border); }
.tp { gap: 8px; align-items: flex-start; flex: none; }
.dic { width: 56px; height: 56px; border-radius: 28px; display: flex; align-items: center; justify-content: center; flex: none; }
.dic.bad { background: var(--danger-tint); }
</style>
