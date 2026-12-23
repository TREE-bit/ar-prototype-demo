<!-- 016 关联平台管理（Figma 016 ⑩-1 ~ ⑩-7，008 账户安全「关联平台」进入）。/main/linkedPlatform?s=
     list ⑩-1 已关联 3 个 / pin ⑩-2 取消关联 · 短信验证码（12-11 I #33）/ done ⑩-4 取消成功（12-11 G #18：⑩-3 有进行中订单不能取消 已去掉）
     log ⑩-5 关联记录（只有「已取消」）/ empty ⑩-6 还没有关联平台 / push ⑩-7 关联被解除 · 站内信横幅
     来源平台不能取消；钱包里没有「添加关联」入口，只能在合作平台发起。原型：验证码 000000 演示错误 -->
<template>
  <div class="page">
    <StatusBar />
    <NavBar type="sub" :title="t('关联平台管理')" @back="$router.back()" @refresh="toast(t('已刷新'))" @close="$router.push('/main')" />
    <div class="content col">
      <div class="hero col">
        <span class="row t12m ch2" style="gap:6px"><VIcon name="link" :size="16" color="#FFC40B" />{{ t('已关联的平台') }}</span>
        <span class="row" style="gap:6px;align-items:baseline"><span class="n30" :class="list.length ? 'cgold' : 'cw'">{{ list.length }}</span><span class="t14 ch2">{{ t('个') }}</span></span>
        <span class="t12 ch2">{{ t('在合作平台用 AR Wallet 支付时自动关联') }}</span>
      </div>

      <div class="seg row">
        <button class="seg-i t14m" :class="{ on: tab === 'on' }" @click="tab = 'on'">{{ t('已关联') }}</button>
        <button class="seg-i t14m" :class="{ on: tab === 'log' }" @click="tab = 'log'">{{ t('关联记录') }}</button>
      </div>

      <template v-if="tab === 'on'">
        <template v-if="list.length">
          <span class="t12 c3">{{ t('共 {n} 个', list.length) }}</span>
          <div class="card col">
            <template v-for="(p, i) in list" :key="p.name">
              <div v-if="i" class="hr" />
              <PRow :p="p"><VTag v-if="p.src" tone="gold">{{ t('来源平台') }}</VTag></PRow>
            </template>
          </div>
        </template>
        <div v-else class="card col none">
          <span class="n-ic"><VIcon name="link" :size="28" color="#9EA4AC" /></span>
          <span class="t16b">{{ t('还没有关联平台') }}</span>
          <span class="t12 c3">{{ t('在合作平台选择 AR Wallet 支付时，会自动关联到这里') }}</span>
        </div>
      </template>

      <template v-else>
        <template v-if="log.length">
          <span class="t12 c3">{{ t('共 {n} 条 · 取消后可在合作平台重新关联', log.length) }}</span>
          <div class="card col">
            <template v-for="(p, i) in log" :key="p.name">
              <div v-if="i" class="hr" />
              <div class="pr row">
                <span class="pa">{{ p.name[0] }}</span>
                <span class="col grow" style="gap:4px;min-width:0">
                  <span class="t16m c2">{{ p.name }}</span>
                  <span class="t12 c2">{{ t('会员账号 {n}******{n}', ...p.acc.split('******')) }}</span>
                  <span class="t12 c3">{{ t(p.by === '用户取消' ? '关联 {n}-{n} · 取消 {n}-{n} · 用户取消' : '关联 {n}-{n} · 取消 {n}-{n} · 后台取消', ...p.at.split('-'), ...p.off.split('-')) }}</span>
                </span>
                <VTag tone="neutral">{{ t('已取消') }}</VTag>
              </div>
            </template>
          </div>
        </template>
        <div v-else class="card col none">
          <span class="n-ic"><VIcon name="link" :size="28" color="#9EA4AC" /></span>
          <span class="t16b">{{ t('还没有关联平台') }}</span>
          <span class="t12 c3">{{ t('在合作平台选择 AR Wallet 支付时，会自动关联到这里') }}</span>
        </div>
      </template>
    </div>

    <!-- ⑩-2 取消关联：12-11 改为注册手机号短信验证码（跟线上，I #33），满 6 位自动提交 -->
    <BottomSheet :show="sheet === 'pin'" :closable="false" :mask-close="false" pad="20px 0 0" :gap="0" @close="sheet = ''">
      <div v-if="cur" class="col" style="gap:14px;padding:0 16px 16px">
        <div class="row" style="justify-content:flex-end"><button @click="sheet = ''"><VIcon name="close" :size="20" color="#9EA4AC" /></button></div>
        <div class="col" style="gap:4px;align-items:center;margin-top:-20px;text-align:center"><span class="t16b">{{ t('取消关联 {platform}', cur.name) }}</span><span class="t12 c2">{{ t('验证码已发送到注册手机 {n}****{n}。取消后不能用钱包余额给该平台充值，以后可以重新关联', 98, 3210) }}</span></div>
        <div class="pr row sub">
          <span class="pa">{{ cur.name[0] }}</span>
          <span class="col grow" style="gap:4px;min-width:0"><span class="t16m">{{ cur.name }}</span><span class="t12 c2">{{ t('会员账号 {n}******{n}', ...cur.acc.split('******')) }}</span><span class="t12 c3">{{ t('关联时间 {n}-{n}-{n} {n}', ...cur.at.split(/[- ]/)) }}</span></span>
        </div>
        <OtpInput :value="pin" :error="pinErr" />
        <div v-if="pinErr" class="t12 cdanger" style="text-align:center">{{ t('验证码错误或已过期，请重新输入') }}</div>
        <span class="t12m cbt" style="text-align:center">{{ t('没收到短信？') }} {{ t('重新发送（{n}s）', 48) }}</span>
      </div>
      <NumKeypad @key="pinKey" @del="pin = pin.slice(0, -1); pinErr = false" />
    </BottomSheet>


    <!-- ⑩-7 关联被解除 · 站内信横幅 -->
    <Transition name="drop">
      <button v-if="banner" class="push col" @click="$router.push('/main/message')">
        <span class="row t12 c2" style="gap:6px"><span class="ar n12">AR</span><b class="t12m">AR Wallet</b><span class="grow" /><span class="c3">{{ t('现在') }}</span></span>
        <span class="t14m">{{ t('账户 · 平台关联已解除') }}</span>
        <span class="t12 c2 ellipsis">{{ t('你与 {platform} 的关联已由平台后台解除，可在关联记录查看。', 'PayZone') }}</span>
      </button>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { defineComponent, h, reactive, ref } from 'vue'
import { useRoute } from 'vue-router'
import StatusBar from '@/components/v11/StatusBar.vue'
import NavBar from '@/components/v11/NavBar.vue'
import VIcon from '@/components/v11/VIcon.vue'
import VTag from '@/components/v11/VTag.vue'
import VButton from '@/components/v11/VButton.vue'
import BottomSheet from '@/components/v11/BottomSheet.vue'
import OtpInput from '@/components/v11/OtpInput.vue'
import NumKeypad from '@/components/v11/NumKeypad.vue'
import { t } from '@/proto/i18n'
import { toast } from '@/proto/store'

type P = { name: string; acc: string; at: string; src?: boolean; busy?: boolean }
const s = (useRoute().query.s as string) || 'list'
const ALL: P[] = [
  { name: 'ShopMax', acc: '19******0000', at: '2026-06-01 15:15', src: true },
  { name: 'GameHub', acc: '98******2210', at: '2026-09-12 10:42', busy: true },
  { name: 'PayZone', acc: '77******5031', at: '2026-11-03 20:18' },
]
const LOG = [
  { name: 'GameHub', acc: '98******2210', at: '09-12', off: '12-02', by: '用户取消' },
  { name: 'FastBuy', acc: '63******1187', at: '03-20', off: '10-15', by: '后台取消' },
]
const list = reactive<P[]>(s === 'empty' ? [] : ALL.filter((p) => !(s === 'done' && p.name === 'GameHub') && !(s === 'push' && p.name === 'PayZone')))
const log = reactive(s === 'empty' ? [] : s === 'push' ? [{ name: 'PayZone', acc: '77******5031', at: '11-03', off: '12-10', by: '后台取消' }, ...LOG] : LOG)
const tab = ref(s === 'log' ? 'log' : 'on')
const sheet = ref(s === 'pin' ? 'pin' : '')
const cur = ref<P | null>(s === 'pin' ? ALL[1] : null)
const pin = ref(s === 'pin' ? '4829' : ''); const pinErr = ref(false)
const banner = ref(false)
if (s === 'done') setTimeout(() => toast(t('已取消关联 {platform}', 'GameHub')), 300)
if (s === 'push') setTimeout(() => { banner.value = true; setTimeout(() => (banner.value = false), 4000) }, 400)

// 12-11：不再限制进行中订单（G #18）；取消关联用短信验证码（I #33）
function ask(p: P) {
  cur.value = p
  pin.value = ''; pinErr.value = false; sheet.value = 'pin'
}
const pinKey = (k: string) => {
  if (pin.value.length >= 6) return
  pinErr.value = false; pin.value += k
  if (pin.value.length === 6) setTimeout(() => {
    if (pin.value === '000000') { pinErr.value = true; pin.value = ''; return } // 原型：000000 演示验证码错误
    const p = cur.value!
    list.splice(list.indexOf(list.find((x) => x.name === p.name)!), 1)
    log.unshift({ name: p.name, acc: p.acc, at: p.at.slice(5, 10), off: '12-10', by: '用户取消' })
    sheet.value = ''; toast(t('已取消关联 {platform}', p.name))
  }, 250)
}

// v11/PlatformRow：平台首字母 + 名称 + 会员账号 + 关联时间；非来源平台右侧「取消关联」
const PRow = defineComponent({
  props: { p: { type: Object as () => P, required: true } },
  setup: (props, { slots }) => () => h('div', { class: 'pr row' }, [
    h('span', { class: 'pa' }, props.p.name[0]),
    h('span', { class: 'col grow', style: 'gap:4px;min-width:0' }, [
      h('span', { class: 'row', style: 'gap:8px' }, [h('span', { class: 't16m' }, props.p.name), slots.default?.()]),
      h('span', { class: 't12 c2' }, t('会员账号 {n}******{n}', ...props.p.acc.split('******'))),
      h('span', { class: 't12 c3' }, t('关联时间 {n}-{n}-{n} {n}', ...props.p.at.split(/[- ]/))),
    ]),
    props.p.src ? null : h(VButton, { variant: 'secondary', size: 'S', onClick: () => ask(props.p) }, () => t('取消关联')),
  ]),
})
</script>

<style scoped>
.page { min-height: 100vh; display: flex; flex-direction: column; }
.content { padding: 8px 16px 32px; gap: 12px; }
.hero { padding: 20px; gap: 4px; border-radius: 20px; background: var(--bg-hero); }
.seg { height: 48px; padding: 4px; gap: 4px; border-radius: 999px; background: var(--bg-subtle); }
.seg-i { flex: 1; height: 40px; border-radius: 999px; color: var(--text-secondary); }
.seg-i.on { background: var(--brand); color: var(--text-primary); }
.hr { height: 1px; background: var(--border); }
:deep(.pr) { padding: 14px 16px; gap: 12px; }
:deep(.pr.sub) { border-radius: 12px; background: var(--bg-subtle); }
:deep(.pa) { width: 40px; height: 40px; border-radius: 20px; background: var(--bg-hero); color: #fff; font-family: var(--font-num); font-size: 17px; line-height: 22px; font-weight: 700; display: flex; align-items: center; justify-content: center; flex: none; }
:deep(.t16m) { font-size: 14px; line-height: 20px; font-weight: 500; }
.none { padding: 32px 16px; gap: 12px; align-items: center; text-align: center; }
.n-ic { width: 56px; height: 56px; border-radius: 28px; background: var(--bg-subtle); display: flex; align-items: center; justify-content: center; margin-bottom: 4px; }
.lk { width: 60px; height: 60px; border-radius: 30px; background: var(--danger-tint); display: flex; align-items: center; justify-content: center; }
.push { position: fixed; left: 8px; right: 8px; top: 30px; z-index: 60; padding: 14px; gap: 4px; border-radius: 20px; background: rgba(255, 255, 255, .96); box-shadow: var(--shadow-float); text-align: left; max-width: 374px; margin: 0 auto; }
.ar { width: 20px; height: 20px; border-radius: 6px; background: var(--brand); color: var(--text-primary); font-size: 11px; font-weight: 500; display: inline-flex; align-items: center; justify-content: center; }
.drop-enter-active, .drop-leave-active { transition: all .3s; } .drop-enter-from, .drop-leave-to { opacity: 0; transform: translateY(-20px); }
</style>
