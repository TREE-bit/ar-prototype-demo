<!-- 005-1b 统一申诉页（PRD 005 第 3.6 节，12-16 新做）。/order/appeal?s=
     new 发起申诉（空）/ filled 填好了 / redo 重新提交材料（带出上次）/ full 材料传满（3 图 + 1 视频）/ needShot 没传截图点提交
     otpNoSms 收银台 · 收不到短信（isOtpAppeal=1）/ otpFail 收银台 · 验证不通过（isOtpAppeal=2）
     返回（12-17）：订单列表、首页进来的都先到这笔订单的详情，再返回才到列表 / 首页；amt = 订单金额
     12-16 17:42：UPI 栏目提交材料后 → 弹「还差一步：连接付款账户」（connect ④i-5 / connectNone 没绑定过）→ 连上进 g4，关掉进 g4c
     OTP-UPI / BANK 只从收银台进来，只提交材料 → g4b。重新提交：已连接过的不用再连（conn=0 = 还没连接） -->
<template>
  <div class="page">
    <StatusBar />
    <NavBar type="sub" :title="redo ? t('重新提交材料') : t('发起申诉')" @back="back" @refresh="toast(t('已刷新'))" @close="$router.push('/order')" />
    <div class="content col">
      <!-- 订单 -->
      <div class="card col box" style="gap:8px">
        <div class="row" style="gap:8px"><span class="n22 grow">₹ {{ fmt(amt) }}</span><VTag :tone="failed ? 'neutral' : redo ? 'pending' : otp ? 'info' : 'danger'">{{ failed ? t('失败') : redo ? t('申诉中') : otp ? t('待支付') : t('确认超时') }}</VTag></div>
        <span class="t12 c2 ellipsis">{{ t('买入订单 · ' + (ch || (otp ? 'OTP-UPI' : 'UPI 栏目'))) }} · MS2563024152623</span>
      </div>

      <div v-if="redo" class="tip row y"><VIcon name="info" :size="16" /><span class="t12 grow">{{ t('已带出上次提交的内容，重新提交会覆盖上次的') }}</span></div>
      <div v-else-if="otp" class="tip row"><VIcon name="info" :size="16" color="#A87A00" /><span class="t12 grow">{{ s === 'otpNoSms' ? t('申诉类型：收不到短信验证码') : t('申诉类型：验证码验证不通过') }}</span></div>

      <div class="col" style="gap:8px">
        <span class="t14m">UTR</span>
        <input v-model="utr" class="ipt t14" inputmode="numeric" maxlength="12" :placeholder="t('请输入 {n} 位 UTR 数字', 12)" @input="utr = utr.replace(/\D/g, '')" />
      </div>

      <div class="col" style="gap:8px">
        <div class="row"><span class="t14m grow">{{ t('申诉原因') }}</span><span class="n12 c3">{{ note.length }}/60</span></div>
        <textarea v-model="note" class="ta t14" maxlength="60" :placeholder="t('请说明情况，{n} 字以内', 60)" />
      </div>

      <div class="col" style="gap:8px">
        <span class="t14m">{{ t('付款截图（必传，最多 {n} 张）', 3) }}</span>
        <div class="row" style="gap:8px">
          <MediaThumb v-for="(f, i) in shots" :key="i" :src="f" removable @remove="shots.splice(i, 1)" />
          <button v-if="shots.length < 3" class="add col" :class="{ bad: err }" @click="shots.push(shots.length % 2 ? M_BANK : M_PAY); err = false"><VIcon name="image" :size="20" color="#A87A00" /><span class="t12 cbt">{{ t('＋ 添加') }}</span></button>
        </div>
        <span v-if="err" class="t12 cdanger">{{ t('请至少上传 1 张付款截图') }}</span>
      </div>

      <div class="col" style="gap:8px">
        <span class="t14m">{{ t('付款录屏（选填，{n} 段）', 1) }}</span>
        <div class="row" style="gap:8px">
          <MediaThumb v-if="video" :src="M_VIDEO" video removable @remove="video = false" />
          <button v-else class="add col" @click="video = true"><VIcon name="camera" :size="20" color="#A87A00" /><span class="t12 cbt">{{ t('＋ 添加') }}</span></button>
        </div>
      </div>
    </div>

    <div class="bottom col">
      <VButton :variant="ok ? 'primary' : 'disabled'" block @click="submit">{{ redo ? t('重新提交') : t('提交申诉') }}</VButton>
      <span class="t12 c3 center">{{ otp || redo ? t('提交后不能撤回，客服核实后更新订单状态') : t('下一步：连接付款账户 · 提交后不能撤回') }}</span>
    </div>

    <!-- ④i-5 提交材料后选付款账户（复用首页智能抢单 ①q） -->
    <PayAccFlow appeal :init="flow" :first="s === 'connectOtp' ? 'a3' : ''" bank="freecharge" :init-code="s === 'connectOtherOk' ? '482916' : ''" :variant="s === 'connectNone' ? 'none' : ''" @back="toDetail('g4c')" @done="toast(t('连接成功')); toDetail('g4')" />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import StatusBar from '@/components/v11/StatusBar.vue'
import NavBar from '@/components/v11/NavBar.vue'
import VIcon from '@/components/v11/VIcon.vue'
import VButton from '@/components/v11/VButton.vue'
import VTag from '@/components/v11/VTag.vue'
import PayAccFlow from '@/components/v11/PayAccFlow.vue'
import MediaThumb from '@/components/v11/MediaThumb.vue'
import M_PAY from '@/assets/appeal/m-pay-16000.png'
import M_BANK from '@/assets/appeal/m-bank.png'
import M_VIDEO from '@/assets/appeal/m-video.png'
import { t } from '@/proto/i18n'
import { fmt } from '@/proto/fmt'
import { toast } from '@/proto/store'

const router = useRouter()
const route = useRoute()
const s = (route.query.s as string) || 'new'
const redo = s === 'redo'
const otp = s === 'otpNoSms' || s === 'otpFail'
const amt = Number(route.query.amt) || 16000
// 从失败单进来的（12-17 同线上）：状态写「失败」，提交后还是「失败」
const failed = route.query.from === 'fail'
const ch = String(route.query.ch || '')
// 带着金额去详情，保证是同一笔订单
const flow = ref(s === 'connectOtp' ? 'otp' : s.startsWith('connectOther') ? 'other' : s.startsWith('connect') ? 'pick' : '')
// 上一页（12-17）：列表、首页点进来时先压入了订单详情，所以返回就是详情，再返回才是列表
const prev = String(window.history.state?.back || '')
// 提交后去详情：上一页就是这笔订单的详情 / 收银台时，退回去再换成新状态，不留下旧的一页
const toDetail = (st0: string) => {
  const st = failed ? ({ g4: 'g10ap', g4c: 'g10no', g3: 'g10' }[st0] || st0) : st0 // 失败单申诉后还是「失败」
  const to = { path: '/order/detail', query: { s: st, ...(failed && ch ? { ch } : {}), ...(route.query.amt ? { amt: String(amt) } : {}) } }
  if (!/^\/order\/(detail|cashier)/.test(prev)) return router.replace(to)
  const off = router.afterEach(() => { off(); setTimeout(() => router.replace(to)) })
  router.back()
}
// 直接打开本页（没有上一页）时，返回到这笔订单的详情
const back = () => (prev ? router.back() : toDetail(redo ? (route.query.conn === '0' ? 'g4c' : 'g4') : 'g3'))
const NOTE = '已付款，银行流水见截图'
const utr = ref(s === 'new' ? '' : '402583917264')
const note = ref(['filled', 'redo', 'full', 'needShot'].includes(s) || s.startsWith('connect') ? t(NOTE) : '')
const shots = ref<string[]>(s === 'filled' || s.startsWith('connect') ? [M_PAY] : redo ? [M_PAY, M_BANK] : s === 'full' ? [M_PAY, M_BANK, M_PAY] : [])
const video = ref(redo || s === 'full')
const err = ref(s === 'needShot')
// UTR、原因填了就能点；没截图时点了提示（截图必传）
const ok = computed(() => utr.value.length === 12 && !!note.value.trim())
const submit = () => {
  if (!ok.value) return
  if (!shots.value.length) { err.value = true; return toast(t('请至少上传 1 张付款截图'), false) }
  if (!otp && !redo) { flow.value = 'pick'; return }
  toast(redo ? t('材料已提交，客服会重新核对') : t('已提交申诉，客服处理中'))
  toDetail(otp ? 'g4b' : route.query.conn === '0' ? 'g4c' : 'g4')
}
</script>

<style scoped>
.page { min-height: 100vh; display: flex; flex-direction: column; }
.content { padding: 8px 16px 24px; gap: 20px; flex: 1; }
.box { padding: 16px; }
.tip { padding: 10px 12px; gap: 8px; border-radius: 12px; align-items: flex-start; background: var(--bg-subtle); color: var(--text-secondary); }
.tip.y { background: var(--pending-tint); color: var(--pending); }
.ipt { height: 48px; padding: 0 14px; border-radius: 12px; background: #fff; box-shadow: inset 0 0 0 1px var(--border); width: 100%; }
.ta { height: 80px; padding: 12px 14px; border-radius: 12px; background: #fff; border: 0; outline: 0; resize: none; font: inherit; box-shadow: inset 0 0 0 1px var(--border); }
.ipt::placeholder, .ta::placeholder { color: var(--text-tertiary); }
.add { width: 72px; height: 72px; border-radius: 12px; background: #fff; align-items: center; justify-content: center; gap: 2px; flex: none; outline: 1px dashed var(--brand-text); outline-offset: -1px; }
.add.bad { outline-color: var(--danger); }
.bottom { position: sticky; bottom: 0; background: #fff; padding: 12px 16px 28px; gap: 8px; border-top: 1px solid var(--border); z-index: 5; }
</style>
