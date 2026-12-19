<!-- 020 下载 App（Figma 020 ⑭-1 / ⑭-2）。/main/download?s=
     android ⑭-1 / ios ⑭-2 iPhone 点下载 → 提示暂不支持 iOS（真机按 UA 判断，状态面板可直接演示）
     白底 + 两枚淡金币背景；正式 AR Logo；只有 Android，显示版本号不显示大小。入口：我的 · 更多 · 下载官方 APP；实名认证网页端未通过 3 次也引导到这里 -->
<template>
  <div class="page">
    <img :src="coin" class="coin k1" alt="" />
    <img :src="coin" class="coin k2" alt="" />
    <StatusBar />
    <NavBar type="sub" :title="t('下载 APP')" @back="$router.back()" @refresh="toast(t('已刷新'))" @close="$router.push('/main')" />
    <div class="content col">
      <div class="col" style="align-items:center;gap:0">
        <img :src="logo" class="logo" alt="AR Wallet" />
        <span class="n22 name">AR Wallet</span>
        <span class="t14 c2" style="margin-top:12px">{{ t('安全、快速的 UPI 交易钱包') }}</span>
        <span class="ver row t12m c2"><VIcon name="smartphone" :size="14" />{{ t('Android · 版本 v{n}', '2.6.3') }}</span>
      </div>
      <div class="card col">
        <template v-for="(x, i) in FEATS" :key="i">
          <div v-if="i" class="hr" />
          <div class="fr row"><span class="ic"><VIcon :name="x[0]" :size="20" color="#A87A00" /></span><span class="col grow" style="gap:2px"><span class="t14m">{{ t(x[1]) }}</span><span class="t12 c3">{{ t(x[2]) }}</span></span></div>
        </template>
      </div>
    </div>
    <div class="bottom col">
      <span class="t12 c3 center">{{ t('目前只支持 Android 手机') }}</span>
      <VButton block glow @click="download">{{ t('下载 Android 版') }}</VButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import StatusBar from '@/components/v11/StatusBar.vue'
import NavBar from '@/components/v11/NavBar.vue'
import VIcon from '@/components/v11/VIcon.vue'
import VButton from '@/components/v11/VButton.vue'
import logo from '@/assets/svg/ar-logo.svg'
import coin from '@/assets/svg/bg-coin.svg'
import { t } from '@/proto/i18n'
import { toast } from '@/proto/store'

const s = (useRoute().query.s as string) || 'android'
const FEATS = [
  ['scanface', '实名认证更快', 'APP 支持真人识别，通过率更高'],
  ['g-bell', '订单实时提醒', '买入、卖出、申诉有变化马上推送'],
  ['shield', '交易更安全', '官方渠道下载，资金和账户更有保障'],
]
const isIOS = () => s === 'ios' || /iPhone|iPad|iPod/.test(navigator.userAgent)
const download = () => (isIOS() ? toast(t('暂不支持 iOS，请使用 Android 手机下载'), false) : toast(t('开始下载')))
if (s === 'ios') setTimeout(download, 400)
</script>

<style scoped>
.page { min-height: 100vh; display: flex; flex-direction: column; position: relative; overflow: hidden; background: var(--bg-canvas); }
.coin { position: absolute; pointer-events: none; opacity: .6; }
.k1 { width: 130px; height: 130px; left: -46px; top: -30px; transform: rotate(-20deg); }
.k2 { width: 240px; height: 240px; left: 290px; top: 250px; }
.content { padding: 24px 16px 24px; gap: 40px; flex: 1; position: relative; }
.logo { width: 120px; height: 120px; border-radius: 20px; }
.name { margin-top: 12px; }
.ver { height: 28px; padding: 0 12px; gap: 6px; margin-top: 12px; border-radius: 999px; background: var(--bg-subtle); }
.hr { height: 1px; background: var(--border); }
.fr { padding: 14px 16px; gap: 12px; }
.ic { width: 40px; height: 40px; border-radius: 20px; background: var(--brand-tint-strong); display: flex; align-items: center; justify-content: center; flex: none; }
.bottom { position: sticky; bottom: 0; padding: 12px 16px 28px; gap: 8px; background: #fff; border-top: 1px solid var(--border); z-index: 1; }
</style>
