<!-- 021 收银台（Figma 021，金色一屏）。路由 /order/cashier?s=
     OTP-UPI：otp ⑮-1 / otpSent ⑮-2 / otpFilled ⑮-3 / otpUtrShort ⑮-3b / otpWallet ⑮-20
     BANK：bank ⑮-6 / bankFilled ⑮-7 / bankFail ⑮-7b      USDT：usdt ⑮-13 / usdtCopied ⑮-14
     APP 银行：app ⑮-16 / appIphone ⑮-16b / appCard ⑮-16c / appLogin ⑮-16d；付完：appConfirm ⑮-17 / appSuccess ⑮-18 / appFail ⑮-19
     12-16 晚：otpLock ⑮-31 换成已添加但断连的账户（手机号自动带出、不能改）；12-17 21:08 APP 收银台不能更换账户（⑮-32 删）
     从买入 / 抢单进来带 &ch= 栏目 &amt= 金额 &acc= 付款账户 &w= 其他支付 APP（见 proto/grab.ts cashierUrl）
     12-17 19:02：appWakeFail 唤醒失败 / appWakeWeb 聊天软件里打不开（仅 H5）/ otpLinkedOff 已连接的 OTP 提交时失效
     取消 → cancel ⑯-10 选取消原因（OTP-UPI 收银台为底）
     12-11 补：otpPass ⑮-21 Passcode（MoneyView / Slice）/ otpVoucher ⑮-22 上传付款凭证 / otpNotice ⑮-23 注意·核对收款地址（3 秒）
               otpRemind ⑮-24 提交前重要提醒（3 秒）/ cancelAsk ⑮-25 取消二次确认 / expired / appExpired ⑮-33 支付超时 / loadFail 加载失败 / appNoCd 自动进来不倒计时 / appUtrReq ⑮-16e APP UTR 必填
     买入 UPI（内部商户）：upi ⑳-1 / upiOpened ⑳-2 / upiCopied ⑳-3
     付完的订单详情可带 &ch= 买入通道（OTP-UPI / BANK / UPI 栏目），默认 APP 银行 -->
<template>
  <OrderResult v-if="result" :status="result" :channel="channel" :wallet="wallet.upi || wallet.name" :amount="amount" />
  <div v-else class="page">
    <div class="bg-glow" />
    <StatusBar />
    <!-- 顶栏：返回 / ARWallet / 联系客服 -->
    <div class="top row">
      <button class="row" @click="$router.back()"><VIcon name="back" :size="24" /></button>
      <span class="grow" /><span class="logo"><b class="cgold">AR</b>Wallet</span><span class="grow" />
      <button class="cs row t12m" @click="toast(t('已打开 LiveChat'))"><VIcon name="g-headset" :size="16" color="#A87A00" />{{ t('联系客服') }}</button>
    </div>

    <!-- 12-16（K1-348）：加载失败 → 不显示二维码和付款按钮 -->
    <div v-if="loadFail" class="content col lf">
      <span class="lf-ic"><VIcon name="alert" :size="28" color="#6B727C" /></span>
      <span class="t16b">{{ t('加载失败，请刷新重试') }}</span>
      <VButton size="M" style="width:160px;margin-top:4px" @click="loadFail = false; toast(t('已刷新'))">{{ t('刷新') }}</VButton>
    </div>
    <div v-if="!loadFail" class="content col">
      <!-- 金额卡 -->
      <div class="wc amt row">
        <!-- 12-18 预评审 N42：金额不截断，放不下就缩小字号 -->
        <span :class="amtText.length > 10 ? 'n22' : 'n30'" style="white-space:nowrap">{{ amtText }}</span>
        <button class="row" @click="toast(t('已复制'))"><VIcon name="copy" :size="18" color="#6B727C" /></button>
        <span class="grow" />
        <span class="col" style="align-items:flex-end"><span class="t12 c2 nowrap">{{ t('剩余付款时间') }}</span><span class="n17 cdanger">{{ mmss }}</span></span>
      </div>

      <!-- 收款信息：扫码（OTP-UPI / 买入 UPI）-->
      <section v-if="kind === 'otp' || kind === 'upi'" class="sec col">
        <h3 class="row"><i />{{ t('用手机扫码付款') }}</h3>
        <div class="wc col qr-box" style="align-items:center">
          <img :src="qrUpi" class="qr" :style="{ width: kind === 'upi' ? '220px' : '163px', height: kind === 'upi' ? '220px' : '163px' }" alt="" />
          <button class="row n14" style="gap:6px" @click="copyUpi">{{ RECV_UPI }}<VIcon name="copy" :size="16" color="#6B727C" /></button>
          <span class="t12 c2 lines">{{ t('{n} 请用另一台设备上的付款 APP 扫码\n{n} 用本机相册识别二维码，付款金额可能受限（≤{n}）', '1.', '2.', '2,000') }}</span>
        </div>
      </section>

      <!-- 收款信息：银行账户（BANK）/ 收款人（APP 银行） -->
      <section v-if="kind === 'bank' || kind === 'app'" class="sec col">
        <h3 class="row"><i />{{ kind === 'bank' ? t('转账到这个银行账户') : t('收款信息') }}</h3>
        <div class="wc col" style="padding:4px 16px 12px;gap:10px">
          <div class="kvs col">
            <div v-for="f in kvs" :key="f.k" class="kv row">
              <span class="t12 c3 grow nowrap">{{ t(f.k) }}</span>
              <span class="t14 nowrap" :class="{ b: f.b }">{{ f.v }}</span>
              <button v-if="kind === 'bank'" class="row" @click="toast(t('已复制'))"><VIcon name="copy" :size="14" color="#6B727C" /></button>
            </div>
          </div>
          <span v-if="kind === 'bank'" class="t12 c3 lines">{{ t('{n} 转账金额必须是 ₹ {n}，多一分少一分都会失败\n{n} {n} 项都能点复制，粘贴到付款 APP 里', '1.', fmt(amount), '2.', 4) }}</span>
          <span v-else class="t12 c3">{{ t('点「去付款」会打开 APP，信息已自动带入，确认金额后付款即可') }}</span>
        </div>
      </section>

      <!-- USDT：扫码或复制地址 → 等待到账 → 转账网络 -->
      <template v-if="kind === 'usdt'">
        <section class="sec col">
          <h3 class="row"><i />{{ t('扫码或复制地址转账') }}</h3>
          <div class="wc col qr-box" style="align-items:center">
            <img :src="qrUsdt" class="qr" style="width:187px;height:187px" alt="" />
            <span class="col" style="gap:4px;align-items:center"><span class="t12 c3">{{ t('钱包地址') }}</span><span class="n14 addr">{{ addr }}</span></span>
            <VButton variant="soft" size="S" style="margin-top:-4px" @click="copyAddr">{{ t('复制地址') }}</VButton>
            <span class="t12 c2 lines">{{ t('{n} 最少转 {n} USDT，少于 {n} 不会到账\n{n} 只能转 USDT，转其他币种资产找不回', '1.', 100, 100, '2.') }}</span>
          </div>
        </section>
        <section class="sec col" style="gap:6px">
          <h3 class="row"><i />{{ t('等待到账') }}</h3>
          <div class="wc col" style="padding:12px 14px;gap:6px">
            <div class="wait row"><VIcon name="hourglass" :size="16" />{{ t('还没收到转账') }}</div>
            <span class="t12 c3">{{ t('转账后不用回填，系统查到链上到账会自动完成订单') }}</span>
          </div>
        </section>
        <section class="sec col">
          <h3 class="row"><i />{{ t('转账网络') }}</h3>
          <div class="wc pay row">
            <img :src="net === 'BEP20' ? bnbLogo : trxLogo" style="width:40px;height:40px;flex:none" alt="" />
            <span class="col grow" style="gap:2px;min-width:0"><span class="row" style="gap:8px"><span class="t14m grow">USDT-{{ net }}</span><span class="t12m c2 nowrap">{{ t('{n} USDT = {n} ARB', 1, net === 'BEP20' ? 89 : 91) }}</span></span><span class="t12 c3 ellipsis">{{ net === 'BEP20' ? t('BNB Smart Chain · 下单时已选好，不能更改') : t('TRON · 下单时已选好，不能更改') }}</span></span>
          </div>
        </section>
      </template>

      <!-- 买入 UPI：选择付款账户（唤醒 APP，插画底）→ 输入 UTR -->
      <template v-if="kind === 'upi'">
        <section class="sec col">
          <h3 class="row"><i />{{ t('选择付款账户') }}</h3>
          <div class="row" style="gap:10px">
            <button v-for="a in UPI_APPS" :key="a.id" class="wake row" :class="[a.id, { on: opened === a.id }]" @click="openApp(a.id)">
              <BankIcon :name="a.id" :size="32" /><span class="wk-t">{{ a.name }}</span>
              <span v-if="opened === a.id" class="opened row"><VIcon name="check" :size="10" color="#fff" />{{ t('已打开') }}</span>
            </button>
          </div>
        </section>
        <section class="sec col" style="gap:6px">
          <h3 class="row"><i />{{ t('输入 UTR') }}</h3>
          <input v-model="utr" class="ipt t14" inputmode="numeric" maxlength="12" :placeholder="t('请输入 {n} 位 UTR 数字', 12)" @input="utr = utr.replace(/\D/g, '')" />
          <span class="t12 b cdanger">{{ t('不回填 UTR，订单会 {n}% 失败', 100) }}</span>
          <span class="t12 b cdanger">{{ t('不要对同一笔订单重复付款') }}</span>
        </section>
      </template>

      <!-- OTP-UPI / BANK：回填付款信息（UTR → 手机号 + 验证码） -->
      <section v-if="kind === 'otp' || kind === 'bank'" class="sec col" style="gap:6px">
        <h3 class="row"><i />{{ t('回填付款信息') }}</h3>
        <input v-model="utr" class="ipt t14" inputmode="numeric" maxlength="12" :placeholder="t('请输入 {n} 位 UTR 数字', 12)" @input="utr = utr.replace(/\D/g, '')" />
        <div v-if="!linked" class="row" style="gap:10px">
          <input v-model="phone" class="ipt t14" :class="{ lock: locked }" :readonly="locked" :style="sent ? 'width:136px;flex:none' : 'flex:1 1 0'" inputmode="numeric" maxlength="11" :placeholder="t('付款手机号（{n} 位）', 10)" @input="phone = fmtPhone(phone)" @click="locked && toast(t('手机号是这个账户绑定的，不能修改'), false)" />
          <label v-if="sent" class="ipt code row grow">
            <input v-model="code" class="t14 grow" inputmode="numeric" maxlength="6" :placeholder="t('短信验证码')" @input="code = code.replace(/\D/g, '')" />
            <span v-if="left > 0" class="t12m cbt nowrap">{{ t('重新发送（{n}s）', left) }}</span>
            <button v-else class="t12m cbt nowrap" @click.prevent="send">{{ t('重新发送') }}</button>
          </label>
          <VButton v-else :variant="phoneOk ? 'soft' : 'disabled'" style="height:48px;min-width:128px" @click="phoneOk && send()">{{ t('发送验证码') }}</VButton>
        </div>
        <!-- 12-11 二次确认 #12（K-Q02）：两个 OTP 申诉入口 —— ① 收不到短信（⑮-27）② 收到短信但验证不通过（⑮-28），点了进申诉页（线上换皮），订单卡住不失败 -->
        <span v-if="linked" class="t12 csuc ellipsis">{{ t('付款账户已连接 OTP，免填手机号和验证码') }}</span>
        <!-- 12-16（K1-149）：后端返回 showOtpAppealButton 才显示「我要申诉」，点了进统一申诉页；小字可以换行 -->
        <span v-else-if="verifyFail" class="t12 cdanger">{{ t('验证码验证不通过？') }}<button class="cbt ul" @click="appeal('fail')">{{ t('我要申诉') }}</button></span>
        <span v-else-if="sent && canAppeal" class="t12 c3">{{ sentHint[0] }}<button class="cbt ul" @click="appeal('nosms')">{{ sentHint[1] }}</button></span>
        <span v-else-if="sent" class="t12 c3">{{ t('验证码已发到 {n}，{n} 分钟内有效', maskPh(phone), 5) }}</span>
        <span v-else-if="locked" class="t12 c3 ellipsis">{{ t('手机号是这个账户绑定的，不能修改') }}</span>
        <span v-else-if="noAcc" class="t12 c3 ellipsis">{{ t('先选付款账户，再填它绑定的手机号') }}</span>
        <span v-else class="t12 c3 ellipsis">{{ t('填 {name} 绑定的手机号，要和 UTR 的付款账户一致', wallet.name) }}</span>
        <!-- 12-11（G #8）：付款账户是 MoneyView / Slice 时多一项 Passcode / PIN（4 位数字） -->
        <input v-if="needPass && sent" v-model="pass" class="ipt t14" inputmode="numeric" maxlength="4" :placeholder="wallet.id === 'slice' ? t('请输入 Slice PIN 码（{n} 位数字）', 4) : t('请输入 MoneyView Passcode（{n} 位数字）', 4)" @input="pass = pass.replace(/\D/g, '')" />
        <span class="t12 b cdanger">{{ t('不回填 UTR，订单会 {n}% 失败', 100) }}</span>
        <span class="t12 b cdanger">{{ t('不要对同一笔订单重复付款') }}</span>
      </section>

      <!-- 12-11（G #9）：奖励订单（手动卖单）→ 上传支付凭证 -->
      <section v-if="voucher" class="sec col">
        <h3 class="row"><i />{{ t('上传支付凭证') }}</h3>
        <div class="wc row" style="padding:12px 16px;gap:12px">
          <span class="t12 c2 grow">{{ t('本订单是奖励订单。付款后上传付款截图，审核通过可额外获得 {n} ARB', 20) }}</span>
          <button class="up col" :class="{ done: voucherDone }" @click="voucherDone = true; toast(t('已上传'))">
            <VIcon :name="voucherDone ? 'check-circle' : 'camera'" :size="22" :color="voucherDone ? '#17A05A' : '#A87A00'" /><span class="t11m">{{ voucherDone ? t('已上传') : t('上传截图') }}</span>
          </button>
        </div>
      </section>

      <!-- APP 银行：回填 UTR（选填 / 必填按后台开关，I #28） -->
      <section v-if="kind === 'app'" class="sec col" style="gap:6px">
        <h3 class="row"><i />{{ utrRequired ? t('回填 UTR（必填）') : t('回填 UTR（选填）') }}</h3>
        <input v-model="utr" class="ipt t14" inputmode="numeric" maxlength="12" :placeholder="t('请输入 {n} 位 UTR 数字', 12)" @input="utr = utr.replace(/\D/g, '')" />
        <span class="t12" :class="utrRequired ? 'cdanger' : 'c3'">{{ utrRequired ? t('必填：不填 {n} 位 UTR 不能点「我已支付」', 12) : t('付完后填上 {n} 位 UTR，确认会更快', 12) }}</span>
      </section>

      <!-- 付款账户 -->
      <section v-if="kind !== 'usdt' && kind !== 'upi'" class="sec col">
        <h3 class="row"><i />{{ t('付款账户') }}</h3>
        <!-- ⑮-32 还没选付款账户（12-22 H5-R2-14，同线上 #1035）：空样式，点了打开选付款账户；选好前「提交」置灰 -->
        <div v-if="noAcc" class="wc pay row" role="button" @click="openWallet">
          <span class="na"><VIcon name="g-card" :size="22" /></span>
          <span class="col grow" style="gap:2px;min-width:0"><span class="t14m">{{ t('还没选付款账户') }}</span><span class="t12 c3 ellipsis">{{ t('选好后才能提交') }}</span></span>
          <VButton variant="soft" size="S">{{ t('去选择') }}</VButton>
        </div>
        <div v-else class="wc pay row">
          <BankIcon :name="wallet.id" :size="40" />
          <span class="col grow" style="gap:2px;min-width:0">
            <UpiText class="t14m" :v="wallet.upi || wallet.name" />
            <span class="t12 ellipsis" :class="linked && kind !== 'app' ? 'csuc' : 'c3'">{{ kind === 'app' ? nm(t('用 PhonePe APP 付款')) : linked ? t('已连接 OTP，免填验证码') : kind === 'bank' && !wallet.upi ? t('注册手机号 {n} {n} · 用它转账', ...BANK_PHONE) : t('用这个 APP 付款，支持所有 UPI') }}</span>
          </span>
          <VButton v-if="kind !== 'app'" variant="soft" size="S" @click="openWallet">{{ t('更换') }}</VButton>
        </div>
        <!-- 12-17 19:02：手机上登的可能是别的账号，或打开的是正版，付款前先核对 -->
        <div v-if="kind === 'app'" class="mustpay row t12"><VIcon name="alert" :size="16" /><span class="grow">{{ t('只能用 {upi} 付款。打开后先核对登录的账号，不是它就不要付，不然订单会失败。', wallet.upi || 'rahul.k@ybl') }}</span></div>
      </section>

      <!-- 付款须知（直接展开） -->
      <section v-if="notices.length" class="sec col">
        <h3 class="row"><i />{{ t('付款须知') }}</h3>
        <div class="wc col notice">
          <span v-for="(n, i) in notices" :key="i" class="t12 c2">{{ i + 1 }}. {{ Array.isArray(n) ? t(...n) : t(net === 'BEP20' && n.includes('TRC20') ? '必须用 BNB Smart Chain（BEP20）网络转账，网络选错资产找不回' : n) }}</span>
        </div>
      </section>
    </div>

    <!-- 底部固定栏 -->
    <div v-if="!loadFail" class="bottom col">
      <span v-if="iphone" class="t12 cdanger center">{{ t('该功能目前仅支持安卓手机，请在安卓手机上操作') }}</span>
      <VButton v-if="kind === 'usdt'" block @click="copyAddr">{{ t('复制钱包地址') }}</VButton>
      <div v-else-if="kind === 'app'" class="row" style="gap:10px">
        <VButton variant="secondary" style="width:112px" @click="paid">{{ t('我已支付') }}</VButton>
        <VButton :variant="iphone ? 'disabled' : 'primary'" glow class="grow" @click="goPay">{{ noCd || payLeft <= 0 ? t('去付款') : t('去付款（{n}s）', payLeft) }}</VButton>
      </div>
      <div v-else class="row" style="gap:10px">
        <VButton variant="secondary" style="width:112px" @click="cancel">{{ t('取消') }}</VButton>
        <VButton :variant="canSubmit ? 'primary' : 'disabled'" class="grow" @click="submit">{{ utr ? t('提交') : t('提交（UTR 未输入）') }}</VButton>
      </div>
    </div>

    <!-- ⑮-20 更换付款账户（12-16 K1-146）：用买入的「选付款账户」弹层，已连接的在前、不含 APP 协议账户；收款二维码和 UPI 不变 -->
    <PayAccFlow :init="sheet === 'wallet' ? 'pick' : ''" change @close="sheet = ''" @pick="changeWallet" />

    <!-- ⑯-10 取消订单 · 选原因 -->
    <CancelBuySheet :show="sheet === 'cancel'" :amount="amount" :init="s === 'cancel' || s === 'cancelHuman' ? 'UPI 账号错误' : ''" :human="s === 'cancelHuman'" @close="sheet = ''" @done="cancelled" />

    <!-- ⑮-16d 付款账户在银行 APP 里没登录（12-17 统一用 AppConnectSheet） -->
    <AppConnectSheet :show="sheet === 'login'" role="pay" :upi="wallet.upi || 'rahul.k@ybl'" :bank="wallet.name" :phone="s === 'appLoginNoPhone' ? '' : undefined" @close="sheet = ''" @done="logged = true; sheet = ''; goPay()" />

    <!-- 唤醒失败（12-17 19:02，仅 H5）：3 秒没切走或被浏览器退回网页。钱包 APP 唤醒前先查本机，没装弹 ⑮-16d 的「需要先安装」 -->
    <WakeFailSheet :show="sheet === 'wakeFail'" role="pay" :web="s === 'appWakeWeb'" :name="wallet.name" @close="sheet = ''" @download="sheet = 'dl'" @retry="sheet = ''; goPay()" />
    <AppDownloadSheet :show="sheet === 'dl'" :bank="wallet.id" :name="wallet.name" @close="sheet = ''" @installed="sheet = 'login'" />

    <!-- ⑮-23 注意：核对收款地址（进收银台 Paytm / 点 Paytm 付款前，3 秒后自动打开 APP，I #7 #25） -->
    <BlockDialog :show="sheet === 'notice'" tone="danger" :title="t('注意')" :desc="t('为了你的资金安全，用 {name} 付款时，请确认收款地址和收银台一致', 'Paytm')" :big="`${dlgLeft}S`" :link="t('{n} 秒后自动打开 {name}', dlgLeft, 'Paytm')" />
    <!-- ⑮-24 提交前重要提醒（3 秒后才能点「核实无误」，I #27） -->
    <BlockDialog :show="sheet === 'remind'" tone="danger" :title="t('重要提醒')" :desc="t('如果没有用 {name}（{n}）付款，订单会失败', wallet.name, maskPh(SMS_PHONE))"
      :btn="dlgLeft > 0 ? t('核实无误（{n}）', dlgLeft) : t('核实无误')" :btn-variant="dlgLeft > 0 ? 'disabled' : 'primary'" :link="t('返回更换')"
      @primary="dlgLeft <= 0 && doSubmit()" @secondary="openWallet" />
    <!-- ⑮-25 取消二次确认（I #26） -->
    <BlockDialog :show="sheet === 'cancelAsk'" tone="danger" :title="t('取消交易')" :desc="t('如果你已经向对方转账成功，请不要取消交易')"
      :btn="t('确认取消')" btn-variant="danger" :link="kind === 'upi' ? t('我已经付款了') : t('已付款，返回填写 UTR')"
      @primary="sheet = 'cancel'" @secondary="sheet = ''; toast(t('请回填 UTR'))" />
    <!-- ⑮-33 支付超时（12-17，同线上 1040）：回到收银台时已超时、停在收银台倒计时走完、提交时已超时，都弹。点按钮回上一页 -->
    <BlockDialog :show="sheet === 'expired'" icon="hourglass" tone="danger" :title="t('订单已支付超时')" :desc="t('这笔订单已关闭，请不要再付款。如果已经付了，请联系客服')"
      :btn="t('我知道了')" :link="t('联系客服')" @primary="leave" @secondary="toast(t('已打开 LiveChat'))" />
  </div>
</template>

<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import StatusBar from '@/components/v11/StatusBar.vue'
import UpiText from '@/components/v11/UpiText.vue'
import VIcon from '@/components/v11/VIcon.vue'
import VButton from '@/components/v11/VButton.vue'
import BankIcon from '@/components/v11/BankIcon.vue'
import AppConnectSheet from '@/components/v11/AppConnectSheet.vue'
import WakeFailSheet from '@/components/v11/WakeFailSheet.vue'
import AppDownloadSheet from '@/components/v11/AppDownloadSheet.vue'
import OrderResult from './OrderResult.vue'
import PayAccFlow from '@/components/v11/PayAccFlow.vue'
import CancelBuySheet from '@/components/v11/CancelBuySheet.vue'
import BlockDialog from '@/components/v11/BlockDialog.vue'
import qrUpi from '@/assets/svg/qr-upi.svg'
import qrUsdt from '@/assets/svg/qr-usdt.svg'
import trxLogo from '@/assets/svg/trx.svg'
import bnbLogo from '@/assets/svg/bnb.svg'
import { t } from '@/proto/i18n'
import { fmt, maskPh } from '@/proto/fmt'
import { toast } from '@/proto/store'
import { payAccs } from '@/mock/payAccs'
import { BANK_LIST } from '@/mock/collection'
import { AMOUNT, LEFT, USDT_LEFT, RECV_UPI, USDT_ADDR, BANK_INFO, APP_INFO, APP_CARD_INFO, WALLETS, BANK_PHONE, SMS_PHONE, NOTICES, type Kind } from '@/mock/cashier'

const route = useRoute(); const router = useRouter()
const s = (route.query.s as string) || 'otp'
const go = (p: string) => router.push(p)
const net = (route.query.net as string) === 'BEP20' ? 'BEP20' : 'TRC20'
const addr = net === 'BEP20' ? '0x7a3F9c2E51b84d06A1e3C9b2F4d8E6a05B1c7D92' : USDT_ADDR
const kind: Kind = (s === 'appealFail' ? 'bank' : s === 'appealNoSms' ? 'otp' : ['otp', 'bank', 'usdt', 'app', 'upi'].find((k) => s.startsWith(k)) || 'otp') as Kind
const result = ({ appConfirm: 'confirm', appSuccess: 'success', appFail: 'fail' } as const)[s as 'appConfirm']
const channel = (route.query.ch as string) || 'APP 银行'
const amount = Number(route.query.amt) || AMOUNT
const amtText = computed(() => (kind === 'usdt' ? '100.00 USDT' : `₹ ${fmt(amount)}`))
const iphone = s === 'appIphone'
const UPI_APPS = [{ id: 'paytm', name: 'Paytm' }, { id: 'phonepe', name: 'PhonePe' }]

// 倒计时（剩余付款时间）：到 0 = 支付超时 → 弹 ⑮-33，点「我知道了」回上一页（12-17，原来直接跳订单页）
const expired = /xpired$/.test(s)
const remain = ref(expired ? 0 : kind === 'usdt' ? USDT_LEFT : LEFT)
const mmss = computed(() => `${String(Math.floor(remain.value / 60)).padStart(2, '0')}:${String(remain.value % 60).padStart(2, '0')}`)
const timers: number[] = []
if (!result) timers.push(window.setInterval(() => { if (remain.value > 0 && --remain.value === 0) sheet.value = 'expired' }, 1000))
onUnmounted(() => timers.forEach(clearInterval))

// 付款账户（钱包）
const walletId = ref(kind === 'app' ? 'phonepe' : s === 'otpPass' ? 'moneyview' : s === 'otpNotice' ? 'paytm' : 'mobikwik')
type Pay = { id: string; name: string; upi?: string; linked?: boolean; phone?: string }
const picked = ref<Pay | null>(null)
const wallet = computed<{ id: string; name: string; upi?: string }>(() => picked.value || WALLETS.find((w) => w.id === walletId.value)!)
const sheet = ref('')
const leave = () => { sheet.value = ''; if (window.history.state?.back) router.back(); else router.replace('/order') }
if (expired && !result) sheet.value = 'expired'
const openWallet = () => { sheet.value = 'wallet' }
const nm = (x: string) => x.replace(/PhonePe/g, wallet.value.name) // 文案里的银行名跟着付款账户走
// 换账户：手机号、验证码清空重填；选已连接的免填；选已添加但断连的，手机号自动带出、不能改，只填验证码（12-16 晚）
const locked = computed(() => !!picked.value?.phone && !linked.value)
const changeWallet = (w: Pay) => {
  noAcc.value = false; picked.value = w; walletId.value = w.id; linked.value = kind !== 'app' && !!w.linked; payLeft.value = 3
  phone.value = w.phone || ''; code.value = ''; pass.value = ''; sent.value = false; left.value = 0; sendN.value = 0; verifyFail.value = false; sheet.value = ''
}
const loadFail = ref(s === 'loadFail')

// 回填：UTR（只能数字，最多 12 位）→ 手机号 + 验证码
const utr = ref(''); const phone = ref(''); const code = ref(''); const sent = ref(false); const left = ref(0)
const fmtPhone = (v: string) => { const d = v.replace(/\D/g, '').slice(0, 10); return d.length > 5 ? `${d.slice(0, 5)} ${d.slice(5)}` : d }
const phoneOk = computed(() => locked.value || phone.value.replace(/\D/g, '').length === 10)
// 收不到短信：5 分钟内发 2 次以上都失败，后端才返回可申诉（原型：重新发送一次后出现）
const sendN = ref(0)
const canAppeal = computed(() => s === 'appealNoSms' || sendN.value >= 2)
const send = () => { sent.value = true; left.value = 58; sendN.value++ }
timers.push(window.setInterval(() => { if (left.value > 0) left.value-- }, 1000))
const sentHint = computed(() => { const full = t('验证码已发到 {n}，{n} 分钟内有效　收不到短信？我要申诉', maskPh(phone.value), 5); const i = full.lastIndexOf('　'); return [full.slice(0, i + 1), full.slice(i + 1)] })
// 12-11 二次确认 #13（K-Q03）：付款账户已连接 OTP → 免填手机号和验证码，只交 UTR（⑮-29）；提交时返回「需要重连」再放出
const linked = ref(s === 'otpLinked')
const verifyFail = ref(s === 'appealFail')
const appeal = (k: 'nosms' | 'fail') => go(`/order/appeal?s=${k === 'nosms' ? 'otpNoSms' : 'otpFail'}`)
// 已连接 OTP：须知不显示「填完 UTR 后要连接 OTP」（12-16 K1-352）
const notices = computed(() => NOTICES[kind].filter((n) => !(linked.value && typeof n === 'string' && n.startsWith('填完 UTR 后要连接 OTP'))))
const noAcc = ref(s === 'otpNoAcc')
const canSubmit = computed(() => noAcc.value ? false : kind === 'upi' || linked.value ? !!utr.value : !!utr.value && phoneOk.value && sent.value && code.value.length === 6)
// 12-11：Passcode（MoneyView / Slice）、付款凭证（奖励订单）、弹框倒计时
const needPass = computed(() => ['moneyview', 'slice'].includes(walletId.value))
const pass = ref('')
const voucher = s === 'otpVoucher'
const voucherDone = ref(false)
const dlgLeft = ref(0)
let dlgTimer = 0
const openTimed = (name: string, after?: () => void) => { sheet.value = name; dlgLeft.value = 3; clearInterval(dlgTimer); dlgTimer = window.setInterval(() => { if (dlgLeft.value > 0 && --dlgLeft.value === 0) { clearInterval(dlgTimer); after?.() } }, 1000); timers.push(dlgTimer) }
// ⑮-23 核对收款地址：3 秒后自动打开 APP
const addrNotice = () => openTimed('notice', () => { sheet.value = ''; toast(t('已打开 {name}', 'Paytm')) })
const submit = () => {
  if (!canSubmit.value) return
  if (utr.value.length < 12) return toast(t('UTR 是 {n} 位数字，请补全', 12), false)
  if (needPass.value && pass.value.length < 4) return toast(t('请输入 {n} 位 Passcode', 4), false)
  // ⑮-24 OTP-UPI / BANK 提交前先弹重要提醒
  if (kind !== 'upi') return openTimed('remind')
  doSubmit()
}
const toConfirm = (ch: string) => router.replace(`/order/cashier?s=appConfirm&ch=${encodeURIComponent(ch)}&amt=${amount}&wn=${encodeURIComponent(wallet.value.upi || wallet.value.name)}`)
// 已连接的 OTP 账户，提交时后端实测已失效（9017）→ 放出手机号和验证码，手机号锁定为绑定的那个（12-17）
function linkedOff() { picked.value = { id: 'paytm', name: 'Paytm', upi: '98****1234@paytm', phone: '98****1234' }; linked.value = false; phone.value = '98****1234'; toast(t('付款账户已断连，请填验证码重新连接'), false) }
const doSubmit = () => {
  sheet.value = ''
  // OTP 连接：000000 演示连接失败（⑮-7b），其他直接进「确认中」订单详情
  if (kind !== 'upi' && !linked.value && code.value === '000000') { verifyFail.value = true; return toast(t('连接失败，请检查验证码后重新提交'), false) }
  toConfirm(kind === 'otp' ? 'OTP-UPI' : kind === 'bank' ? 'BANK' : 'UPI 栏目')
}
// 取消 → ⑮-25 二次确认 → ⑯-10 选取消原因（底部弹层）→ 订单取消，回买入页
const cancel = () => { sheet.value = 'cancelAsk' }
const cancelled = () => { sheet.value = ''; toast(t('订单已取消')); go('/home/buy') }

// 复制
const copyUpi = () => toast(kind === 'upi' ? t('已复制，付完记得回填 UTR') : t('已复制'))
const copyAddr = () => toast(t('已复制钱包地址'))

// 买入 UPI：唤醒 Paytm / PhonePe
const opened = ref('')
const openApp = (id: string) => { opened.value = id; if (id === 'paytm') addrNotice() }

// APP 银行：去付款倒计时 3 秒（12-16 K1-157，同线上），到了自动打开 APP；自动进来或刷新进来时不倒计时；我已支付 → 确认中
const payLeft = ref(3)
const noCd = s === 'appNoCd' || s.startsWith('appWake') || route.query.auto === '1'
if (kind === 'app' && !result && !noCd) timers.push(window.setInterval(() => { if (!sheet.value && payLeft.value > 0 && --payLeft.value === 0 && !iphone) goPay() }, 1000))
// 带着账户进来的已经连好，直接打开 APP；状态面板进来的演示未登录
const logged = ref(false)
const goPay = () => { if (iphone) return; if (picked.value || logged.value) toast(nm(t('已打开 PhonePe'))); else sheet.value = 'login' }
// APP 收银台 UTR：后台两个开关有一个开就显示（选填），都开才必填（⑮-16e）；填了就必须 12 位
const utrRequired = s === 'appUtrReq'
const paid = () => {
  if (utrRequired && !utr.value) return toast(t('请输入 UTR'), false)
  if (utr.value && utr.value.length !== 12) return toast(t('请输入 {n} 位 UTR', 12), false)
  toConfirm(channel)
}

// 从买入 / 抢单进来：带上选的付款账户
const from = payAccs.find((a) => a.id === route.query.acc); const fromW = BANK_LIST.find((b) => b.key === route.query.w)
if (result) { if (route.query.wn) picked.value = { id: '', name: String(route.query.wn) } }
else if (from) changeWallet({ id: from.bank, name: BANK_LIST.find((b) => b.key === from.bank)?.name || from.bank, upi: from.upi, linked: from.ok, phone: from.ok ? '' : from.phone })
else if (fromW) changeWallet({ id: fromW.key, name: fromW.name }) // 其他支付 APP：手机号、验证码在这里填（12-17）

const kvs = computed(() => kind === 'bank' ? BANK_INFO : s === 'appCard' ? APP_CARD_INFO : APP_INFO)

// 进入指定状态
const fill = (withCode = true) => { utr.value = '402583917264'; phone.value = SMS_PHONE; sent.value = true; left.value = 45; if (withCode) code.value = '482916' }
const init: Record<string, () => void> = {
  otpSent: () => { utr.value = '402583917264'; phone.value = SMS_PHONE; sent.value = true; left.value = 58; code.value = '482' },
  otpFilled: () => fill(),
  otpUtrShort: () => { fill(); utr.value = '40258391726'; toast(t('UTR 是 {n} 位数字，请补全', 12), false) },
  otpWallet: () => openWallet(),
  bankFilled: () => fill(),
  bankFail: () => { fill(); toast(t('连接失败，请检查验证码后重新提交'), false) },
  usdtCopied: () => copyAddr(),
  appLogin: () => (sheet.value = 'login'),
  appLoginNo: () => (sheet.value = 'login'),
  appLoginNoPhone: () => (sheet.value = 'login'),
  appLoginFail: () => (sheet.value = 'login'),
  appWakeFail: () => { logged.value = true; sheet.value = 'wakeFail' },
  appWakeWeb: () => (sheet.value = 'wakeFail'),
  otpLinkedOff: () => { utr.value = '402583917264'; linkedOff() },
  appLoginInstall: () => (sheet.value = 'login'),
  upiOpened: () => (opened.value = 'phonepe'),
  upiCopied: () => copyUpi(),
  cancel: () => (sheet.value = 'cancel'),
  cancelAsk: () => { fill(); cancel() },
  otpPass: () => { fill(); pass.value = '' },
  otpVoucher: () => fill(),
  otpNotice: () => addrNotice(),
  otpRemind: () => { fill(); openTimed('remind') },
  appealNoSms: () => { utr.value = '402583917264'; phone.value = SMS_PHONE; sent.value = true; left.value = 58; code.value = '' },
  appealFail: () => { fill(); code.value = '000000'; toast(t('连接失败，请检查验证码后重新提交'), false) },
  otpLock: () => { utr.value = '402583917264'; changeWallet({ id: 'paytm', name: 'Paytm', upi: '98****1234@paytm', linked: false, phone: '98****1234' }) },
  otpLinked: () => { utr.value = '402583917264' },
  cancelHuman: () => (sheet.value = 'cancel'),
}
init[s]?.()
</script>

<style scoped lang="scss">
.page { min-height: 100vh; display: flex; flex-direction: column; background: #fff; position: relative; }
.bg-glow { position: absolute; left: 0; right: 0; top: 0; height: 520px; background: linear-gradient(180deg, var(--brand-tint-strong), #fff); pointer-events: none; }
/* .bottom 要留着 sticky：之前这条把它盖成了 relative，底部按钮没有固定住（12-16 晚修） */
.page > :not(.bg-glow):not(.bottom) { position: relative; }
.lf { align-items: center; padding-top: 160px !important; gap: 8px !important; }
.lf-ic { width: 56px; height: 56px; border-radius: 28px; background: var(--bg-subtle); display: flex; align-items: center; justify-content: center; }
.top { height: 44px; padding: 8px 16px 8px 12px; }
.logo { font-family: var(--font-num); font-size: 20px; font-weight: 700; }
.logo b { font-weight: 700; }
.cs { height: 28px; padding: 6px 12px 6px 10px; gap: 4px; border-radius: 999px; background: var(--brand-tint); color: var(--brand-text); }
.content { padding: 4px 16px 12px; gap: 12px; flex: 1; }
.wc { background: #fff; border: 1px solid var(--border); border-radius: 16px; box-shadow: var(--shadow-card); }
.amt { padding: 14px 16px; gap: 8px; }
.sec { gap: 8px; }
.sec h3 { gap: 8px; font-size: 14px; line-height: 20px; font-weight: 500; }
.sec h3 i { width: 4px; height: 14px; border-radius: 2px; background: var(--brand); flex: none; }
.qr-box { padding: 12px 14px; gap: 8px; }
.qr { display: block; }
.lines { align-self: stretch; white-space: pre-line; }
.addr { word-break: break-all; text-align: center; }
.kvs { border-bottom: 1px solid var(--border); } /* 12-17 去灰底 */
.kv { height: 45px; gap: 6px; }
.kv + .kv { border-top: 1px solid var(--border); }
.b { font-weight: 500; }
.cdanger.b { font-weight: 700; }
.ipt { height: 48px; padding: 0 14px; border-radius: 12px; background: #fff; box-shadow: inset 0 0 0 1px var(--border); min-width: 0; }
.ipt.lock { background: var(--bg-subtle); color: var(--text-secondary); }
.ipt::placeholder, .ipt input::placeholder { color: var(--text-tertiary); }
.code { gap: 6px; }
.code input { min-width: 0; }
.pay { padding: 12px 14px; gap: 12px; }
.notice { padding: 12px 14px; gap: 6px; }
.nowrap { white-space: nowrap; }
.wait { height: 40px; padding: 0 12px; gap: 8px; border-radius: 12px; background: var(--pending-tint); color: var(--pending); font-size: 14px; font-weight: 500; }
.usdt { width: 40px; height: 40px; border-radius: 20px; background: #26A17B; color: #fff; font-size: 22px; font-weight: 700; display: flex; align-items: center; justify-content: center; flex: none; }
.wake { position: relative; flex: 1 1 0; height: 60px; border-radius: 12px; justify-content: center; gap: 9px; background-size: cover; background-position: right center; }
.wake.paytm { background-image: url('@/assets/svg/pay-paytm-bg.svg'); box-shadow: inset 0 0 0 1px #A4F0FF; }
.wake.phonepe { background-image: url('@/assets/svg/pay-phonepe-bg.svg'); box-shadow: inset 0 0 0 1px #E5D6FF; }
.wake.phonepe.on { box-shadow: inset 0 0 0 2px #5F259F; }
.wake.paytm.on { box-shadow: inset 0 0 0 2px #00B9F1; }
.wk-t { font-family: var(--font-num); font-size: 16px; font-weight: 600; }
.paytm .wk-t { color: #00CFF8; }
.phonepe .wk-t { color: #673AB7; }
.opened { position: absolute; right: 4px; top: 4px; height: 16px; padding: 0 6px; gap: 2px; border-radius: 8px; background: #5F259F; color: #fff; font-size: 11px; line-height: 14px; font-weight: 500; }
.paytm .opened { background: #00B9F1; }
.bottom { position: sticky; bottom: 0; background: #fff; border-top: 1px solid var(--border); padding: 12px 16px 28px; gap: 8px; z-index: 10; }
.wo { height: 64px; padding: 0 14px; gap: 12px; border-radius: 12px; background: #fff; box-shadow: inset 0 0 0 1px var(--border); }
.wo.on { background: var(--brand-tint); box-shadow: inset 0 0 0 1.5px var(--brand); }
.warn { padding: 8px 10px; border-radius: 12px; background: var(--danger-tint); color: var(--danger); flex: none; }
.up { width: 72px; height: 72px; flex: none; gap: 4px; align-items: center; justify-content: center; border-radius: 12px; background: var(--brand-tint); border: 1px dashed #E2AE12; color: var(--brand-text); }
.up.done { border-style: solid; border-color: var(--sell); color: var(--sell); background: var(--sell-tint); }
.ul { text-decoration: underline; }
.csuc { color: var(--success); }
.mustpay { padding: 10px 12px; gap: 8px; border-radius: 12px; background: var(--danger-tint); color: var(--danger); align-items: flex-start; }
.na { width: 40px; height: 40px; border-radius: 20px; background: var(--bg-subtle); display: flex; align-items: center; justify-content: center; flex: none; }
</style>
