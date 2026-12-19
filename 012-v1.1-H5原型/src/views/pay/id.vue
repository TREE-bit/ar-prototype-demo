<!-- 024 输入收款地址（扫一扫底部进入；H5 点扫码直接进）。/scan/id?s=
     order 输入的地址对应有商户订单：显示商户、订单号、应付金额，金额由订单定，不能修改 → 下一步进 ⑱-11
     empty ⑱-8b 还没填 / notFound ⑱-8c 找不到这个收款地址 / member 输入的是会员地址 → 点下一步后端提示（同线上）
     h5 ⑱-13 H5 点扫一扫进来：多「上传二维码」入口 / h5Bad ⑱-13b 上传的图片识别不到付款码
     12-19：会员之间转账、我的收款码本期不做；原型：AR88 开头 = 商户付款单地址，其他 AR 开头 = 会员地址 -->
<template>
  <div class="page">
    <StatusBar />
    <NavBar type="sub" :title="t('输入收款地址')" @back="$router.back()" @refresh="toast(t('已刷新'))" @close="$router.push('/home')" />
    <div class="content col">
      <div class="card box col">
        <span class="t12m c2">{{ t('收款地址') }}</span>
        <div class="ip row" :class="{ err: bad }">
          <input v-model.trim="id" class="grow inp" :placeholder="t('粘贴或输入收款地址')" />
          <button v-if="id" @click="id = ''"><VIcon name="x-circle" :size="18" color="#9EA4AC" /></button>
        </div>
        <span v-if="bad" class="t12 cdanger">{{ t('找不到这个收款地址，请核对后重新输入') }}</span>
        <span v-else-if="!order" class="t12 c3">{{ t('输入商户付款单上的收款地址') }}</span>
        <div v-if="order" class="who col" style="gap:12px;align-items:stretch">
          <div class="row" style="gap:12px"><span class="av">{{ ORDER.merchant[0] }}</span>
            <span class="col grow" style="min-width:0"><span class="t12 c3">{{ t('这个地址有一笔待付款订单') }}</span><span class="t16b">{{ ORDER.merchant }}</span><span class="t12 c2 ellipsis">{{ t('订单号 {n}', ORDER.no) }}</span></span></div>
          <div class="lk row"><span class="t12 c2 grow">{{ t('应付金额') }}</span><span class="n17">{{ fmt(ORDER.amount, 2) }} ARB</span><VIcon name="lock" :size="16" color="#6B727C" /></div>
          <span class="t12 c3">{{ t('金额由订单定，不能修改') }}</span>
        </div>
      </div>
      <!-- 12-16：H5 不能开相机，点扫一扫直接到本页；APP 这两个入口在扫一扫页底部 -->
      <div v-if="h5" class="card col">
        <button v-for="(a, i) in ACTS" :key="a.k" class="en row" :class="{ bt: i }" @click="a.go()">
          <span class="en-ic"><VIcon :name="a.icon" :size="20" color="#A87A00" /></span>
          <span class="col grow" style="gap:2px;text-align:left;min-width:0"><span class="t14m">{{ t(a.k) }}</span><span class="t12 c2 ellipsis">{{ t(a.desc) }}</span></span>
          <VIcon name="chevron-right" :size="16" />
        </button>
      </div>
    </div>
    <div class="bottom col">
      <span class="t12 c3" style="text-align:center">{{ order ? t('核对商户和订单后进入付款') : t('识别到付款单后进入付款') }}</span>
      <VButton :variant="found ? 'primary' : 'disabled'" block :glow="found" @click="next">{{ t('下一步') }}</VButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import StatusBar from '@/components/v11/StatusBar.vue'
import NavBar from '@/components/v11/NavBar.vue'
import VIcon from '@/components/v11/VIcon.vue'
import VButton from '@/components/v11/VButton.vue'
import { fmt } from '@/proto/fmt'
import { ORDER, PEER } from '@/mock/pay'
import { t } from '@/proto/i18n'
import { toast } from '@/proto/store'

const s = (useRoute().query.s as string) || 'order'
const router = useRouter()
const h5 = s === 'h5' || s === 'h5Bad'
const ACTS = [
  // 识别结果同扫一扫：商户付款单 → ⑱-11 订单付款
  { k: '上传二维码', desc: '从相册选商户付款码图片，自动识别', icon: 'image', go: () => { toast(t('已识别商户付款单')); setTimeout(() => router.push('/scan/transfer?m=order'), 600) } },
]
if (s === 'h5Bad') toast(t('没识别到付款码，请换一张清晰的图片'), false)
const id = ref(s === 'empty' || h5 ? '' : s === 'notFound' ? 'AR00000000000000000000' : s === 'member' ? PEER.id : ORDER.addr) // 12-19：不走控制台默认带商户付款单地址，一路能付；会员地址在控制台选 member 复现
const valid = computed(() => /^AR[0-9A-Za-z]{18,}$/.test(id.value))
const found = computed(() => valid.value && !id.value.includes('0000000'))
const order = computed(() => found.value && id.value.startsWith('AR88'))
// 会员地址（不是商户付款单）：同线上，点下一步后端返回错误提示（原型示意文案）
const next = () => { if (!found.value) return; if (order.value) return router.push('/scan/transfer?m=order'); toast(t('没有找到待付款的订单'), false) }
const bad = computed(() => !!id.value && !found.value && id.value.length >= 10)
</script>

<style scoped>
.page { min-height: 100vh; display: flex; flex-direction: column; }
.content { padding: 8px 16px 24px; gap: 16px; flex: 1; }
.box { padding: 16px; gap: 6px; }
.ip { height: 48px; padding: 0 12px 0 14px; gap: 8px; border-radius: 12px; background: var(--bg-subtle); }
.ip.err { box-shadow: inset 0 0 0 1px var(--danger); background: var(--danger-tint); }
.inp { min-width: 0; background: transparent; border: 0; outline: 0; font-family: var(--font-num); font-size: 14px; color: var(--text-primary); }
.inp::placeholder { color: var(--text-tertiary); font-family: var(--font-zh); font-size: 14px; }
.who { margin-top: 6px; padding: 14px 16px; gap: 12px; border-radius: 12px; background: var(--bg-subtle); }
.av { width: 44px; height: 44px; border-radius: 22px; background: var(--brand); color: var(--brand-text-strong); font-size: 16px; font-weight: 700; display: flex; align-items: center; justify-content: center; flex: none; }
.en { padding: 14px 16px; gap: 12px; width: 100%; }
.lk { gap: 8px; padding-top: 12px; border-top: 1px solid var(--border); }
.en.bt { border-top: 1px solid var(--border); }
.en-ic { width: 40px; height: 40px; border-radius: 999px; background: var(--brand-tint-strong); display: flex; align-items: center; justify-content: center; flex: none; }
.bottom { position: sticky; bottom: 0; background: #fff; border-top: 1px solid var(--border); padding: 12px 16px 28px; gap: 8px; z-index: 10; }
</style>
