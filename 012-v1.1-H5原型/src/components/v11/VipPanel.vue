<!-- 006 ⑤j VIP 栏目 · 已是 VIP（12-17：原 VIP 专区页并进权益页的 VIP 栏目）
     墨黑金主卡 + 3 项数据 → VIP 任务（= 后台蚂蚁专属任务）→ VIP 权益 → 专线客服 / 团队中心 -->
<template>
  <div class="pn col">
    <!-- 主卡固定墨黑金，不跟等级变色（12-17） -->
    <div class="vc col">
      <svg class="deco" width="360" height="360" viewBox="-180 -180 360 360" fill="none"><path v-for="[r, o] in HEX" :key="r" :d="hex(r)" stroke="#F5C23A" :stroke-opacity="o" stroke-linejoin="round" /></svg>
      <img class="em" :src="vipOn" alt="" />
      <span class="col" style="gap:4px"><span class="vt">{{ t('VIP 会员') }}</span><span class="t12 vs">{{ t('{n}-{n}-{n} 开通 · 永久有效', 2026, 11, 20) }}</span></span>
      <div class="row sts">
        <span v-for="x in stats" :key="x.k" class="st col"><span class="sn">{{ fmt(x.n) }}</span><span class="t11 ellipsis">{{ t(x.k) }}</span></span>
      </div>
    </div>

    <div class="row" style="gap:8px"><span class="t16b grow">{{ t('VIP 任务') }}</span></div>
    <div class="card col">
      <template v-if="claimable.length > 1">
        <div class="cb row"><VIcon name="gift" :size="16" /><span class="t12m">{{ t('{n} 个奖励待领取', claimable.length) }}</span><span class="t12 c3 grow ellipsis">{{ t('共 {n} ARB', fmt(claimable.reduce((a, x) => a + x.reward, 0))) }}</span><button class="t12m cbt" @click="claim(...claimable)">{{ t('一键领取') }}</button></div>
        <div class="hr" />
      </template>
      <template v-for="(x, i) in open" :key="x.n">
        <div v-if="i" class="hr" />
        <div class="tr row" :class="{ lock: x.lock }">
          <span class="tr-ic" :class="{ gold: done(x) }"><VIcon :name="x.lock ? 'lock' : 'g-user-plus'" :size="20" /></span>
          <span class="col grow" style="gap:6px;min-width:0">
            <span class="t14m ellipsis">{{ t('邀请 {n} 位新用户', x.n) }}</span>
            <span class="t12 c2">{{ t('每位完成 {n} ARB 交易额', x.need) }}</span>
            <span v-if="x.lock" class="t12 c3">{{ t('LV{n} 解锁', x.lock) }}</span>
            <span v-else-if="done(x)" class="t12 cbt">{{ t('已完成，奖励待领取') }}</span>
            <span v-else class="row" style="gap:10px"><span class="dash"><i v-for="k in 10" :key="k" :class="{ on: k <= Math.max(1, Math.round((VIP_OK / x.n) * 10)) }" /></span><span class="n12 c2">{{ VIP_OK }}/{{ x.n }}</span></span>
          </span>
          <span class="col" style="gap:8px;align-items:flex-end">
            <span class="n14" :class="x.lock ? 'c3' : 'crew'">+{{ fmt(x.reward) }} ARB</span>
            <VButton v-if="!x.lock && done(x)" size="S" class="w66" @click="claim(x)">{{ t('领取') }}</VButton>
            <VButton v-else-if="!x.lock" variant="secondary" size="S" class="w66" @click="share = true">{{ t('去邀请') }}</VButton>
          </span>
        </div>
      </template>
      <div class="hr" />
      <button class="more row t12 c2" @click="showDone = !showDone">
        <VIcon name="check-circle" :size="16" color="#17A05A" /><span class="grow" style="text-align:left">{{ t('已完成 {n} 项', finished.length) }}</span><VIcon :name="showDone ? 'chevron-up' : 'chevron-down'" :size="14" />
      </button>
      <template v-if="showDone"><template v-for="x in finished" :key="x.n">
        <div class="hr" />
        <div class="tr row"><span class="tr-ic"><VIcon name="check-circle" :size="20" color="#17A05A" /></span><span class="col grow" style="gap:6px"><span class="t14m">{{ t('邀请 {n} 位新用户', x.n) }}</span><span class="t12 c3">{{ t('已领取') }}</span></span><span class="n14 c3">+{{ fmt(x.reward) }} ARB</span></div>
      </template></template>
    </div>

    <VipRights />

    <div class="card col">
      <button class="lr row" @click="toast(t('已打开专线客服'))"><VIcon name="g-headset" :size="20" /><span class="t14 grow">{{ t('专线客服') }}</span><span class="t12 c3">LiveChat</span><VIcon name="chevron-right" :size="16" color="#9EA4AC" /></button>
      <div class="hr" />
      <button class="lr row" @click="$router.push('/main/team')"><VIcon name="g-users" :size="20" /><span class="t14 grow">{{ t('团队中心') }}</span><span class="t12 c3">{{ t('{n} 人', 12) }}</span><VIcon name="chevron-right" :size="16" color="#9EA4AC" /></button>
    </div>
    <InviteShare :show="share" init="img" @close="share = false" />
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import VIcon from '@/components/v11/VIcon.vue'
import VButton from '@/components/v11/VButton.vue'
import InviteShare from '@/components/v11/InviteShare.vue'
import VipRights from '@/components/v11/VipRights.vue'
import { VIP_OK, VIP_TASKS, type VipTask } from '@/mock/task'
import vipOn from '@/assets/svg/vip.svg'
import { t } from '@/proto/i18n'
import { fmt } from '@/proto/fmt'
import { toast } from '@/proto/store'

const emit = defineEmits<{ count: [n: number]; got: [n: number] }>()
const showDone = ref(false)
const share = ref(false)
const list = reactive(VIP_TASKS.map((x) => ({ ...x })))
const done = (x: VipTask) => !x.lock && VIP_OK >= x.n
const claimable = computed(() => list.filter((x) => done(x) && !x.claimed))
watch(() => claimable.value.length, (n) => emit('count', n), { immediate: true })
const open = computed(() => list.filter((x) => !x.claimed).sort((a, b) => +done(b) - +done(a)))
const finished = computed(() => list.filter((x) => x.claimed))
const got = ref(0)
const stats = computed(() => [{ k: '本月任务奖励', n: 60 + got.value }, { k: '本月团队返佣', n: 1280 }, { k: '团队成员', n: 12 }])
function claim(...xs: VipTask[]) { const n = xs.reduce((a, x) => a + x.reward, 0); xs.forEach((x) => (x.claimed = true)); got.value += n; emit('got', n); toast(t('已领取 {n} ARB，已存入可用余额', fmt(n))) }
// 主卡右侧的六边形线
const HEX = [[66, .34], [90, .22], [118, .14], [150, .08]]
const hex = (r: number) => 'M' + [0, 1, 2, 3, 4, 5].map((i) => { const a = (Math.PI / 180) * (60 * i - 90); return `${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}` }).join('L') + 'Z'
</script>

<style scoped>
.pn { gap: 16px; }
.lr { height: 48px; padding: 0 16px; gap: 12px; text-align: left; width: 100%; }
.vc { position: relative; overflow: hidden; padding: 24px 20px 18px; gap: 26px; border-radius: 20px; background: radial-gradient(circle 110px at calc(100% - 64px) 58px, rgba(245, 194, 58, .28), transparent), linear-gradient(135deg, #434D5B 0%, #1F262F 50%, #11161C 100%); box-shadow: var(--shadow-card); }
.deco { position: absolute; right: -116px; top: -122px; pointer-events: none; }
.em { position: absolute; right: 20px; top: 14px; width: 88px; height: 88px; }
.vt { font-size: 20px; line-height: 28px; font-weight: 700; align-self: flex-start; background: linear-gradient(90deg, #FFF1C2, #F5C23A); -webkit-background-clip: text; background-clip: text; color: transparent; }
.vs { color: #C4C9D0; padding-right: 110px; }
.sts { position: relative; }
.st { flex: 1 1 0; min-width: 0; gap: 2px; color: #A9AFB8; } .st + .st { padding-left: 16px; border-left: 1px solid rgba(255, 255, 255, .14); }
.sn { font-family: var(--font-num); font-size: 20px; line-height: 28px; font-weight: 700; color: #fff; }
.t11 { font-size: 11px; line-height: 14px; }
.cb { height: 44px; padding: 0 16px; gap: 8px; white-space: nowrap; }
.cb button { height: 44px; padding: 0 16px; margin-right: -16px; flex: none; }
.hr { height: 1px; background: var(--border); }
.tr { padding: 16px; gap: 12px; }
.tr.lock .t14m { color: var(--text-tertiary); }
.tr-ic { width: 40px; height: 40px; border-radius: 20px; background: var(--bg-subtle); display: flex; align-items: center; justify-content: center; flex: none; }
.tr-ic.gold { background: var(--brand-tint-strong); }
.lock .tr-ic { color: var(--text-tertiary); }
.w66 { width: 66px; padding: 0; }
.crew { color: var(--reward); }
.dash { display: inline-flex; gap: 3px; flex: none; }
.dash i { width: 9px; height: 3px; border-radius: 2px; background: var(--border); }
.dash i.on { background: var(--brand); }
.more { height: 44px; padding: 0 16px; gap: 4px; }
</style>
