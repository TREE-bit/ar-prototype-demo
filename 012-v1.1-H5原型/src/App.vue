<template>
  <router-view :key="$route.fullPath" />
  <Teleport to="#phone-layer"><ToastHost /></Teleport>
  <UnfinishedDialog />
  <ResultSheet lock :show="pinLock.show" :title="t('支付密码已锁定')" :desc="t('今天输错次数太多，不能再输入支付密码，请明天再试')" :btn="t('知道了')" @primary="lockOk" />
  <StatePanel v-if="!proto.embed" />
</template>
<script setup lang="ts">
import ToastHost from '@/components/v11/ToastHost.vue'
import UnfinishedDialog from '@/components/v11/UnfinishedDialog.vue'
import StatePanel from '@/proto/StatePanel.vue'
import { watch } from 'vue'
import { useRouter } from 'vue-router'
import ResultSheet from '@/components/v11/ResultSheet.vue'
import { t } from '@/proto/i18n'
import { pinLock } from '@/proto/pinLock'
import { proto } from '@/proto/store'
// 扫码的入口页两端不一样：APP 是 ⑱-1 扫一扫，H5 是 ⑱-13 输入收款地址。停在入口页时切端，跟着换
const router = useRouter()
// 支付密码已锁定：点「知道了」留在原来的页；在修改支付密码页锁定的，回上一页
const lockOk = () => { pinLock.show = false; if (router.currentRoute.value.path === '/main/paymentPwd') { if (window.history.state?.back) router.back(); else router.replace('/main/securityCenter') } }
watch(() => proto.end, (v) => {
  const r = router.currentRoute.value
  if (v === 'h5' && r.path === '/scan') router.replace('/scan/id?s=h5')
  if (v === 'app' && r.path === '/scan/id' && String(r.query.s).startsWith('h5')) router.replace('/scan')
})
</script>
<style lang="scss">
#phone-layer { position: fixed; top: 0; bottom: 0; left: 50%; transform: translateX(-50%); width: 10rem; z-index: 40; pointer-events: none; overflow: hidden; }
</style>
