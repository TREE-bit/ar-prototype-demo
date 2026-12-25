<!-- 023 ⑰-7 USDT 买入记录（买入页「全部记录 ›」进入）。/usdt/record?s=
     list 按日期分组（默认只展开有记录的前 2 天）/ empty 没有记录
     12-15 改：跟线上一致，不按月份筛选（线上 USDT 买入记录没有时间筛选，直接分页加载）
     点卡片：等待转账 → 021 USDT 收银台；其他 → 订单详情 /usdt/detail -->
<template>
  <div class="page">
    <StatusBar />
    <NavBar type="sub" :title="t('USDT 买入记录')" @back="$router.back()" @refresh="toast(t('已刷新'))" @close="$router.push('/home')" />
    <div class="content col">
      <div v-if="!groups.length" class="card col none">
        <span class="n-ic"><VIcon name="clock" :size="28" color="#9EA4AC" /></span>
        <span class="t16b">{{ t('还没有 USDT 买入记录') }}</span>
      </div>

      <template v-for="g in groups" :key="g.md">
        <button class="dg row" :class="{ shut: !open[g.md] }" @click="open[g.md] = !open[g.md]">
          <VIcon name="calendar" :size="16" color="#6B727C" />
          <span class="t14m">{{ t(...dayKey(g.md, g.label === 'today')) }}</span>
          <span class="t12 c3">{{ t('{n} 笔', g.rows.length) }}</span><span class="grow" />
          <span v-if="open[g.md]" class="row t12 c3" style="gap:2px">{{ t('收起') }}<VIcon name="chevron-up" :size="14" /></span>
          <span v-else class="row t12m cbt" style="gap:2px">{{ t('点击展开') }}<VIcon name="chevron-down" :size="14" /></span>
        </button>
        <template v-if="open[g.md]">
          <div v-for="r in g.rows" :key="r.no" class="card rc row" @click="$router.push(ST[r.st].to + (r.net === 'BEP20' ? '&net=BEP20' : ''))">
            <img :src="r.net === 'BEP20' ? bnb : trx" class="net" alt="" />
            <span class="col grow" style="gap:8px;min-width:0">
              <span class="row" style="gap:6px"><span class="n14 b">{{ fmt(r.usdt, 2) }} USDT</span><VTag tone="neutral">{{ r.net }}</VTag><span class="grow" /><span class="t12m" :class="'s-' + ST[r.st].tone">{{ t(r.st) }}</span></span>
              <span class="row"><span class="t12 c3 grow">{{ t('数量') }}</span><span class="n14 b">{{ fmt(r.usdt * (r.net === 'BEP20' ? 89 : 91)) }} ARB</span></span>
              <!-- 12-25：有奖励才显示，同线上 -->
              <span v-if="REWARD && r.st === '已完成'" class="row"><span class="t12 c3 grow">{{ t('奖励') }}</span><span class="n12 cbt">{{ fmt(r.usdt * (r.net === 'BEP20' ? 89 : 91) * REWARD / 100) }} ARB</span></span>
              <span class="row"><span class="t12 c3 grow">{{ t('时间') }}</span><span class="n12 c2">{{ r.at }}</span></span>
              <span class="row"><span class="t12 c3 grow">{{ t('订单号') }}</span><span class="n12 c2">{{ r.no }}</span><button class="row" style="margin-left:4px" @click.stop="toast(t('已复制'))"><VIcon name="copy" :size="14" color="#6B727C" /></button></span>
            </span>
          </div>
        </template>
      </template>
      <span v-if="groups.length" class="t12 c3" style="text-align:center">{{ t('上滑加载更多') }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive } from 'vue'
import { useRoute } from 'vue-router'
import StatusBar from '@/components/v11/StatusBar.vue'
import NavBar from '@/components/v11/NavBar.vue'
import VIcon from '@/components/v11/VIcon.vue'
import VTag from '@/components/v11/VTag.vue'
import trx from '@/assets/svg/trx.svg'
import bnb from '@/assets/svg/bnb.svg'
import { RECORDS, REWARD, ST } from '@/mock/usdt'
import { t } from '@/proto/i18n'
import { dayKey, fmt } from '@/proto/fmt'
import { toast } from '@/proto/store'

const s = (useRoute().query.s as string) || 'list'
// 12-17：只默认展开有记录的前 2 天，后面的（含上滑加载出来的）都收起
const open = reactive<Record<string, boolean>>(Object.fromEntries(RECORDS.map((g, i) => [g.md, i < 2])))
const groups = computed(() => (s === 'empty' ? [] : RECORDS))
</script>

<style scoped>
.page { min-height: 100vh; display: flex; flex-direction: column; }
.content { padding: 8px 16px 32px; gap: 12px; }
.dg { height: 44px; padding: 0 16px; gap: 8px; border-radius: 12px; background: var(--bg-subtle); }
.dg.shut { background: #fff; }
.rc { padding: 16px; gap: 12px; align-items: flex-start; cursor: pointer; }
.net { width: 36px; height: 36px; flex: none; }
.b { font-weight: 500; }
.s-pending { color: var(--pending); } .s-info { color: var(--info); } .s-success { color: var(--success); } .s-gray { color: var(--text-tertiary); } .s-danger { color: var(--danger); }
.none { padding: 40px 16px; gap: 12px; align-items: center; text-align: center; }
.n-ic { width: 56px; height: 56px; border-radius: 28px; background: var(--bg-subtle); display: flex; align-items: center; justify-content: center; margin-bottom: 4px; }
</style>
