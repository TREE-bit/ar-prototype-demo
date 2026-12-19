<!-- 004 ⑧ 新手教程（12-11 补，I #21）。/main/guide：教程目录，教程内容一律待定（12-16），原型点了 Toast -->
<template>
  <div class="page">
    <StatusBar />
    <NavBar type="sub" :title="t('新手教程')" @back="$router.back()" @refresh="toast(t('已刷新'))" @close="$router.push('/main')" />
    <div class="content col">
      <div class="hero col"><span class="t20b cw">{{ t('几分钟学会买卖 ARB') }}</span><span class="t12 ch2">{{ t('按步骤图文讲解，不懂就回来看') }}</span></div>
      <template v-for="g in GROUPS" :key="g.k">
        <span class="t16b">{{ t(g.k) }}</span>
        <div class="card col" style="padding:4px 0">
          <template v-for="(r, i) in g.rows" :key="r[0]">
            <div v-if="i" class="hr" />
            <button class="row lr" @click="toast(t('教程内容待定'))">
              <span class="col grow" style="gap:2px;text-align:left"><span class="t14m">{{ t(r[0]) }}</span><span class="t12 c2">{{ t(r[1]) }}</span></span>
              <VIcon name="chevron-right" :size="16" color="#9EA4AC" />
            </button>
          </template>
        </div>
      </template>
      <span class="t12 c3">{{ t('教程内容待定（12-16），这一页只定目录和入口。') }}</span>
    </div>
  </div>
</template>
<script setup lang="ts">
import StatusBar from '@/components/v11/StatusBar.vue'
import NavBar from '@/components/v11/NavBar.vue'
import VIcon from '@/components/v11/VIcon.vue'
import { t } from '@/proto/i18n'
import { toast } from '@/proto/store'
const GROUPS = [
  { k: '买入', rows: [['普通会员买入', 'OTP-UPI / BANK 智能抢单、按订单买入'], ['VIP 会员买入', 'UPI 栏目挑单、部分买入'], ['USDT 买入', '两种方法：交易所转账 / 钱包转账']] },
  { k: '卖出', rows: [['卖出 ARB', '填数量、选收款账户和拆单方式']] },
  // 12-17：「订单问题」先隐藏，内容最后补上再放出来
  // { k: '订单问题', rows: [['买入申诉', '确认超时、订单失败时怎么申诉'], ['卖出申诉', '买家对你发起申诉时怎么办'], ['金额错误', '转账金额不对时怎么处理']] },
  { k: '团队', rows: [['团队中心教程', '邀请注册、下载 APP、返佣怎么算']] },
]
</script>
<style scoped>
.page { min-height: 100vh; display: flex; flex-direction: column; }
.content { padding: 8px 16px 32px; gap: 12px; }
.hero { background: var(--bg-hero); border-radius: 20px; padding: 20px; gap: 6px; }
.lr { padding: 12px 16px; gap: 12px; width: 100%; }
</style>
