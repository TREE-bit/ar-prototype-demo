<!-- 024 扫一扫（首页顶栏扫码进入，Figma 024 ⑱-1 / ⑱-6）。/scan?s=
     scan ⑱-1 扫一扫 / notArb ⑱-6 扫到的不是 ARB 收款码 / noCamera 相机权限被拒 / albumBad 相册图片没识别到（12-22）
     原型：点取景框 / 相册 = 识别到商户付款单 → ⑱-11 订单付款；底部 相册 / 输入收款地址（⑱-8b）。12-19：会员之间转账、我的收款码本期不做 -->
<template>
  <div class="page dark">
    <StatusBar />
    <div class="nav row"><button @click="$router.back()"><VIcon name="back" color="#fff" /></button><span class="t16b cw grow center">{{ t('扫一扫') }}</span><span style="width:24px" /></div>
    <Transition name="fd"><div v-if="bad" class="tip t14">{{ s === 'albumBad' ? t('没识别到付款码，请换一张清晰的图片') : t('这不是 ARB 付款码，请扫商户的付款码') }}</div></Transition>
    <!-- 12-22：会员没给相机权限 -->
    <div v-if="noCam" class="body col" style="gap:12px">
      <span class="nc-ic"><VIcon name="camera" :size="28" color="#fff" /></span>
      <span class="t16b cw">{{ t('需要相机权限才能扫码') }}</span>
      <span class="t14 hint center" style="padding:0 40px">{{ t('在手机设置里允许 AR Wallet 使用相机，或者直接输入收款地址') }}</span>
      <VButton size="M" style="margin-top:8px" @click="toast(t('已打开手机设置')); noCam = false">{{ t('去设置') }}</VButton>
    </div>
    <div v-else class="body col">
      <button class="frame" @click="hit">
        <i class="c tl" /><i class="c tr" /><i class="c bl" /><i class="c br" /><span class="line" />
      </button>
      <span class="t14 hint">{{ t('对准商户付款码，自动识别') }}</span>
    </div>
    <div class="acts row">
      <button v-for="a in ACTS" :key="a.k" class="ac col" @click="a.go()"><span class="ac-ic"><VIcon :name="a.icon" :size="22" color="#fff" /></span><span class="t12 cw">{{ t(a.k) }}</span></button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import StatusBar from '@/components/v11/StatusBar.vue'
import VButton from '@/components/v11/VButton.vue'
import VIcon from '@/components/v11/VIcon.vue'
import { t } from '@/proto/i18n'
import { toast } from '@/proto/store'

const router = useRouter()
const s = (useRoute().query.s as string) || 'scan'
const bad = ref(s === 'notArb' || s === 'albumBad')
const noCam = ref(s === 'noCamera')
let tm = 0
if (bad.value) tm = window.setTimeout(() => (bad.value = false), 4000)
const hit = () => { clearTimeout(tm); bad.value = false; router.push('/scan/transfer?m=order') }
const ACTS = [
  { k: '相册', icon: 'image', go: () => { toast(t('已识别商户付款单')); setTimeout(() => router.push('/scan/transfer?m=order'), 600) } },
  { k: '输入收款地址', icon: 'pencil', go: () => router.push('/scan/id') },
]
</script>

<style scoped>
.page { min-height: 100vh; display: flex; flex-direction: column; background: #141518; }
.page :deep(.sb) { color: #fff; }
.nav { height: 52px; padding: 0 16px; }
.center { text-align: center; }
.tip { position: absolute; left: 50%; top: 104px; transform: translateX(-50%); padding: 10px 16px; border-radius: 999px; background: #2C3440; color: #fff; white-space: nowrap; z-index: 2; }
.body { flex: 1; align-items: center; justify-content: center; gap: 24px; padding-bottom: 60px; }
.frame { position: relative; width: 236px; height: 236px; overflow: hidden; }
.c { position: absolute; width: 26px; height: 26px; border: 4px solid var(--brand); }
.tl { left: 0; top: 0; border-right: 0; border-bottom: 0; } .tr { right: 0; top: 0; border-left: 0; border-bottom: 0; }
.bl { left: 0; bottom: 0; border-right: 0; border-top: 0; } .br { right: 0; bottom: 0; border-left: 0; border-top: 0; }
.line { position: absolute; left: 16px; right: 16px; height: 2px; background: linear-gradient(90deg, transparent, var(--brand), transparent); animation: sc 2.4s ease-in-out infinite; }
@keyframes sc { 0% { top: 20px; } 50% { top: 210px; } 100% { top: 20px; } }
.nc-ic { width: 64px; height: 64px; border-radius: 32px; background: rgba(255, 255, 255, .14); display: flex; align-items: center; justify-content: center; }
.hint { color: rgba(255, 255, 255, .8); }
.acts { justify-content: space-around; padding: 0 24px 48px; }
.ac { gap: 10px; align-items: center; width: 96px; }
.ac-ic { width: 52px; height: 52px; border-radius: 26px; background: rgba(255, 255, 255, .14); display: flex; align-items: center; justify-content: center; }
.fd-enter-active, .fd-leave-active { transition: opacity .25s; } .fd-enter-from, .fd-leave-to { opacity: 0; }
</style>
