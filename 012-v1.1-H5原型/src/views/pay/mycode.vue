<!-- 024 ⑱-2 我的收款码（扫一扫底部进入）。/scan/mycode：姓名 + 收款地址（可复制）+ 二维码，可保存图片 -->
<template>
  <div class="page">
    <StatusBar />
    <NavBar type="sub" :title="t('我的收款码')" @back="$router.back()" @refresh="toast(t('已刷新'))" @close="$router.push('/home')" />
    <div class="content col">
      <div class="card qc col">
        <span class="av">{{ ME.name[0] }}</span>
        <span class="t16b">{{ ME.name }}</span>
        <button class="row t12 c2" style="gap:4px" @click="toast(t('已复制收款地址'))">{{ t('收款地址 {addr}', short(ME.id)) }}<VIcon name="copy" :size="14" color="#A87A00" /></button>
        <img :src="qr" class="qr" alt="" />
        <span class="t12 c2">{{ t('让对方用 ARWallet「扫一扫」，给你转 ARB') }}</span>
      </div>
    </div>
    <div class="bottom col">
      <span class="t12 c3" style="text-align:center">{{ t('收款码只用于 ARB 转账，长期有效') }}</span>
      <VButton variant="secondary" block @click="toast(t('已保存到相册'))">{{ t('保存图片') }}</VButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import StatusBar from '@/components/v11/StatusBar.vue'
import NavBar from '@/components/v11/NavBar.vue'
import VIcon from '@/components/v11/VIcon.vue'
import VButton from '@/components/v11/VButton.vue'
import qr from '@/assets/svg/qr-invite.svg'
import { ME, short } from '@/mock/pay'
import { t } from '@/proto/i18n'
import { toast } from '@/proto/store'
</script>

<style scoped>
.page { min-height: 100vh; display: flex; flex-direction: column; }
.content { padding: 8px 16px 24px; gap: 16px; flex: 1; }
.qc { border-radius: 20px; padding: 28px 16px 24px; gap: 8px; align-items: center; text-align: center; }
.av { width: 52px; height: 52px; border-radius: 26px; background: var(--brand); color: var(--brand-text-strong); font-size: 20px; font-weight: 700; display: flex; align-items: center; justify-content: center; }
.qr { width: 180px; height: 180px; margin: 12px 0 8px; }
.bottom { position: sticky; bottom: 0; background: #fff; border-top: 1px solid var(--border); padding: 12px 16px 28px; gap: 8px; z-index: 10; }
</style>
