<!-- v11/ResultSheet（12-17）：密码类操作的结果 → 从底部上滑的弹框，盖在刚填完的页面上。点遮罩不关，只能点按钮离开。
     用在：008 登录密码已重置（忘记密码、重置密码）、009 支付密码已设置 / 已修改 / 已重设、支付密码已锁定（lock，红色锁图标）。图标、间距都一样。中间可插内容（设置成功时放账户安全进度） -->
<template>
  <BottomSheet :show="show" :closable="false" :mask-close="false" pad="28px 16px 28px" :gap="16">
    <div class="col" style="align-items:center;gap:4px;flex:none;text-align:center">
      <span class="ic" :class="{ lock }"><VIcon :name="lock ? 'lock' : 'check-circle'" :size="32" :color="lock ? '#E5484D' : '#17A05A'" /></span>
      <span class="t20b">{{ title }}</span>
      <span class="t14 c2">{{ desc }}</span>
    </div>
    <slot />
    <div class="col" style="gap:16px;flex:none">
      <VButton block glow @click="$emit('primary')">{{ btn }}</VButton>
      <button v-if="link" class="t14m c2" style="height:20px;align-self:center" @click="$emit('link')">{{ link }}</button>
    </div>
  </BottomSheet>
</template>
<script setup lang="ts">
import BottomSheet from './BottomSheet.vue'
import VIcon from './VIcon.vue'
import VButton from './VButton.vue'
defineProps<{ show: boolean; title: string; desc: string; btn: string; link?: string; lock?: boolean }>()
defineEmits(['primary', 'link'])
</script>
<style scoped>
.ic { width: 64px; height: 64px; border-radius: 32px; background: var(--success-tint); display: flex; align-items: center; justify-content: center; margin-bottom: 8px; }
.ic.lock { background: var(--danger-tint); }
</style>
