<!-- 006 ⑤h 等级详情（权益主卡「等级详情 ›」进入）。/task/level?lv=0~10（默认 3；也可 ?s=lv0 / lv3 / lv8）
     升下一级条件表 + 当前等级福利 + 等级规则；条件、福利都是示意值 -->
<template>
  <div class="page">
    <StatusBar />
    <NavBar type="sub" :title="t('等级详情')" @back="$router.back()" @refresh="toast(t('已刷新'))" @close="$router.push('/task')" />
    <div class="content col">
      <LevelCard :lv="lv" path>
        <template #head>
          <div class="row" style="gap:10px;align-items:center"><span class="lvt">LV{{ lv }}</span><VTag v-if="lv >= 3" tone="gold">{{ t('可申请 VIP') }}</VTag></div>
        </template>
        <div class="tb col">
          <template v-if="lv < 10">
            <div class="row t12 ink"><span class="grow">{{ t('升 LV{n} 条件', lv + 1) }}</span><span class="v">{{ t('当前值') }}</span><span class="v">{{ t('所需值') }}</span></div>
            <div v-for="(k, i) in ROWS" :key="k" class="row t14"><span class="grow ink">{{ t(k) }}</span><span class="v n14" :class="cur[i] >= need[i] ? 'cok' : 'ink'">{{ fmt(cur[i]) }}</span><span class="v n14 ink">{{ fmt(need[i]) }}</span></div>
          </template>
          <span v-else class="t14m ink" style="text-align:center;padding:8px 0">{{ t('已达最高等级') }}</span>
        </div>
      </LevelCard>

      <div class="card col">
        <span class="t16b hd">{{ t('LV{n} 当前福利', lv) }}</span>
        <template v-for="(b, i) in benefits" :key="i">
          <div v-if="i" class="hr" />
          <div class="bf row">
            <span class="bf-ic"><VIcon :name="b.icon" :size="20" color="#A87A00" /></span>
            <span class="col grow" style="gap:2px;min-width:0"><span class="t14m">{{ t(b.k) }}</span><span class="t12 c2">{{ b.sub }}</span></span>
          </div>
        </template>
      </div>

      <div class="card col rule">
        <span class="t16b">{{ t('等级规则') }}</span>
        <span v-for="(r, i) in RULES" :key="i" class="t12 c2">{{ t(r, i + 1, 3) }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import StatusBar from '@/components/v11/StatusBar.vue'
import NavBar from '@/components/v11/NavBar.vue'
import VIcon from '@/components/v11/VIcon.vue'
import VTag from '@/components/v11/VTag.vue'
import LevelCard from '@/components/v11/LevelCard.vue'
import { LIMIT, NEED, sceneFor } from '@/mock/task'
import { t } from '@/proto/i18n'
import { fmt } from '@/proto/fmt'
import { toast } from '@/proto/store'

const q = useRoute().query
const lv = Math.max(0, Math.min(10, Number(q.lv ?? String(q.s || 'lv3').replace('lv', '')) || 0))
const need = NEED[Math.min(lv + 1, 10)]
const cur = lv === 0 ? sceneFor('lv0').val : lv === 8 ? sceneFor('lv8').val : lv === 3 ? sceneFor('claim').val : NEED[lv]
const ROWS = ['有效交易额', '买入成功次数', '卖出成功次数']
const benefits = computed(() => [
  ...(lv >= 2 ? [{ icon: 'buy', k: '高级买入权限', sub: t('买入页可按订单自选挂单') }] : []),
  { icon: 'g-wallet', k: '单次买入上限', sub: `${fmt(LIMIT[lv])} ARB` },
  { icon: 'gift', k: '每日任务', sub: t('完成后可领取额外奖励') },
])
const RULES = [
  '{n}. 有效交易额、买入成功次数、卖出成功次数都达到要求后，自动升级。',
  '{n}. 等级只升不降。',
  '{n}. LV{n} 起、完成实名后可申请成为 VIP。',
]
</script>

<style scoped>
.page { min-height: 100vh; display: flex; flex-direction: column; }
.content { padding: 8px 16px 32px; gap: 16px; }
.lvt { font-family: var(--font-num); font-size: 30px; line-height: 36px; font-weight: 700; color: var(--ink); }
.ink { color: var(--ink); }
.cok { color: var(--success); }
.tb { padding: 14px; gap: 10px; margin-top: 4px; border-radius: 12px; background: #fff; }
.v { width: 72px; text-align: right; flex: none; }
.hd { padding: 16px 16px 0; }
.hr { height: 1px; background: var(--border); }
.bf { padding: 14px 16px; gap: 12px; }
.bf-ic { width: 36px; height: 36px; border-radius: 18px; background: var(--brand-tint); display: flex; align-items: center; justify-content: center; flex: none; }
.rule { padding: 16px; gap: 10px; }
</style>
