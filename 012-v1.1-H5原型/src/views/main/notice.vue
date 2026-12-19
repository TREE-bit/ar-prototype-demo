<!-- 011 站内信 · 消息中心（Figma 011 ⑪c ~ ⑪g）。/main/notice?s=
     all ⑪c 全部（6 条未读）/ open ⑪d 点一条 → 展开 + 已读 / push ⑪e 新消息顶部横幅（4 秒自动收起，点横幅展开这条）/ empty ⑪g 空收件箱
     进入不算已读；点一条 = 已读 + 原地展开（全文 + 完整时间 + 收起）；「全部已读」清空未读，没有未读时置灰。首页 / 我的铃铛同步未读数（超过 99 显示 99+） -->
<template>
  <div class="page">
    <StatusBar />
    <div class="nav row">
      <button class="side row" @click="$router.back()"><VIcon name="back" /></button>
      <span class="t16b grow center">{{ t('消息中心') }}</span>
      <button class="side t14m" :class="unread && !empty ? '' : 'c3'" :disabled="!unread || empty" style="text-align:right" @click="readAll">{{ t('全部已读') }}</button>
    </div>
    <div class="cats row">
      <VChip v-for="c in CATS" :key="c" :state="cat === c ? 'ink' : 'off'" @click="cat = c">{{ t(c) }}</VChip>
    </div>
    <div v-if="list.length" class="content col">
      <button v-for="m in list" :key="m.id" class="card mr col" @click="tap(m)">
        <span class="row" style="gap:8px">
          <i v-if="!m.read" class="dot" />
          <span class="tag t11m" :class="TONE[m.cat]">{{ t(m.cat) }}</span>
          <span class="t16 grow ellipsis" :class="m.read ? 'c2' : 'b'">{{ t(m.title) }}</span>
          <span class="t12 c3 num">{{ t(...m.time) }}</span>
        </span>
        <span class="t12 c2 body" :class="{ clamp: open !== m.id }">{{ t(...m.body) }}</span>
        <span v-if="m.no" class="row"><CopyNo :no="m.no" :text="t('复制子单号')" /></span>
        <span v-if="open === m.id" class="row t12"><span class="c3 num grow">{{ m.full }}</span><span class="row t12m cbt" style="gap:2px">{{ t('收起') }}<VIcon name="chevron-up" :size="14" /></span></span>
        <span v-else-if="long(m)" class="row t12m cbt" style="gap:2px">{{ t('查看全部') }}<VIcon name="chevron-down" :size="14" /></span>
      </button>
      <span class="t12 c3 center">{{ t('上滑加载更多') }}</span>
    </div>
    <div v-else class="none col">
      <span class="n-ic"><VIcon name="g-bell" :size="24" color="#6B727C" /></span>
      <span class="t16b">{{ t('还没有消息') }}</span>
      <span class="t12 c3">{{ t('交易、账户和平台通知会出现在这里') }}</span>
    </div>

    <!-- ⑪e 新消息顶部横幅：约 4 秒自动收起；点横幅展开这条 -->
    <Transition name="drop">
      <button v-if="banner" class="push col" @click="openNew">
        <span class="row t12 c2" style="gap:6px"><span class="ar n12">AR</span><b class="t12m">AR Wallet</b><span class="grow" /><span class="c3">{{ t('现在') }}</span></span>
        <span class="t14m">{{ t('账户 · 商户通道恢复通知') }}</span>
        <span class="t12 c2 ellipsis">{{ t(...NEW_MSG.body) }}</span>
      </button>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import StatusBar from '@/components/v11/StatusBar.vue'
import CopyNo from '@/components/v11/CopyNo.vue'
import VIcon from '@/components/v11/VIcon.vue'
import VChip from '@/components/v11/VChip.vue'
import { MSGS, NEW_MSG, unread, type Msg } from '@/mock/notice'
import { t } from '@/proto/i18n'

const s = (useRoute().query.s as string) || 'all'
const CATS = ['全部', '交易', '账户', '平台']
const TONE: Record<string, string> = { '交易': 'gold', '账户': 'blue', '平台': 'gray' }
const cat = ref('全部')
const empty = s === 'empty'
const list = computed(() => (empty ? [] : MSGS.filter((m) => cat.value === '全部' || m.cat === cat.value)))
const open = ref('')
const long = (m: Msg) => t(...m.body).length > 46
const tap = (m: Msg) => { if (open.value === m.id) { open.value = ''; return } m.read = true; open.value = m.id }
const readAll = () => MSGS.forEach((m) => (m.read = true))
const banner = ref(false)
const showBanner = () => { banner.value = true; setTimeout(() => (banner.value = false), 4000) }
const openNew = () => {
  banner.value = false
  if (!MSGS.find((m) => m.id === NEW_MSG.id)) MSGS.unshift({ ...NEW_MSG })
  const m = MSGS[0]; m.read = true; open.value = m.id; cat.value = '全部'
}
if (s === 'open') { const m = MSGS.find((x) => x.id === 'm4')!; m.read = true; open.value = 'm4' }
if (s === 'push') setTimeout(() => { if (!MSGS.find((m) => m.id === NEW_MSG.id)) MSGS.unshift({ ...NEW_MSG }); showBanner() }, 400)
</script>

<style scoped>
.page { min-height: 100vh; display: flex; flex-direction: column; }
.nav { height: 52px; padding: 0 16px; }
.side { width: 84px; flex: none; }
.cats { padding: 4px 16px 8px; gap: 8px; }
.content { padding: 4px 16px 32px; gap: 12px; flex: 1; }
.mr { padding: 16px; gap: 8px; text-align: left; width: 100%; }
.dot { width: 8px; height: 8px; border-radius: 4px; background: var(--danger); flex: none; }
.tag { height: 20px; padding: 0 8px; border-radius: 6px; display: inline-flex; align-items: center; flex: none; }
.tag.gold { background: var(--brand-tint-strong); color: var(--brand-text); }
.tag.blue { background: var(--info-tint); color: var(--info); }
.tag.gray { background: var(--bg-subtle); color: var(--text-secondary); }
.t16 { font-size: 14px; line-height: 20px; font-weight: 500; }
.clamp { overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
.none { padding: 140px 16px 0; gap: 12px; align-items: center; }
.n-ic { width: 48px; height: 48px; border-radius: 24px; background: var(--bg-subtle); display: flex; align-items: center; justify-content: center; margin-bottom: 4px; }
.push { position: fixed; left: 8px; right: 8px; top: 30px; z-index: 60; padding: 14px; gap: 4px; border-radius: 20px; background: rgba(255, 255, 255, .96); box-shadow: var(--shadow-float); text-align: left; max-width: 374px; margin: 0 auto; }
.ar { width: 20px; height: 20px; border-radius: 6px; background: var(--brand); color: var(--text-primary); font-weight: 500; font-size: 11px; display: flex; align-items: center; justify-content: center; }
.drop-enter-active, .drop-leave-active { transition: transform .3s, opacity .3s; } .drop-enter-from, .drop-leave-to { transform: translateY(-120%); opacity: 0; }
</style>
