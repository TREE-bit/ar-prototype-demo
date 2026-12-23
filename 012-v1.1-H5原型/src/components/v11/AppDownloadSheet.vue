<!-- 下载银行 APP（012 ⑤-19，12-17 改成公共弹框）：首次添加、没装、唤醒失败点「去下载」都用它。固定带「先卸载正版」提醒（正版和我们提供的包名一样，不卸载装不上）。
     样子：确认 → 下载中 → 点击安装；下载失败（重试 / 用浏览器下载）；装不上（只有钱包 APP，看签名发现还是正版）。
     没允许「安装未知应用」→ 去设置（仅钱包 APP，12-22）。
     状态地址 downloadFail / downloadBad / downloadPerm 直接看；init 同理 -->
<template>
  <BottomSheet :show="show" title="" :mask-close="false" pad="20px 16px 28px" :title-h="20" @close="close">
    <span style="align-self:center"><BankIcon :name="bank" :size="56" /></span>
    <div class="col" style="gap:6px;align-items:center"><div class="t16b center">{{ x.title }}</div><div class="t14 c2 center" style="text-wrap:balance">{{ x.desc }}</div></div>
    <div v-if="st === 'ing'" class="bar"><i :style="{ width: pct + '%' }" /></div>
    <div v-if="st !== 'fail' && st !== 'perm'" class="warn row t12"><VIcon name="alert" :size="16" /><span class="grow">{{ b(t('手机上已有 PhonePe？先卸载它，再安装，不然装不上。')) }}</span></div>
    <VButton block :variant="st === 'ing' ? 'disabled' : 'primary'" @click="main">{{ x.btn }}</VButton>
    <button class="t14m c2" style="height:32px;flex:none" @click="sub">{{ x.sub }}</button>
  </BottomSheet>
</template>
<script setup lang="ts">
import { computed, onUnmounted, ref, watch } from 'vue'
import BottomSheet from './BottomSheet.vue'
import BankIcon from './BankIcon.vue'
import VIcon from './VIcon.vue'
import VButton from './VButton.vue'
import { t } from '@/proto/i18n'
import { toast } from '@/proto/store'
type St = 'ask' | 'ing' | 'done' | 'fail' | 'bad' | 'perm'
const props = withDefaults(defineProps<{ show: boolean; bank: string; name: string; init?: St }>(), { init: 'ask' })
const emit = defineEmits<{ close: []; installed: [] }>()
const b = (s: string) => s.replace(/PhonePe/g, props.name)
const st = ref<St>('ask'); const pct = ref(0); let tm = 0
const stop = () => clearInterval(tm)
onUnmounted(stop)
watch(() => props.show, (v) => { stop(); if (v) { st.value = props.init; pct.value = 0 } }, { immediate: true })
const x = computed(() => ({
  ask: { title: b(t('下载 AR 钱包提供的 PhonePe')), desc: t('登录它才能连接，别的版本连不上。'), btn: t('去下载'), sub: t('用浏览器下载') },
  ing: { title: b(t('下载 AR 钱包提供的 PhonePe')), desc: t('登录它才能连接，别的版本连不上。'), btn: t('下载中 {n}%', pct.value), sub: t('取消') },
  done: { title: t('下载好了'), desc: t('点「点击安装」，按手机提示装好。'), btn: t('点击安装'), sub: t('用浏览器下载') },
  fail: { title: t('下载失败'), desc: t('请检查网络后重试，或用浏览器下载。'), btn: t('重试'), sub: t('用浏览器下载') },
  bad: { title: b(t('PhonePe 没装上')), desc: b(t('手机上还是原来的 PhonePe。卸载它以后，再点安装。')), btn: t('重新安装'), sub: t('稍后再去') },
  perm: { title: t('请允许安装未知应用'), desc: t('在手机设置里打开「允许安装未知应用」，再回来点安装。'), btn: t('去设置'), sub: t('稍后再去') },
}[st.value]))
const load = () => { st.value = 'ing'; pct.value = 1; stop(); tm = window.setInterval(() => { pct.value = Math.min(100, pct.value + 17); if (pct.value >= 100) { stop(); st.value = 'done' } }, 300) }
const main = () => {
  if (st.value === 'ask' || st.value === 'fail') return load()
  if (st.value === 'ing') return
  if (st.value === 'perm') { toast(t('已打开手机设置')); st.value = 'done'; return }
  toast(t('正在安装…')); setTimeout(() => props.show && emit('installed'), 900)
}
const close = () => { stop(); emit('close') }
const sub = () => {
  if (st.value === 'ing' || st.value === 'bad' || st.value === 'perm') return close()
  stop(); toast(t('已交给浏览器下载，下好后点它安装')); emit('installed')
}
</script>
<style scoped>
.warn { padding: 10px 12px; gap: 8px; border-radius: 12px; background: var(--pending-tint); color: var(--pending); align-items: flex-start; flex: none; }
.bar { height: 6px; border-radius: 3px; background: var(--bg-subtle); overflow: hidden; flex: none; }
.bar i { display: block; height: 100%; background: var(--brand); transition: width .3s; }
</style>
