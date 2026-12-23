<!-- 012 收款账户列表（Figma 012 ① ② ④ ⑤）。/main/collection?s=
     app ⑤-1 / otp ⑤-2（12-11 #19：含禁用行 ⑤-2d「解除禁用」）/ filter ⑤-3 按银行筛选 / otpNone ⑤-2c 搜索没有结果 / empty ⑤-6 还没有收款账户
     （12-11 G #16 归档：more ⑤-2b / del ⑤-4 / delBusy ⑤-5，会员不能删除 OTP 账户）change ⑤-15 更换账号 / changeBusy changeUsed changeSame 更换账号报错 / auto* 开自动交易：授权 → 支付密码 → 首次短信（12-17 19:02）
     addOk ⑤-14 短信添加成功 / cardOk ⑤-14b 带奖励卡 → 奖励卡已激活（12-11 I #30）/ addOkApp APP 激活成功 / reOtp ⑤-16a / reOtpErr ⑤-16b / reOtpExp ⑤-16c / reOtpPass ⑤-16f MoneyView 重连加 Passcode（12-12 D08）/ reApp ⑤-16d
     从添加页回来带 query：upi / bank / phone（新账户排最前「刚刚添加」）；pend=bank 表示 APP 稍后再去激活（未登录卡） -->
<template>
  <div class="page">
    <StatusBar />
    <NavBar type="sub" :title="picking ? t('选择收款账户') : t('收款账户')" @back="$router.back()" @refresh="toast(t('已刷新'))" @close="$router.push('/main')" />
    <div class="content col">
      <div class="seg row">
        <button class="seg-i t14m" :class="{ on: tab === 'APP' }" @click="tab = 'APP'">APP（{{ apps.length }}）</button>
        <button class="seg-i t14m" :class="{ on: tab === 'OTP' }" @click="tab = 'OTP'">OTP（{{ otps.length }}）</button>
      </div>

      <!-- 从卖出页「查看全部收款账户」进来：点一个账户就选中并返回（12-17） -->
      <div v-if="picking && (apps.length || otps.length)" class="pk row t12"><VIcon name="info" :size="16" /><span class="grow">{{ t('点一个账户，用它收款并回到卖出页') }}</span></div>

      <!-- ⑤-6 还没有收款账户 -->
      <div v-if="!apps.length && !otps.length" class="card em col">
        <span class="em-ic"><VIcon name="landmark" :size="28" color="#A87A00" /></span>
        <span class="t16b">{{ t('还没有收款账户') }}</span>
        <span class="t12 c2 center">{{ t('添加后才能卖出 ARB，卖出的钱会打到这里的账户') }}</span>
        <div class="em-r row"><VProtocol type="APP" /><span class="t12 c2 grow">{{ t('APP 授权（推荐）：下载并登录银行 APP 就能收款，不用验证码，每个银行 {n} 个账号', 1) }}</span></div>
        <div class="em-r row"><VProtocol type="OTP" /><span class="t12 c2 grow">{{ t('短信验证：银行注册手机号 + 验证码，同一银行可加多个') }}</span></div>
      </div>

      <!-- ⑤-1 APP 栏：每个银行 1 张卡 -->
      <template v-else-if="tab === 'APP'">
        <div class="row t12 c2" style="gap:6px"><VIcon name="shield" :size="16" color="#17A05A" />{{ t('APP 授权收款更快更稳，每个银行只能绑定 {n} 个账号', 1) }}</div>
        <div v-if="s === 'appIphone'" class="tp row"><VIcon name="info" :size="16" color="#6B727C" /><span class="t12 c2 grow">{{ t('iPhone 上只能查看 APP 账户，登录、自动交易、更换账号请用安卓手机') }}</span></div>
        <div v-for="a in apps" :key="a.bank" class="card ac col" :class="{ on: isCur(a), dis: picking && !!whyApp(a) }">
          <div class="row" style="gap:12px" :class="{ tap: picking }" @click="pickApp(a)">
            <BankIcon :name="a.bank" :size="40" />
            <span class="col grow" style="gap:2px">
              <span class="t14m">{{ a.name }}</span>
              <span class="t12 c2 num">{{ a.phone }}</span>
              <!-- 12-16（K2-079）：没用过的不显示「最近使用」 -->
              <span v-if="a.used.k !== 'never'" class="t11 c2">{{ usedText(a.used) }}</span>
            </span>
            <VTag :tone="a.state === 'on' ? 'success' : a.state === 'changing' ? 'pending' : a.state === 'lost' ? 'danger' : 'neutral'">{{ a.state === 'on' ? t('已登录') : a.state === 'lost' ? t('已断连') : a.state === 'changing' ? t('更换中') : t('未登录') }}</VTag>
            <span v-if="picking" class="radio" :class="{ on: isCur(a) }" />
          </div>
          <template v-if="a.state === 'on'">
            <div class="hr" />
            <div class="row" style="gap:12px">
              <span class="col grow" style="gap:2px"><span class="t14">{{ t('自动交易') }}</span><span class="t12 c3">{{ t('开启后，卖出时优先用这个账户自动收款') }}</span></span>
              <button class="sw" :class="{ on: a.auto }" @click="ios() || setAuto(a)"><i /></button>
            </div>
            <div class="hr" />
            <button class="row t12m c2" style="gap:4px" @click="ios() || openChange(a)"><VIcon name="refresh" :size="16" />{{ t('更换账号') }}<span class="grow" /><VIcon name="chevron-right" :size="14" color="#9EA4AC" /></button>
          </template>
          <div v-else-if="a.state === 'changing'" class="tp row pend"><VIcon name="hourglass" :size="16" /><span class="t12 grow">{{ bt('新账号 {phone} 更换中，请在 Jio APP 登录该账号；更换成功后旧账号不再收款', a.name, a.newPhone!) }}<br />{{ t('{n} 小时没登录会自动取消更换', 24) }}</span></div>
          <!-- 12-17 19:02：更换中也要有去登录的入口（钱包 APP 用连接弹框，H5 用「安装并登录」） -->
          <VButton v-if="a.state === 'changing'" variant="secondary" size="M" block @click="ios() || openApp(a)">{{ bt('去 MobiKwik APP 登录', a.name) }}</VButton>
          <!-- 登录过、现在断连的（12-17）：重连走 APP 断连弹框；从卖出页进来可以选，确认卖出时再连 -->
          <template v-if="a.state === 'lost'">
            <div class="tp row lost"><VIcon name="alert" :size="16" /><span class="t12 grow">{{ bt('PhonePe APP 已断连，重连后才能收款', a.name) }}</span></div>
            <VButton variant="secondary" size="M" block @click="ios() || (ca = a, sheet = 'reApp')">{{ t('重连 APP') }}</VButton>
          </template>
          <!-- 12-17 19:02：H5 填的号码只保留 24 小时，过期要重新添加 -->
          <template v-else-if="a.state === 'off' && a.expired">
            <div class="tp row lost"><VIcon name="alert" :size="16" /><span class="t12 grow">{{ t('超过 {n} 小时没登录，需要重新添加', 24) }}</span></div>
            <VButton variant="secondary" size="M" block @click="$router.push({ path: '/main/collection/add', query: { bank: a.bank } })">{{ t('重新添加') }}</VButton>
          </template>
          <template v-else-if="a.state === 'off'">
            <div class="tp row"><VIcon name="smartphone" :size="16" color="#6B727C" /><span class="t12 c2 grow">{{ bt('请在 MobiKwik APP 登录 {phone} 完成激活，激活后才能收款', a.name, a.phone) }}</span></div>
            <VButton variant="secondary" size="M" block @click="ios() || openApp(a)">{{ bt('去 MobiKwik APP 登录', a.name) }}</VButton>
          </template>
        </div>
      </template>

      <!-- ⑤-2 OTP 栏：搜索 + 按银行筛选 -->
      <template v-else>
        <div class="row" style="gap:8px">
          <label class="srch row grow" :class="{ on: q }">
            <VIcon name="search" :size="16" color="#9EA4AC" />
            <input v-model="q" class="t14 grow" :placeholder="t('搜索 UPI ID / 手机号')" />
            <button v-if="q" @click.prevent="q = ''"><VIcon name="x-circle" :size="16" color="#9EA4AC" /></button>
          </label>
          <button class="fb row t12m" :class="{ on: picked.length }" @click="openFilter"><VIcon name="filter" :size="16" />{{ t('银行') }}<span v-if="picked.length" class="num">{{ picked.length }}</span></button>
        </div>
        <span class="t12 c3">{{ countLine }}</span>
        <div v-if="shown.length" class="card col">
          <template v-for="(o, i) in shown" :key="o.id">
            <div v-if="i" class="hr" />
            <!-- 12-11（G #16）：会员不能删除 OTP 账户，去掉「⋯」；断连行直接显示「连接」 -->
            <div class="orow row" :class="{ tap: picking, on: isCur(o), dis: picking && o.ban }" @click="pickOtp(o)">
              <BankIcon :name="o.bank" :size="32" />
              <span class="col grow" style="gap:2px">
                <span class="n14 ellipsis">{{ o.upi }}</span>
                <span class="t12 c2 ellipsis">{{ o.name }} · {{ o.phone }}</span>
                <span class="t11" :class="o.ok && !o.ban ? 'c2' : 'cdanger'">{{ o.ban ? t('已禁用 · 不能收款，可自助解除') : o.ok ? usedText(o.used) : picking ? t('已断连') : t('已断连 · 点「连接」用短信验证码重连') }}</span>
              </span>
              <!-- 跟线上：禁用的账户点「解除禁用」→ 003-2 UPI 自助解禁 -->
              <VButton v-if="o.ban" variant="soft" size="S" @click.stop="$router.push('/sell/upiBan')">{{ t('解除禁用') }}</VButton>
              <VTag v-else-if="o.ok" tone="success">{{ t('已连接') }}</VTag>
              <VButton v-else variant="soft" size="S" @click.stop="cur = o; sheet = 'reOtp'">{{ t('连接') }}</VButton>
              <span v-if="picking" class="radio" :class="{ on: isCur(o) }" />
            </div>
          </template>
        </div>
        <div v-else class="none col">
          <span class="none-ic"><VIcon name="smartphone" :size="28" color="#A87A00" /></span>
          <span class="t16b">{{ t('没有找到相关账户') }}</span>
          <span class="t14 c2">{{ t('换个 UPI ID / 手机号或银行再试') }}</span>
        </div>
      </template>
    </div>

    <div class="bottom"><VButton block glow @click="$router.push('/main/collection/add')">{{ t('添加收款方式') }}</VButton></div>

    <!-- ⑤-3 按银行筛选（多选，只显示已添加的银行） -->
    <BottomSheet :show="sheet === 'filter'" handle :closable="false" pad="10px 16px 28px" :gap="16" @close="sheet = ''">
      <div class="col" style="gap:4px;position:relative;flex:none">
        <span class="t16b">{{ t('按银行筛选') }}</span><span class="t12 c2">{{ t('可多选，只显示已添加的银行') }}</span>
        <button class="x" @click="sheet = ''"><VIcon name="close" :size="20" color="#9EA4AC" /></button>
      </div>
      <!-- 12-17：样式同买入页「支持的 UPI 银行」，不选 = 全部 -->
      <div class="banks">
        <button v-for="b in bankStat" :key="b.bank" class="col bk" @click="toggle(b.bank)">
          <span class="bki" :class="{ on: draft.includes(b.bank) }"><BankIcon :name="b.bank" :size="40" /><i v-if="draft.includes(b.bank)" class="bkc"><VIcon name="check" :size="12" color="#1F262F" /></i></span>
          <span class="ellipsis" :class="draft.includes(b.bank) ? 't12m' : 't12'">{{ b.name }}</span><span class="t11 c3">{{ t('{n} 个', b.n) }}</span>
        </button>
      </div>
      <div class="row" style="gap:12px">
        <VButton variant="secondary" class="grow" @click="draft = []">{{ t('重置') }}</VButton>
        <VButton class="grow" @click="picked = [...draft]; sheet = ''">{{ t('确定') }}</VButton>
      </div>
    </BottomSheet>

    <!-- ⑤-2b 点「⋯」→ 操作弹层：已断连 = 连接 + 删除；已连接 = 删除 -->
    <BottomSheet :show="sheet === 'more'" handle :closable="false" pad="10px 0 0" :gap="0" @close="sheet = ''">
      <div v-if="cur" class="orow row" style="padding:12px 16px 14px">
        <BankIcon :name="cur.bank" :size="32" />
        <span class="col grow" style="gap:2px"><span class="t14m">{{ cur.upi }}</span><span class="t12 c2">{{ cur.name }} · {{ cur.phone }}</span><span class="t11 c2">{{ usedText(cur.used) }}</span></span>
        <VTag :tone="cur.ok ? 'success' : 'danger'">{{ cur.ok ? t('已连接') : t('已断连') }}</VTag>
      </div>
      <template v-if="cur && !cur.ok">
        <div class="hr" />
        <button class="act col" @click="sheet = 'reOtp'"><span class="t16m">{{ t('连接') }}</span><span class="t12 c2">{{ t('发送短信验证码，重新连接这个账户') }}</span></button>
      </template>
      <div class="hr" />
      <button class="act col" @click="askDelete"><span class="t16m cdanger">{{ t('删除') }}</span><span class="t12 c2">{{ t('需要输入支付密码；有进行中订单时不能删除') }}</span></button>
      <div class="gap8" />
      <button class="act t16m" style="padding-bottom:30px" @click="sheet = ''">{{ t('取消') }}</button>
    </BottomSheet>

    <!-- ⑤-4 删除收款账户 · 输入支付密码 -->
    <BottomSheet :show="sheet === 'del'" :closable="false" :mask-close="false" pad="16px 0 0" :gap="0" @close="sheet = ''">
      <div class="col" style="padding:0 16px 20px;gap:16px">
        <div class="row" style="justify-content:flex-end;height:20px"><button @click="sheet = ''"><VIcon name="close" :size="20" color="#9EA4AC" /></button></div>
        <div class="col" style="gap:4px;align-items:center"><span class="t16b">{{ t('删除收款账户') }}</span><span class="t12 c2">{{ t('输入支付密码确认删除，删除后不能用它收款') }}</span></div>
        <div v-if="cur" class="dc row">
          <BankIcon :name="cur.bank" :size="32" />
          <span class="col grow" style="gap:2px"><span class="t14m">{{ cur.upi }}</span><span class="t12 c2">{{ cur.name }} · {{ cur.phone }}</span><span class="t11 c2">{{ usedText(cur.used) }}</span></span>
          <VTag :tone="cur.ok ? 'success' : 'danger'">{{ cur.ok ? t('已连接') : t('已断连') }}</VTag>
        </div>
        <PinInput :value="pin" :error="pinErr" />
        <span v-if="pinErr" class="t12 cdanger center">{{ t('支付密码错误，还可以输入 {n} 次', left) }}</span>
        <button class="t12m cbt" style="align-self:center" @click="$router.push('/main/paymentPwd?s=forgot')">{{ t('忘记支付密码？') }}</button>
      </div>
      <NumKeypad @key="pinKey" @del="pin = pin.slice(0, -1); pinErr = false" />
    </BottomSheet>

    <!-- ⑤-5 有进行中订单 · 不能删除 -->
    <CenterDialog :show="sheet === 'delBusy'" @close="sheet = ''">
      <span class="dic bad"><VIcon name="lock" :size="26" color="#E5484D" /></span>
      <div class="col" style="gap:4px;align-items:center"><span class="t16b">{{ t('暂时不能删除') }}</span><span class="t12 c2 center">{{ t('{upi} 还有 {n} 笔进行中的订单，订单全部完成后才能删除', cur?.upi || '', cur?.busy || 2) }}</span></div>
      <VButton block glow @click="sheet = ''">{{ t('我知道了') }}</VButton>
      <button class="row t12m c2" style="gap:2px" @click="sheet = ''; $router.push('/order?s=buy')">{{ t('查看进行中的订单') }}<VIcon name="chevron-right" :size="14" /></button>
    </CenterDialog>

    <!-- ⑤-15 APP 更换账号（换绑） -->
    <BottomSheet :show="sheet === 'change'" handle :closable="false" pad="10px 16px 28px" :gap="16" @close="sheet = ''">
      <div class="row" style="gap:8px;justify-content:center;position:relative;flex:none">
        <BankIcon :name="ca?.bank || 'phonepe'" :size="24" /><span class="t16b">{{ bt('更换 PhonePe 账号', ca?.name || 'PhonePe') }}</span>
        <button class="x" style="top:2px" @click="sheet = ''"><VIcon name="close" :size="20" color="#9EA4AC" /></button>
      </div>
      <div class="cur row"><span class="t12 c2 grow">{{ t('当前账号') }}</span><span class="t14m num">{{ ca?.phone }}</span></div>
      <div class="fg" style="flex:none"><span class="t12m c2">{{ t('新账号（银行注册手机号）') }}</span>
      <input v-model="newPhone" class="ipt t14" :class="{ er: chErr }" inputmode="numeric" :placeholder="t('请输入新手机号')" @input="chErr = ''" />
      <span v-if="chErr" class="t12 cdanger">{{ t(chErr) }}</span></div>
      <!-- 12-18 改回同线上：更换账号也要会员注册手机号的短信验证码（rebindFakeApp，1004 停在本框重填） -->
      <MemberSmsCode :key="'ch' + chKey" v-model="chCode" />
      <div class="tip row"><VIcon name="smartphone" :size="16" color="#6B727C" /><span class="t12 c2 grow">{{ bt('提交后请在 PhonePe APP 用新账号登录，登录成功即完成更换；更换成功后旧账号不再收款', ca?.name || 'PhonePe') }}</span></div>
      <VButton block glow :variant="fmtPhone(newPhone) && chCode.length === 6 && chCode !== '000000' ? 'primary' : 'disabled'" @click="submitChange">{{ t('提交') }}</VButton>
    </BottomSheet>

    <!-- ⑤-14 添加成功 → 弹框（回到列表，新账户排最前「刚刚添加」） -->
    <CenterDialog :show="sheet === 'addOk'" @close="sheet = ''">
      <span class="dic ok"><VIcon name="check-circle" :size="26" color="#17A05A" /></span>
      <div class="col" style="gap:4px;align-items:center"><span class="t16b">{{ t('添加成功') }}</span><span class="t12 c2 center">{{ okText }}</span></div>
      <VButton block glow @click="sheet = ''; $router.push(goSell)">{{ t('去卖出') }}</VButton>
      <button class="t12m c2" @click="sheet = ''">{{ t('留在收款账户') }}</button>
    </CenterDialog>

    <!-- ⑤-14b 12-11（I #30）：有未激活奖励卡时，添加成功 → 奖励卡已激活（立即卖出 / 下次再说） -->
    <BlockDialog :show="sheet === 'cardOk'" icon="gift" :title="t('添加成功，奖励卡已激活')" :desc="t('{upi} 已添加。{n} ARB 奖励卡已激活，现在就能用它卖出', '9876543210@ybl', 500)"
      :btn="t('立即卖出')" btn-variant="sell" :link="t('下次再说')" @primary="sheet = ''; $router.push('/sell?card=1')" @secondary="sheet = ''" />

    <!-- ⑤-16 断开重连（和 003 ③ 同一套，只把「卖出」换成「收款」） -->
    <OtpConnectSheet :show="sheet === 'reOtp'" :desc="otpDesc" :init="otpInit" :init-err="otpErr" :init-left="otpLeft" :pass="cur && ['moneyview', 'slice'].includes(cur.bank) ? cur.bank : ''" :init-pass="otpPass" @close="sheet = ''" @done="connected" />
    <!-- APP：⑤-16d 起 4 种样子，12-17 和其他页统一 -->
    <AppConnectSheet :show="sheet === 'reApp'" :upi="ca ? appUpi(ca) : undefined" :phone="ca ? ca.phone : undefined" :bank="ca?.name" @close="sheet = ''" @done="appBack" />
    <!-- 「未登录」的卡去登录（12-17）：钱包 APP 用 ⑤-19b，H5 用 ⑤-10 -->
    <AppConnectSheet :show="sheet === 'logApp'" add reg :phone="ca?.newPhone || ca?.phone" :bank="ca?.name" @close="sheet = ''" @done="appBack" />
    <AppActivateSheet :show="sheet === 'logH5'" :bank="ca?.bank || 'phonepe'" :name="ca?.name || 'PhonePe'" :phone="ca?.newPhone || ca?.phone || ''" installed @close="sheet = ''" @done="appBack" />
    <!-- 开自动交易（12-17 19:02）：① 后台开了强制授权、还没授权 → 先去银行 APP 授权 ② 支付密码 ③ 新账户没过首次短信 → 短信（发到会员注册手机号）→ 开启。关闭不用验证 -->
    <AppConnectSheet :show="sheet === 'grant'" grant :bank="ca?.name" @close="sheet = ''" @done="ca && (ca.noGrant = false); openAutoPin()" />
    <BottomSheet :show="sheet === 'autoPin'" :closable="false" :mask-close="false" pad="16px 0 0" :gap="0" @close="sheet = ''">
      <div class="col" style="padding:0 16px 20px;gap:16px">
        <div class="row" style="justify-content:flex-end;height:20px"><button @click="sheet = ''"><VIcon name="close" :size="20" color="#9EA4AC" /></button></div>
        <div class="col" style="gap:4px;align-items:center"><span class="t16b">{{ t('开启自动交易') }}</span><span class="t12 c2 center">{{ t('输入支付密码确认开启') }}</span></div>
        <PinInput :value="pin" :error="pinErr" />
        <span v-if="pinErr" class="t12 cdanger center">{{ t('支付密码错误，还可以输入 {n} 次', left) }}</span>
        <button class="t12m cbt" style="align-self:center" @click="$router.push('/main/paymentPwd?s=forgot')">{{ t('忘记支付密码？') }}</button>
      </div>
      <NumKeypad @key="pinKey" @del="pin = pin.slice(0, -1); pinErr = false" />
    </BottomSheet>
    <OtpConnectSheet :show="sheet === 'autoSms'" :title="t('确认是你本人')" :desc="t('这个账户首次开启自动交易，为了资金安全，请输入注册手机 {n}****{n} 收到的验证码，填满 {n} 位自动确认', 98, 3210, 6)" @close="sheet = ''" @done="autoOn" />
  </div>
</template>

<script setup lang="ts">
import BlockDialog from '@/components/v11/BlockDialog.vue'
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import StatusBar from '@/components/v11/StatusBar.vue'
import NavBar from '@/components/v11/NavBar.vue'
import VIcon from '@/components/v11/VIcon.vue'
import VButton from '@/components/v11/VButton.vue'
import VTag from '@/components/v11/VTag.vue'
import VProtocol from '@/components/v11/VProtocol.vue'
import BankIcon from '@/components/v11/BankIcon.vue'
import BottomSheet from '@/components/v11/BottomSheet.vue'
import MemberSmsCode from '@/components/v11/MemberSmsCode.vue'
import CenterDialog from '@/components/v11/CenterDialog.vue'
import PinInput from '@/components/v11/PinInput.vue'
import NumKeypad from '@/components/v11/NumKeypad.vue'
import OtpConnectSheet from '@/components/v11/OtpConnectSheet.vue'
import AppConnectSheet from '@/components/v11/AppConnectSheet.vue'
import AppActivateSheet from '@/components/v11/AppActivateSheet.vue'
import { APP_ACCS, OTP_ACCS, bankOf, type AppAcc, type OtpAcc } from '@/mock/collection'
import { usedText, bt, maskParts, fmtPhone } from './collectionUtil'
import { available, MAX_ONE, type Acc } from '@/mock/sell'
import { sellPick } from '@/proto/sellPick'
import { pinBlocked, pinFail } from '@/proto/pinLock'
import { t } from '@/proto/i18n'
import { otpText } from '@/proto/otpText'
import { nav, proto, toast } from '@/proto/store'

const route = useRoute(); const router = useRouter()
const s = (route.query.s as string) || 'app'
const qy = route.query as Record<string, string>
const apps = reactive<AppAcc[]>(s === 'empty' ? [] : APP_ACCS.map((a) => ({ ...a })))
const otps = reactive<OtpAcc[]>(s === 'empty' ? [] : OTP_ACCS.map((o) => ({ ...o })))
const APP_STATES = ['app', 'appIphone', 'change', 'changeBusy', 'changeUsed', 'changeSame', 'offExpired', 'autoGrant', 'autoGrantNo', 'autoPin', 'autoSms', 'addOkApp', 'reApp', 'reAppSelf', 'reAppNo', 'reAppFail', 'reAppWeb', 'reAppInstall', 'pickApp', 'empty']
const tab = ref<'APP' | 'OTP'>(APP_STATES.includes(s) || qy.pend ? 'APP' : 'OTP')

// 从添加页回来：新账户排最前「刚刚添加」
let okText = ''
if (s === 'addOk') {
  const b = bankOf(qy.bank || 'phonepe'); const phone = qy.phone || '+91 98****3210'
  const upi = qy.upi || `${phone.replace(/\D/g, '').slice(-10)}@${b.upi}`
  otps.unshift({ id: 'new', upi, bank: b.key, name: b.name, phone, ok: true, used: { k: 'just', ts: 99 } })
  okText = t('{upi}（PhonePe · 短信验证）已添加，可以用来卖出收款了', upi).replace('PhonePe', b.name)
}
if (s === 'addOkApp' || qy.pend) {
  const b = bankOf(qy.bank || qy.pend || 'airtel'); const phone = qy.phone || '+91 98****3210'
  const old = apps.findIndex((a) => a.bank === b.key); if (old >= 0) apps.splice(old, 1)
  apps.unshift({ bank: b.key, name: b.name, phone, used: { k: 'just', ts: 99 }, state: qy.pend ? 'off' : 'on', auto: false, fresh: true })
  okText = bt('{phone}（PhonePe · APP 授权）已激活，可以用来卖出收款了', b.name, phone)
}

// 新加的 APP 账户第一次卖出要过一次短信（003 ③ad），带 new=1
const goSell = s === 'addOkApp' ? '/sell?new=1' : '/sell'

// 选收款账户（卖出页进来，?pick=当前账户&proto=）：点了记下账户，回卖出页选中。不能选的点了 Toast 说原因，规则同卖出页的弹层；断连的 OTP / APP 账户能选，确认卖出时再连接
const picking = !!qy.pick || s === 'pickApp' || s === 'pickOtp'
const curKey = qy.pick || 'rahul.k@ybl'; const curProto = qy.proto || (s === 'pickOtp' ? 'OTP' : 'APP')
if (picking && qy.proto) tab.value = qy.proto === 'OTP' ? 'OTP' : 'APP'
if (picking) apps.forEach((a) => { a.auto = a.bank === 'paytm' }) // 演示：开着自动交易的那张不能选
const appUpi = (a: AppAcc) => (a.bank === 'phonepe' ? 'rahul.k@ybl' : `${maskParts(a.phone.replace('+91', '')).join('****')}@${bankOf(a.bank).upi}`)
const isCur = (a: AppAcc | OtpAcc) => picking && ('upi' in a ? curProto === 'OTP' && a.upi === curKey : curProto === 'APP' && appUpi(a) === curKey)
const whyApp = (a: AppAcc) => (s === 'appIphone' ? 'iPhone 不支持用 APP 账户收款' : a.state === 'changing' ? '这个账户正在更换账号，完成后才能收款' : a.state === 'off' ? '这个账户还没激活，激活后才能收款' : a.auto ? '这个账户开着自动交易，关闭后才能手动卖出' : '')
if (picking) apps.sort((a, b) => +!!whyApp(a) - +!!whyApp(b)) // 能选的在前
const choose = (acc: Acc) => { sellPick.acc = acc; sellPick.draft ||= { amount: Math.min(Math.floor(available / 100) * 100, MAX_ONE), card: false, noticeDone: true, accId: 'a1' }; if (history.state?.back?.startsWith('/sell')) router.back(); else router.replace('/sell') }
const pickApp = (a: AppAcc) => { if (!picking) return; const w = whyApp(a); if (w) return toast(t(w), false); choose({ id: `c-${a.bank}`, upi: appUpi(a), bank: a.bank, proto: 'APP', ok: a.state !== 'lost' }) }
const pickOtp = (o: OtpAcc) => { if (!picking) return; if (o.ban) return toast(t('这个账户已被禁用，解除禁用后才能收款'), false); choose({ id: `c-${o.id}`, upi: o.upi, bank: o.bank, proto: 'OTP', ok: o.ok, phone: maskParts(o.phone).join('****') }) }

// OTP 栏：已连接在前，同组最近使用在前；搜索 UPI ID / 手机号；按银行多选
const q = ref(s === 'otpNone' ? '98' : '')
const picked = ref<string[]>([]); const draft = ref<string[]>([])
const sorted = computed(() => [...otps].sort((a, b) => (+b.ok - +a.ok) || (b.used.ts - a.used.ts)))
const shown = computed(() => {
  if (s === 'otpNone') return []
  const k = q.value.trim().toLowerCase(); const kd = k.replace(/\D/g, '')
  return sorted.value.filter((o) => (!picked.value.length || picked.value.includes(o.bank)) &&
    (!k || o.upi.toLowerCase().includes(k) || (kd && o.phone.replace(/\D/g, '').includes(kd))))
})
const bankStat = computed(() => {
  const m: Record<string, { bank: string; name: string; n: number }> = {}
  sorted.value.forEach((o) => { (m[o.bank] ||= { bank: o.bank, name: o.name, n: 0 }).n++ })
  return Object.values(m).sort((a, b) => b.n - a.n)
})
const countLine = computed(() => {
  const names = picked.value.length ? bankStat.value.filter((b) => picked.value.includes(b.bank)).map((b) => b.name).join('、') : ''
  if (q.value.trim()) return names ? t('找到 {n} 个账户 · {name}', shown.value.length, names) : t('找到 {n} 个账户 · 全部银行', shown.value.length)
  if (names) return t('共 {n} 个账户 · {name}', shown.value.length, names)
  return t('共 {n} 个账户 · 全部银行 · 已连接在前，最近使用在前', shown.value.length)
})
const openFilter = () => { draft.value = [...picked.value]; sheet.value = 'filter' }
const toggle = (b: string) => { draft.value = draft.value.includes(b) ? draft.value.filter((x) => x !== b) : [...draft.value, b] }

// 弹层
const sheet = ref('')
const cur = ref<OtpAcc | null>(null)
const openMore = (o: OtpAcc) => { cur.value = o; sheet.value = 'more' }
const askDelete = () => {
  if (cur.value?.busy) { sheet.value = 'delBusy'; return }
  if (pinBlocked()) return
  pin.value = ''; pinErr.value = false; sheet.value = 'del'
}
// 删除：支付密码 4 位，输满自动校验；0000 演示输错
const pin = ref(''); const pinErr = ref(false); const left = ref(2)
const pinKey = (k: string) => {
  if (pin.value.length >= 4) { if (!pinErr.value) return; pin.value = '' }
  pinErr.value = false; pin.value += k
  if (pin.value.length === 4) setTimeout(() => {
    if (pin.value === '0000') { left.value = pinFail(); if (!left.value) { pin.value = ''; sheet.value = ''; return } pinErr.value = true; return }
    if (sheet.value === 'autoPin') return ca.value?.fresh ? (sheet.value = 'autoSms') : autoOn()
    const i = otps.findIndex((o) => o.id === cur.value?.id); if (i >= 0) otps.splice(i, 1)
    sheet.value = ''; toast(t('已删除'))
  }, 250)
}
// 连接（OTP）
const otpDesc = computed(() => {
  const o = cur.value || otps.find((x) => !x.ok)!; const [a, b] = maskParts(o?.phone || '9800001234')
  return otpText(o?.upi || '', `${a}****${b}`, ['moneyview', 'slice'].includes(o?.bank || '') ? 'pass' : 'sent')
})
const otpInit = ref(''); const otpErr = ref(''); const otpLeft = ref(60)
const otpPass = ref('')
const connected = () => { if (cur.value) { cur.value.ok = true } sheet.value = ''; toast(t('连接成功')) }
// APP
const appBack = () => { if (ca.value && ca.value.state !== 'on') { if (ca.value.newPhone) { ca.value.phone = ca.value.newPhone; ca.value.newPhone = '' } ca.value.state = 'on'; ca.value.auto = false } sheet.value = ''; toast(t('连接成功')) }
const ca = ref<AppAcc | null>(null); const newPhone = ref('')
// 12-16（K2-079）：iPhone 能看到 APP 账户，点登录 / 自动交易 / 更换账号都提示不支持
const ios = () => { if (s !== 'appIphone') return false; toast(t('iPhone 不支持这个操作，请用安卓手机'), false); return true }
// 自动交易（12-17 19:02）
const openAutoPin = () => { if (pinBlocked()) return; pin.value = ''; pinErr.value = false; sheet.value = 'autoPin' }
const setAuto = (a: AppAcc) => { ca.value = a; if (a.auto) { a.auto = false; return toast(t('已关闭自动交易')) } if (a.noGrant) sheet.value = 'grant'; else openAutoPin() }
const autoOn = () => { if (ca.value) { ca.value.auto = true; ca.value.fresh = false } sheet.value = ''; toast(t('已开启自动交易')) }
// 更换账号报错（12-17 19:02）：同号、已被使用（1124）、有进行中的订单（1027）。原型：输 00000 开头演示已被使用
const chErr = ref('')
const CH = { same: '新账号和当前账号一样，请换一个手机号', used: '这个手机号已被使用，请换一个', busy: '有进行中的订单，完成后才能更换' }
const chCode = ref(''); const chKey = ref(0)
const openChange = (a: AppAcc) => { ca.value = a; newPhone.value = ''; chErr.value = ''; chCode.value = ''; chKey.value++; sheet.value = 'change' }
const submitChange = () => {
  const p = fmtPhone(newPhone.value); if (!p || !ca.value || chCode.value.length < 6 || chCode.value === '000000') return
  const tail = (x: string) => x.replace(/\D/g, '').slice(-4)
  if (tail(p) === tail(ca.value.phone)) { chErr.value = CH.same; return }
  if (p.includes('00000')) { chErr.value = CH.used; return }
  ca.value.state = 'changing'; ca.value.newPhone = p; sheet.value = ''; toast(t('已提交'))
}
const openApp = (a: AppAcc) => { ca.value = a; sheet.value = proto.end === 'app' ? 'logApp' : 'logH5' }

// 状态面板直达
const FIG = { upi: 'rahulkumar@ibl' }
const pickCur = () => { cur.value = otps.find((o) => o.upi === FIG.upi) || null }
const INIT: Record<string, () => void> = {
  filter: () => { draft.value = ['phonepe']; sheet.value = 'filter' },
  change: () => { ca.value = apps[0]; sheet.value = 'change' },
  changeSame: () => { openChange(apps[0]); chCode.value = '482916'; newPhone.value = '+91 98765 43210'; chErr.value = CH.same },
  changeUsed: () => { openChange(apps[0]); chCode.value = '482916'; newPhone.value = '+91 77000 00121'; chErr.value = CH.used },
  changeBusy: () => { openChange(apps[0]); chCode.value = '482916'; newPhone.value = '+91 77329 92121'; chErr.value = CH.busy },
  offExpired: () => { const a = apps.find((x) => x.state === 'off')!; a.expired = true; apps.splice(apps.indexOf(a), 1); apps.unshift(a) },
  autoGrant: () => { ca.value = apps[1]; sheet.value = 'grant' },
  autoGrantNo: () => INIT.autoGrant(),
  autoPin: () => { ca.value = apps[1]; openAutoPin(); pin.value = '12' },
  autoSms: () => { ca.value = apps[1]; sheet.value = 'autoSms' },
  addOk: () => { sheet.value = qy.card ? 'cardOk' : 'addOk' },
  cardOk: () => { sheet.value = 'cardOk' },
  addOkApp: () => { sheet.value = 'addOk' },
  // 12-12（D08）：MoneyView / Slice 重连多一项 4 位 Passcode
  reOtpPass: () => { cur.value = { ...OTP_ACCS[3], upi: '98****5521@mvw', phone: '+91 98000 05521', bank: 'moneyview', name: 'MoneyView' }; otpInit.value = '482916'; otpPass.value = '73'; sheet.value = 'reOtp' },
  reOtp: () => { cur.value = { ...OTP_ACCS[3], upi: '98****1234@paytm', phone: '+91 98000 01234', bank: 'paytm', name: 'Paytm' }; otpInit.value = '4829'; sheet.value = 'reOtp' },
  reOtpErr: () => { INIT.reOtp(); otpInit.value = '482916'; otpErr.value = t('验证码错误，请重新输入'); otpLeft.value = 48 },
  reOtpExp: () => { INIT.reOtp(); otpInit.value = '482916'; otpErr.value = t('验证码已过期，请重新发送'); otpLeft.value = 0 },
  reOtpSendFail: () => INIT.reOtp(),
  reOtpVerFail: () => INIT.reOtp(),
  reApp: () => { ca.value = apps.find((x) => x.state === 'lost'); sheet.value = 'reApp' },
  reAppSelf: () => { ca.value = { bank: 'paytmbiz', name: 'Paytm Business', phone: '+91 98****3210', used: { k: 'date', d: '12-06', v: '19:25', ts: 6 }, state: 'lost' }; sheet.value = 'reApp' },
  reAppNo: () => { ca.value = apps.find((x) => x.state === 'lost'); sheet.value = 'reApp' },
  reAppFail: () => { ca.value = apps.find((x) => x.state === 'lost'); sheet.value = 'reApp' },
  reAppWeb: () => { ca.value = apps.find((x) => x.state === 'lost'); sheet.value = 'reApp' },
  reAppInstall: () => { ca.value = apps.find((x) => x.state === 'lost'); sheet.value = 'reApp' },
}
if (!nav.back) INIT[s]?.()
</script>

<style scoped>
.page { min-height: 100vh; display: flex; flex-direction: column; }
.content { padding: 8px 16px 24px; gap: 16px; flex: 1; }
.seg { height: 48px; padding: 4px; gap: 4px; border-radius: 999px; background: #fff; flex: none; }
.seg-i { flex: 1; height: 40px; border-radius: 999px; color: var(--text-secondary); }
.seg-i.on { background: var(--brand); color: var(--text-primary); }
.hr { height: 1px; background: var(--border); flex: none; }
.ac { padding: 16px; gap: 12px; }
.sw { width: 40px; height: 24px; border-radius: 12px; background: var(--border); position: relative; flex: none; transition: background .2s; }
.sw i { position: absolute; left: 2px; top: 2px; width: 20px; height: 20px; border-radius: 10px; background: #fff; box-shadow: 0 1px 3px rgba(31, 38, 47, .2); transition: left .2s; }
.sw.on { background: var(--brand); } .sw.on i { left: 18px; }
.tp { padding: 12px; gap: 8px; border-radius: 12px; background: var(--bg-subtle); align-items: flex-start; flex: none; }
.tp.lost { background: var(--danger-tint); color: var(--danger); }
.tp.pend { background: var(--pending-tint); color: var(--pending); }
.srch { height: 44px; padding: 0 14px; gap: 8px; border-radius: 999px; background: var(--bg-subtle); }
.srch.on { background: var(--bg-subtle); box-shadow: inset 0 0 0 1px var(--brand); }
.srch input::placeholder { color: var(--text-tertiary); }
.fb { height: 42px; padding: 0 12px; gap: 4px; border-radius: 999px; background: #fff; box-shadow: inset 0 0 0 1px var(--border); flex: none; }
.fb.on { background: var(--brand-tint); box-shadow: inset 0 0 0 1px var(--brand); color: var(--brand-text); }
.orow { padding: 14px 16px; gap: 12px; background: #fff; }
.pk { padding: 10px 12px; gap: 8px; border-radius: 12px; background: var(--info-tint); color: var(--info); flex: none; }
.tap { cursor: pointer; }
.ac.on { background: var(--brand-tint); box-shadow: inset 0 0 0 1.5px var(--brand); } .orow.on { background: var(--brand-tint); }
.radio { width: 20px; height: 20px; border-radius: 10px; box-shadow: inset 0 0 0 1.5px var(--border); flex: none; }
.radio.on { box-shadow: inset 0 0 0 6px var(--brand); }
.dis .radio { background: var(--bg-subtle); } .dis .t14m:first-child { color: var(--text-tertiary); }
.mo { width: 20px; height: 20px; flex: none; }
.none { align-items: center; gap: 12px; padding: 48px 0 0; text-align: center; }
.none-ic, .em-ic { width: 64px; height: 64px; border-radius: 32px; background: var(--brand-tint-strong); display: flex; align-items: center; justify-content: center; margin-bottom: 8px; }
.em { padding: 32px 16px 24px; gap: 16px; align-items: center; }
.em-ic { margin-bottom: 0; } .em-r + .em-r { margin-top: -16px; }
.em-r { align-self: stretch; padding: 14px 0; gap: 12px; border-top: 1px solid var(--border); align-items: flex-start; }
.tip { gap: 8px; align-items: flex-start; flex: none; }
.banks { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px 10px; }
.bk { align-items: center; gap: 4px; min-width: 0; }
.bk .ellipsis { max-width: 100%; }
.bki { width: 52px; height: 52px; border-radius: 26px; display: flex; align-items: center; justify-content: center; position: relative; }
.bki.on { background: var(--brand-tint); box-shadow: inset 0 0 0 2px var(--brand); }
.bkc { position: absolute; right: -2px; bottom: 0; width: 18px; height: 18px; border-radius: 9px; background: var(--brand); box-shadow: 0 0 0 1.5px #fff; display: flex; align-items: center; justify-content: center; }
.bottom { position: sticky; bottom: 0; padding: 12px 16px 28px; background: #fff; border-top: 1px solid var(--border); }
.x { position: absolute; right: 0; top: 0; }
.act { padding: 14px 16px; gap: 2px; align-items: center; background: #fff; width: 100%; }
.gap8 { height: 8px; background: var(--bg-subtle); flex: none; }
.dc { padding: 12px; gap: 12px; border-radius: 12px; background: var(--bg-subtle); }
.dic { width: 56px; height: 56px; border-radius: 28px; display: flex; align-items: center; justify-content: center; flex: none; }
.dic.bad { background: var(--danger-tint); } .dic.ok { background: var(--success-tint); }
.cur { padding: 10px 14px; gap: 8px; border-radius: 12px; background: var(--bg-subtle); flex: none; }
.ipt { height: 48px; padding: 0 14px; border-radius: 12px; background: var(--bg-subtle); flex: none; }
.ipt.er, .ipt.er:focus { box-shadow: inset 0 0 0 1.5px var(--danger); }
.ipt:focus { background: var(--bg-subtle); box-shadow: inset 0 0 0 1.5px var(--brand); }
</style>
