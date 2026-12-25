<!-- 004 ⑧b 用户须知（12-11 补，I #21）。/main/notice（同线上，12-22 改回）。内容按旧版正式稿 8.2「用户须知」改写，产品提供 -->
<template>
  <div class="page">
    <StatusBar />
    <NavBar type="sub" :title="t('用户须知')" @back="$router.back()" @refresh="toast(t('已刷新'))" @close="$router.push('/main')" />
    <div class="content col">
      <div class="hero col"><span class="t20b cw">{{ t('用户须知') }}</span><span class="t14 cgold">{{ t('快速了解玩法') }}</span></div>
      <h3 class="row"><i />{{ t('简介') }}</h3>
      <div class="card col box"><span class="t14 c2">{{ t('AR Wallet 是基于 C2C 原理开发的交易平台，用户之间在大厅互相买卖，不是充值模式。') }}</span><span class="t14 c2">{{ t('ARB 是 AR Wallet 的主要货币，和法币 1:1 兑换；可以用 ARB、法币、USDT 交易互换。') }}</span></div>
      <h3 class="row"><i />{{ t('流程') }}</h3>
      <div class="card col box" style="gap:10px">
        <div v-for="(f, i) in FLOW" :key="f" class="row" style="gap:12px"><span class="dot" /><span class="n14 cbt">{{ String(i + 1).padStart(2, '0') }}.</span><span class="t14">{{ t(f) }}</span></div>
      </div>
      <h3 class="row"><i />{{ t('规则') }}</h3>
      <div class="card col box">
        <span class="t14 c2">{{ t('交易过程中还有一些注意事项，请务必阅读。') }}</span>
        <div v-for="(r, i) in RULES" :key="i" class="col" style="gap:4px"><span class="n17 cbt">{{ String(i + 1).padStart(2, '0') }}</span><span class="t14 c2">{{ r.split('|').map((x) => t(x)).join('') }}</span></div>
      </div>
      <span class="t12 c3">{{ t('内容待定（12-16），上面是示意，按旧版正式稿改写。') }}</span>
    </div>
  </div>
</template>
<script setup lang="ts">
import StatusBar from '@/components/v11/StatusBar.vue'
import NavBar from '@/components/v11/NavBar.vue'
import { t } from '@/proto/i18n'
import { toast } from '@/proto/store'
const FLOW = ['激活 AR Wallet', '购买 ARB', '充值到商户平台', '从商户提款到 ARB', '在 AR Wallet 卖出 ARB', '买家付款', '收到付款', '系统确认到账', '完成交易']
const RULES = [
  '为了保证会员之间的交易安全，平台采用实名认证，认证信息终身不能修改。买家付款必须用本人的 UPI；|用别人的 UPI 代付，系统可能无法确认到账。|因本人信息不符造成的损失由用户自己承担。',
  '请在有需要时再下单。发现恶意刷单、锁定卖家额度却不付款的账户，平台会自动冻结。',
  '买卖双方要在规定时间内完成订单，长时间不处理，系统会自动判定成交或取消；交易中要随时关注订单变化，有异议及时申诉。',
  '买家付款成功后请立即回填 UTR，超时未确认可以向平台申诉，由客服判定。',
  '恶意申诉、故意为难对方的，平台会冻结账户。',
]
</script>
<style scoped>
.page { min-height: 100vh; display: flex; flex-direction: column; }
.content { padding: 8px 16px 32px; gap: 12px; }
.hero { background: var(--bg-hero); border-radius: 20px; padding: 20px; gap: 4px; }
.box { padding: 16px; gap: 12px; }
h3 { gap: 8px; font-size: 16px; font-weight: 700; } h3 i { width: 4px; height: 14px; border-radius: 2px; background: var(--brand); }
.dot { width: 10px; height: 10px; border-radius: 5px; box-shadow: inset 0 0 0 2px var(--brand); flex: none; }
</style>
