<!-- 004 ⑦ 邀请好友（我的 · 更多「邀请好友」进入；和 006 权益 ⑤g 共用同一套内容）。/main/invite?s=
     12-17：改版（墨黑邀请码主卡、3 步带图标和说明、团队中心入口、立即邀请固定底部）
     12-15：去掉「我的邀请」统计和好友列表，邀请的成员和奖励都在 010 团队中心看；快捷 / NPC 会员不显示入口
     page ⑦-1 / img ⑦-2 分享图片 / link ⑦-3 注册邀请 / app ⑦-4 下载 APP（已复制提示） -->
<template>
  <div class="page">
    <StatusBar />
    <NavBar type="sub" :title="t('邀请好友')" @back="$router.back()" @refresh="toast(t('已刷新'))" @close="$router.push('/main')" />
    <div class="content col">
      <div class="hero col">
        <span class="col" style="gap:4px"><span class="t20b cw">{{ t('邀请好友加入 AR Wallet') }}</span><span class="t12 ch2">{{ t('好友用你的邀请码注册，就会成为你的团队成员') }}</span></span>
        <div class="code row">
          <span class="col grow" style="gap:2px"><span class="t12 ch2">{{ t('我的邀请码') }}</span><span class="cd">ARBN1JU</span></span>
          <VButton size="S" @click="toast(t('已复制邀请码'))"><VIcon name="copy" :size="14" />{{ t('复制') }}</VButton>
        </div>
      </div>
      <!-- 12-17：原来只有序号和一句话，太空；每步加图标和一句说明，卡片撑满剩余高度 -->
      <div class="card steps col">
        <span class="t16b">{{ t('怎么邀请') }}</span>
        <div v-for="(x, i) in STEPS" :key="i" class="row stp">
          <span class="ic"><VIcon :name="x.icon" :size="24" /><i class="no">{{ i + 1 }}</i></span>
          <span class="col grow" style="gap:4px;min-width:0"><span class="t14m">{{ t(x.k) }}</span><span class="t12 c2">{{ t(...(x.d as [string])) }}</span></span>
        </div>
      </div>
      <button class="card tm row" @click="$router.push('/main/team')">
        <span class="tm-ic"><VIcon name="g-users" :size="20" /></span>
        <span class="col grow" style="gap:2px;min-width:0;text-align:left"><span class="t14m">{{ t('去团队中心查看') }}</span><span class="t12 c2">{{ t('邀请的成员和返佣都在这里看') }}</span></span>
        <VIcon name="chevron-right" :size="16" color="#6B727C" />
      </button>
    </div>
    <div class="bottom"><VButton block glow @click="share = 'img'">{{ t('立即邀请') }}</VButton></div>
    <InviteShare :show="!!share" :init="share || 'img'" @close="share = ''" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import StatusBar from '@/components/v11/StatusBar.vue'
import NavBar from '@/components/v11/NavBar.vue'
import VIcon from '@/components/v11/VIcon.vue'
import VButton from '@/components/v11/VButton.vue'
import InviteShare from '@/components/v11/InviteShare.vue'
import { t } from '@/proto/i18n'
import { toast } from '@/proto/store'

const s = (useRoute().query.s as string) || 'page'
const share = ref(['img', 'link', 'app'].includes(s) ? s : '')
if (s === 'app') setTimeout(() => toast(t('已复制下载链接')), 300)
const STEPS = [
  { icon: 'share', k: '分享你的专属链接或邀请海报', d: ['Telegram、WhatsApp、Facebook 都能发'] },
  { icon: 'g-user-plus', k: '好友注册并完成首笔交易', d: ['注册成功就是你的 {n} 级成员', 1] },
  { icon: 'g-gift', k: '好友交易越多，你的返佣越高', d: ['每笔返佣都能在账变记录里查到'] },
]
</script>

<style scoped>
.page { min-height: 100vh; display: flex; flex-direction: column; }
.content { padding: 8px 16px 16px; gap: 12px; flex: 1; }
.hero { padding: 20px; gap: 16px; border-radius: 20px; background: var(--bg-hero); }
.code { padding: 12px 12px 12px 16px; border-radius: 12px; background: var(--bg-hero-raised); gap: 10px; }
.cd { font-family: var(--font-num); font-size: 22px; line-height: 28px; font-weight: 700; letter-spacing: 1px; color: var(--brand); }
.steps { flex: 1; padding: 16px; gap: 10px; }
.stp { flex: 1; min-height: 84px; padding: 12px 14px 12px 18px; gap: 16px; border-radius: 12px; background: var(--bg-subtle); }
.ic { position: relative; width: 52px; height: 52px; border-radius: 16px; background: #fff; color: var(--text-primary); display: flex; align-items: center; justify-content: center; flex: none; }
.no { position: absolute; left: -6px; top: -6px; width: 20px; height: 20px; border-radius: 10px; background: var(--brand); color: var(--text-primary); font: 500 12px/20px var(--font-num); text-align: center; box-shadow: 0 0 0 2px var(--bg-subtle); }
.tm { padding: 16px; gap: 12px; }
.tm-ic { width: 40px; height: 40px; border-radius: 20px; background: var(--bg-subtle); display: flex; align-items: center; justify-content: center; flex: none; }
.bottom { position: sticky; bottom: 0; padding: 12px 16px 28px; background: #fff; border-top: 1px solid var(--border); z-index: 10; }
</style>
