<!-- H5 唤醒失败（12-17 19:02 用户定）：点了打开 / 去付款，3 秒后页面没切走，或被浏览器退回网页，就弹它。重连、添加、APP 收银台共用。
     12-25：不放「换一个账户」，关掉弹框回到原来的页面再换。
     web = 在聊天软件里打开网页，或不是 Chrome 内核、确定唤不起的安卓浏览器（按浏览器识别），打不开 APP，也可能下载不了 → 复制链接用 Chrome 打开。不写「没装」，因为也可能是浏览器拦住了 -->
<template>
  <BottomSheet :show="show" title="" :mask-close="false" pad="20px 16px 28px" :title-h="20" @close="$emit('close')">
    <div class="ic"><VIcon name="smartphone" :size="28" /></div>
    <div class="col" style="gap:6px;align-items:center">
      <div class="t16b center">{{ b(web ? t('这里打不开 PhonePe') : t('没打开 PhonePe')) }}</div>
      <div class="t14 c2 center" style="text-wrap:balance">{{ b(web ? t('请复制链接，用 Chrome 浏览器打开。') : t('可能没装 AR 钱包提供的 PhonePe，或被浏览器拦住。')) }}</div>
    </div>
    <VButton block @click="web ? copy() : $emit('download')">{{ web ? t('复制链接') : b(t('去下载 PhonePe')) }}</VButton>
    <VButton v-if="!web" block variant="secondary" @click="$emit('retry')">{{ t('已装好，再试一次') }}</VButton>
  </BottomSheet>
</template>
<script setup lang="ts">
import BottomSheet from './BottomSheet.vue'
import VIcon from './VIcon.vue'
import VButton from './VButton.vue'
import { t } from '@/proto/i18n'
import { toast } from '@/proto/store'
const props = defineProps<{ show: boolean; name: string; web?: boolean }>()
defineEmits<{ close: []; download: []; retry: [] }>()
const b = (s: string) => s.replace(/PhonePe/g, props.name)
const copy = () => toast(t('已复制链接'))
</script>
<style scoped>
.ic { width: 56px; height: 56px; border-radius: 999px; background: var(--danger-tint); color: var(--danger); display: flex; align-items: center; justify-content: center; align-self: center; flex: none; }
</style>
