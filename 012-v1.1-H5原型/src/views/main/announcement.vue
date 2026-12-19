<!-- 018 平台公告与活动（Figma 018 ⑫-1 ~ ⑫-5）。两个入口、共用详情模板。/main/announcement?s=
     notice ⑫-1 平台公告（未读红点 + 标题加粗）/ noticeDetail ⑫-2 公告详情（进入即已读）/ activity ⑫-3 活动 / activityDetail ⑫-4 活动详情
     empty ⑫-5 暂无公告 / activityEmpty 暂无活动；详情带 &id= -->
<template>
  <div class="page">
    <StatusBar />
    <NavBar type="sub" :title="t(TITLE)" @back="$router.back()" @refresh="toast(t('已刷新'))" @close="$router.push('/main')" />

    <!-- 详情（公告 / 活动同一模板：标题 + 时间 + 可选封面 + 正文） -->
    <div v-if="item" class="content col">
      <div class="col" style="gap:6px;margin-top:8px"><span class="t20b">{{ tt(item.title) }}</span><span class="n12 c3">{{ item.at }}</span></div>
      <div v-if="item.cover !== false" class="cover col"><VIcon name="image" :size="28" color="#FFC40B" /><span class="t12 ch2">{{ kind === 'activity' ? t('活动横幅图（后台上传）') : t('封面图（可选，后台上传）') }}</span></div>
      <p v-for="(b, i) in item.body" :key="i" class="bd c2">{{ tt(b) }}</p>
    </div>

    <!-- 列表 -->
    <div v-else-if="list.length" class="content col">
      <div v-if="kind === 'notice'" class="card col">
        <template v-for="(n, i) in list" :key="n.id">
          <div v-if="i" class="hr" />
          <button class="nr col" @click="open(n.id)">
            <span class="row" style="gap:8px"><i v-if="!read.has(n.id)" class="dot" /><span class="t14 ellipsis" :class="{ b: !read.has(n.id) }">{{ tt(n.title) }}</span></span>
            <span class="t12 sum" :class="read.has(n.id) ? 'c3' : 'c2'">{{ tt(n.sum || n.body[0]) }}</span>
            <span class="n12 c3">{{ n.at }}</span>
          </button>
        </template>
      </div>
      <template v-else>
        <button v-for="n in list" :key="n.id" class="ac card col" @click="open(n.id)">
          <div class="cover sm col"><VIcon name="image" :size="28" color="#FFC40B" /><span class="t12 ch2">{{ t('活动横幅图（后台上传，{n} : {n}）', '2.6', 1) }}</span></div>
          <span class="row" style="gap:8px"><i v-if="!read.has(n.id)" class="dot" /><span class="t16b ellipsis">{{ tt(n.title) }}</span></span>
          <span class="n12 c3">{{ n.at }}</span>
        </button>
      </template>
      <span v-if="kind === 'notice'" class="t12 c3 center">{{ t('上滑加载更多') }}</span>
    </div>

    <div v-else class="none col">
      <span class="n-ic"><VIcon :name="kind === 'notice' ? 'megaphone' : 'gift'" :size="24" color="#6B727C" /></span>
      <span class="t16b">{{ kind === 'notice' ? t('暂无公告') : t('暂无活动') }}</span>
      <span class="t12 c3">{{ kind === 'notice' ? t('平台发布的公告会显示在这里') : t('平台发布的活动会显示在这里') }}</span>
    </div>
  </div>
</template>

<script lang="ts">
import { reactive } from 'vue'
// 已读状态（原型内跨页保留）：点进详情即已读
const read = reactive(new Set<string>(['n3', 'n4', 'a3']))
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import StatusBar from '@/components/v11/StatusBar.vue'
import NavBar from '@/components/v11/NavBar.vue'
import VIcon from '@/components/v11/VIcon.vue'
import { t } from '@/proto/i18n'
import { toast } from '@/proto/store'

// 文案：[key, ...参数]
type Tx = [string, ...(string | number)[]]
interface Item { id: string; title: Tx; at: string; body: Tx[]; cover?: boolean; sum?: Tx }
// 12-16（K2-344）：按后台排序值排，不按时间倒序；首页提醒位取第一条
const NOTICES: Item[] = [
  { id: 'n1', title: ['关于周末 UPI 通道维护的通知'], at: '2026-12-01 15:36', cover: false, body: [['本周六 {n}–{n} 平台将维护 UPI 通道，期间买入、卖出暂停，请提前安排交易。', '02:00', '04:00']] },
  { id: 'n2', title: ['卖出数量调整为 {n} 的整数倍', 100], at: '2026-11-29 10:00', cover: false, body: [['即日起卖出数量只能是 {n} 的整数倍，默认填写可用余额的最大整百。', 100]] },
  { id: 'n3', title: ['谨防诈骗：平台不会私下联系你'], at: '2026-11-20 09:12', sum: ['平台不会通过在线客服以外的任何方式联系你，请勿向任何人透露验证码和支付密码。'], body: [
    ['{n} 平台不会通过在线客服以外的任何方式联系你，请警惕冒充平台的电话、短信和社交账号。', '1.'],
    ['{n} 申诉订单如果买卖双方 {n} 小时内都没有联系客服，客服会按最初上传的凭证处理。', '2.', 24],
    ['{n} 上传虚假凭证，平台有权冻结账户。', '3.'],
    ['{n} 请勿向任何人透露验证码和支付密码。', '4.'],
  ] },
  { id: 'n4', title: ['AR Wallet 交易指南'], at: '2026-11-05 18:30', cover: false, body: [['买入、卖出、申诉的完整流程说明，第一次使用前建议先看一遍。']] },
]
const ACTS: Item[] = [
  { id: 'a1', title: ['充值赠送 {n}%', 1], at: '2026-12-01 18:50', body: [
    ['活动期间，通过 USDT 通道充值成功即可获得充值金额 {n}% 的奖励，奖励实时到账，可在账变记录查看。', 1],
    ['同一账户每天最多领取 {n} 次，单次奖励上限 {n} ARB。', 3, 500],
    ['如发现刷单等异常行为，平台有权取消奖励。活动最终解释权归平台所有。'],
  ] },
  { id: 'a2', title: ['新人首单奖励翻倍'], at: '2026-11-25 10:00', body: [] },
  { id: 'a3', title: ['邀请好友，返佣升级'], at: '2026-11-10 09:30', body: [] },
]

const route = useRoute(); const router = useRouter()
const s = (route.query.s as string) || 'notice'
const kind = s.startsWith('activity') ? 'activity' : 'notice'
const all = kind === 'notice' ? NOTICES : ACTS
const list = computed(() => (s === 'empty' || s === 'activityEmpty' ? [] : all))
const id = (route.query.id as string) || (s === 'noticeDetail' ? 'n3' : s === 'activityDetail' ? 'a1' : '')
const item = id ? all.find((x) => x.id === id) : undefined
if (item) read.add(item.id)
const TITLE = item ? (kind === 'notice' ? '公告详情' : '活动详情') : kind === 'notice' ? '平台公告' : '活动'
const tt = (x: Tx) => t(...x)
const open = (i: string) => router.push({ path: '/main/announcement', query: { s: kind === 'notice' ? 'noticeDetail' : 'activityDetail', id: i } })
</script>

<style scoped>
.page { min-height: 100vh; display: flex; flex-direction: column; }
.content { padding: 8px 16px 32px; gap: 12px; flex: 1; }
.b { font-weight: 500; }
.hr { height: 1px; background: var(--border); }
.nr { padding: 14px 16px; gap: 6px; text-align: left; width: 100%; }
.dot { width: 8px; height: 8px; border-radius: 4px; background: var(--danger); flex: none; }
.sum { overflow: hidden; display: -webkit-box; -webkit-line-clamp: 1; -webkit-box-orient: vertical; }
.cover { height: 138px; border-radius: 16px; background: var(--bg-hero); align-items: center; justify-content: center; gap: 8px; }
.cover.sm { height: 128px; border-radius: 12px; }
.bd { font-size: 14px; line-height: 20px; }
.ac { padding: 12px 12px 14px; gap: 4px; text-align: left; width: 100%; }
.ac > span { padding: 0 4px; } .ac > .cover { margin-bottom: 6px; }
.none { padding: 120px 16px 0; gap: 12px; align-items: center; }
.n-ic { width: 48px; height: 48px; border-radius: 24px; background: var(--bg-subtle); display: flex; align-items: center; justify-content: center; margin-bottom: 4px; }
</style>
