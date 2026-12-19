<!-- 智能抢单弹层（001 ①d 首页：含收款方式 BANK / UPI；002 ②g 买入页：跟随当前栏目，不选收款方式） -->
<template>
  <BottomSheet :show="show" :title="channel ? t(`${channel} 智能抢单`) : t('开始智能抢单')" handle @close="$emit('close')">
    <div v-if="!channel" class="col" style="gap:10px">
      <div class="row"><span class="t14m grow">{{ t('收款方式') }}</span><span class="t12 c3">{{ t('只匹配所选方式的订单') }}</span></div>
      <div class="row" style="gap:10px">
        <button v-for="m in methods" :key="m.k" class="gm row" :class="{ on: method === m.k }" @click="method = m.k; kb = ''">
          <span class="gm-ic"><VIcon :name="m.icon" :size="20" /></span>
          <span class="t16b grow" style="text-align:left">{{ m.k }}</span>
          <VIcon v-if="method === m.k" name="check-circle" :size="20" />
        </button>
      </div>
    </div>
    <div class="col" style="gap:10px">
      <div class="row"><span class="t14m grow">{{ t('抢单金额') }}</span><button v-if="kb" class="row t12m cbt" style="gap:2px" @click="kb = ''">{{ t('展开全部') }}<VIcon name="chevron-down" :size="14" color="#A87A00" /></button></div>
      <div class="grid">
        <button v-for="i in shown" :key="i" class="gr row" :class="{ on: range === i }" @click="pick(i)">
          <span class="n14">₹ {{ fmt(grabRanges[i].min) }} – {{ fmt(grabRanges[i].max) }}</span>
          <span v-if="grabRanges[i].hot" class="hot t11m">{{ t('火爆') }}</span>
        </button>
      </div>
    </div>
    <div class="col" style="gap:8px">
      <div class="row"><span class="t14m grow">{{ t('金额范围') }}</span><span class="t12 c3">{{ t('选中区间后自动填入，可修改') }}</span></div>
      <div class="row" style="gap:8px">
        <label class="gi col grow" :class="{ on: kb === 'min' }" @click="focus('min')"><span class="t12 c2">{{ t('最低 ₹') }}</span><span class="n17">{{ min }}<i v-if="kb === 'min'" class="caret" /></span></label>
        <span class="t14 c3">—</span>
        <label class="gi col grow" :class="{ on: kb === 'max' }" @click="focus('max')"><span class="t12 c2">{{ t('最高 ₹') }}</span><span class="n17">{{ max }}<i v-if="kb === 'max'" class="caret" /></span></label>
      </div>
    </div>
    <div class="t12 c3">{{ channel
      ? t(`按当前栏目（${channel}）抢单，单笔 ₹ {n}–{n}。下一步选付款账户，再开始匹配。`, 100, '50,000')
      : t('单笔 ₹ {n}–{n}。下一步选付款账户，再开始匹配。', 100, '50,000') }}</div>
    <VButton block class="go" @click="confirm">{{ t('确定，开始抢单') }}</VButton>
    <NumKeypad v-if="kb" style="margin:0 -20px -34px" @key="key" @del="del" />
  </BottomSheet>
</template>
<script setup lang="ts">
import { computed, onUnmounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import BottomSheet from './BottomSheet.vue'
import VIcon from './VIcon.vue'
import VButton from './VButton.vue'
import NumKeypad from './NumKeypad.vue'
import { t } from '@/proto/i18n'
import { fmt } from '@/proto/fmt'
import { grabRanges } from '@/mock/home'
import { grabPref } from '@/proto/grab'
import { toast } from '@/proto/store'
const props = defineProps<{ show: boolean; channel?: string; next?: boolean; custom?: boolean; blurred?: boolean }>()
const emit = defineEmits(['close', 'confirm'])
const router = useRouter()
const methods = [{ k: 'BANK', icon: 'landmark' }, { k: 'UPI', icon: 'upi' }]
const method = ref(grabPref.method); const range = ref(grabPref.range)
const min = ref(grabPref.min); const max = ref(grabPref.max)
const pick = (i: number) => { range.value = i; kb.value = ''; min.value = fmt(grabRanges[i].min); max.value = fmt(grabRanges[i].max) }
// 手动改金额（022 ⑯-1）：区间不选中，所选框金色描边 + 光标，下方数字键盘
const kb = ref<'' | 'min' | 'max'>('')
// 12-17：抢单金额默认全部展开；弹出数字键盘时收成 2 个（先放火爆的），键盘收起就恢复全部展开。
// 键盘出来后，点弹层里输入框、键盘、「确定」以外的任何地方都会收起键盘
const shown = computed(() => {
  const ids = grabRanges.map((_, i) => i); if (!kb.value) return ids
  return [...ids.filter((i) => grabRanges[i].hot), ...ids.filter((i) => !grabRanges[i].hot)].slice(0, 2)
})
const blur = (e: MouseEvent) => { if (kb.value && !(e.target as HTMLElement).closest('.gi, .kp, .go')) kb.value = '' }
window.addEventListener('click', blur)
onUnmounted(() => window.removeEventListener('click', blur))
let fresh = false // 点进输入框后按的第一个数字直接替换原来的金额
const focus = (k: 'min' | 'max') => { if (kb.value !== k) fresh = true; kb.value = k; range.value = -1 }
watch(() => props.show, (v) => { if (!v) kb.value = '' })
const edit = (f: (v: string) => string) => { const r = kb.value === 'min' ? min : max; const d = f(r.value.replace(/\D/g, '')).slice(0, 6); r.value = d ? fmt(+d) : '' }
const key = (k: string) => { edit((v) => (fresh ? k : v + k)); fresh = false }
const del = () => { fresh = false; edit((v) => v.slice(0, -1)) }
// next：先回到页面选付款账户（022 ⑯-2，12-11 起每次都选）；否则直接进匹配中
const num = (v: string) => +v.replace(/\D/g, '')
const confirm = () => {
  if (num(min.value) < 100 || num(max.value) > 50000 || num(min.value) > num(max.value)) return toast(t('请输入 ₹ {n}–{n} 的金额，最低不能高于最高', 100, '50,000'), false)
  kb.value = ''; Object.assign(grabPref, { method: method.value, range: range.value, min: min.value, max: max.value }); emit('close'); if (props.next) emit('confirm'); else router.push('/grab')
}
if (props.custom || props.blurred) { range.value = -1; min.value = fmt(2000); max.value = fmt(10000); kb.value = props.custom ? 'min' : '' }
</script>
<style scoped>
.gm { flex: 1; padding: 12px; gap: 10px; border-radius: 12px; background: #fff; box-shadow: inset 0 0 0 1px var(--border); min-width: 0; }
.gm.on { background: var(--brand-tint); box-shadow: inset 0 0 0 1.5px var(--brand); }
.gm-ic { width: 36px; height: 36px; border-radius: 999px; background: var(--bg-subtle); display: flex; align-items: center; justify-content: center; flex: none; }
.gm.on .gm-ic { background: var(--brand); }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.gr { height: 44px; padding: 0 10px 0 12px; border-radius: 12px; background: #fff; box-shadow: inset 0 0 0 1px var(--border); justify-content: space-between; }
.gr.on { background: var(--brand-tint); box-shadow: inset 0 0 0 1.5px var(--brand); font-weight: 700; }
.gr.on .n14 { font-weight: 700; }
.hot { padding: 2px 6px; border-radius: 999px; background: var(--reward-tint); color: var(--reward); }

.gi { padding: 10px 14px; gap: 2px; border-radius: 12px; background: var(--bg-subtle); }
.gi { cursor: text; }
.gi.on { box-shadow: inset 0 0 0 1.5px var(--brand); }
.caret { display: inline-block; width: 1.5px; height: 18px; margin-left: 2px; vertical-align: -3px; background: var(--brand); animation: blink 1s steps(1) infinite; }
@keyframes blink { 50% { opacity: 0; } }
</style>
