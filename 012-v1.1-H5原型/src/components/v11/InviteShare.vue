<!-- 邀请分享弹层（004 ⑦-2 分享图片 / ⑦-3 注册邀请 / ⑦-4 下载 APP；和 006 权益 ⑤g-2~4 共用） -->
<template>
  <div v-if="show && tab === 'img'" class="poster col" @click.self="$emit('close')">
    <div class="pt col">
      <span class="logo"><b class="cgold">AR</b>Wallet</span>
      <span class="t16b cw">{{ t('一起来 AR Wallet 买卖赚奖励') }}</span>
      <span class="t12 ch2">{{ t('扫码注册，成为我的团队成员') }}</span>
      <div class="pq col">
        <span class="t12 c2">{{ t('邀请码') }}</span>
        <span class="code">{{ CODE }}</span>
        <span class="dash" />
        <img :src="qr" alt="" style="width:170px;height:170px" />
      </div>
    </div>
  </div>
  <BottomSheet :show="show" handle :closable="false" pad="10px 20px 24px" :gap="16" @close="$emit('close')">
    <div class="row" style="gap:8px;justify-content:center;flex:none">
      <button v-for="x in TABS" :key="x.k" class="tb t12m" :class="tab === x.k ? 'on' : 'c2'" @click="tab = x.k">{{ t(x.label) }}</button>
    </div>
    <template v-if="tab !== 'img'">
      <div v-for="f in fields" :key="f.label" class="fd row">
        <span class="col grow" style="gap:2px;min-width:0"><span class="t12 c3">{{ t(f.label) }}</span><span class="n14 ellipsis">{{ f.v }}</span></span>
        <VButton size="S" @click="toast(t(f.toast))"><VIcon name="copy" :size="14" />{{ t('复制') }}</VButton>
      </div>
      <span class="t12 c3" style="flex:none">{{ tab === 'link' ? t('好友用网页链接注册（或注册时填邀请码），注册成功即成为你的 {n} 级成员', 1) : t('好友用这个链接下载 APP 并注册，注册成功即成为你的 {n} 级成员', 1) }}</span>
    </template>
    <div class="row" style="justify-content:space-around;flex:none">
      <button v-for="a in apps" :key="a.k" class="ap col" @click="a.act()">
        <img v-if="a.img" class="ap-ic" :src="a.img" alt="" /><span v-else class="ap-ic" :style="{ background: a.bg }"><VIcon :name="a.icon!" :size="24" :color="a.fg" /></span><span class="t12 c2">{{ t(a.k) }}</span>
      </button>
    </div>
    <button class="t14m c2" style="height:32px;flex:none" @click="$emit('close')">{{ t('取消') }}</button>
  </BottomSheet>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import BottomSheet from './BottomSheet.vue'
import VIcon from './VIcon.vue'
import VButton from './VButton.vue'
import qr from '@/assets/svg/qr-invite.svg'
// 官方社交标志（Figma v11/ShareTarget 1095:1456，52×52 带底色整图）
import IC_TG from '@/assets/svg/share-telegram.svg'
import IC_WA from '@/assets/svg/share-whatsapp.svg'
import IC_FB from '@/assets/svg/share-facebook.svg'
import { t } from '@/proto/i18n'
import { proto, toast } from '@/proto/store'
const props = withDefaults(defineProps<{ show: boolean; init?: string }>(), { init: 'img' })
defineEmits(['close'])
const CODE = 'ARBN1JU'
const TABS = [{ k: 'img', label: '分享图片' }, { k: 'link', label: '注册邀请' }, { k: 'app', label: '下载 APP' }]
const tab = ref(props.init)
watch(() => [props.show, props.init], () => (tab.value = props.init))
const fields = computed(() => tab.value === 'link'
  ? [{ label: '邀请码', v: CODE, toast: '已复制邀请码' }, { label: '网页注册链接', v: `https://arwallet.app/r/${CODE}`, toast: '已复制注册链接' }]
  : [{ label: 'APP 下载链接', v: `https://arwallet.app/download?c=${CODE}`, toast: '已复制下载链接' }])
const apps = computed<{ k: string; icon?: string; bg?: string; fg?: string; img?: string; act: () => void }[]>(() => [
  tab.value === 'img'
    ? { k: '保存图片', icon: 'download', bg: 'var(--brand-tint-strong)', fg: '#A87A00', act: () => toast(t(proto.end === 'app' ? '已保存到相册' : '图片已下载')) }
    : { k: '复制链接', icon: 'link', bg: 'var(--brand-tint-strong)', fg: '#A87A00', act: () => toast(t(tab.value === 'link' ? '已复制注册链接' : '已复制下载链接')) },
  { k: 'Telegram', img: IC_TG, act: () => toast(t('已打开')) },
  { k: 'WhatsApp', img: IC_WA, act: () => toast(t('已打开')) },
  { k: 'Facebook', img: IC_FB, act: () => toast(t('已打开')) },
])
</script>

<style scoped>
.poster { position: fixed; inset: 0 0 auto; top: 56px; z-index: 1001; align-items: center; pointer-events: auto; }
.pt { width: 300px; padding: 24px; gap: 6px; align-items: center; border-radius: 20px; background: var(--bg-hero); box-shadow: var(--shadow-float); }
.logo { font-family: var(--font-num); font-size: 30px; font-weight: 700; color: #fff; line-height: 38px; }
.pq { margin-top: 12px; width: 100%; padding: 16px; gap: 8px; align-items: center; border-radius: 16px; background: #fff; }
.code { font-family: var(--font-num); font-size: 22px; line-height: 28px; font-weight: 700; color: var(--brand-text); letter-spacing: 1px; }
.dash { align-self: stretch; border-top: 1px dashed var(--border); margin: 4px 0; }
.tb { height: 32px; padding: 0 14px; border-radius: 999px; box-shadow: inset 0 0 0 1px var(--border); background: #fff; }
.tb.on { background: var(--brand-tint); box-shadow: inset 0 0 0 1.5px var(--brand); }
.fd { padding: 8px 8px 8px 14px; gap: 10px; border-radius: 12px; background: var(--bg-subtle); flex: none; }
.ap { gap: 6px; align-items: center; width: 72px; }
.ap-ic { width: 52px; height: 52px; border-radius: 26px; display: flex; align-items: center; justify-content: center; }
</style>
