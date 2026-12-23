<!-- 005 ④g-1b OTP 确认到账（12-16 新做，K1-253 / K1-254）：UPI 栏目下单时没选过付款账户 → 让用户自己选银行 + 填手机号 + 验证码，
     MoneyView / Slice 多填 4 位。不先进「选付款平台」。000000 / 888888 / 999999 演示错误 / 过期 / 没连上；没连上不挡订单，由外面 Toast（12-23） -->
<template>
  <BottomSheet :show="show" handle :closable="false" :mask-close="false" pad="10px 16px 28px" :gap="16" @close="$emit('close')">
    <div class="row" style="align-items:flex-start;flex:none">
      <span class="col grow" style="gap:2px"><span class="t16b">{{ t('OTP 确认到账') }}</span><span class="t12 c2">{{ t('连接付款时用的账户，系统用你的付款流水自动确认到账') }}</span></span>
      <button @click="$emit('close')"><VIcon name="close" :size="20" color="#9EA4AC" /></button>
    </div>
    <div class="col" style="gap:8px;flex:none">
      <span class="t14m">{{ t('付款用的银行') }}</span>
      <div class="bks">
        <button v-for="b in WALLETS" :key="b.id" class="bk col" :class="{ on: bank === b.id }" @click="pick(b.id)"><BankIcon :name="b.id" :size="28" /><span class="t11m ellipsis">{{ b.name }}</span></button>
      </div>
    </div>
    <div class="col" style="gap:8px;flex:none">
      <span class="t14m">{{ t('付款手机号') }}</span>
      <div class="row" style="gap:10px">
        <input v-model="phone" class="ipt t14 grow" inputmode="numeric" maxlength="11" :placeholder="t('付款手机号（{n} 位）', 10)" @input="phone = fp(phone)" />
        <VButton :variant="bank && phoneOk && left === 0 ? 'soft' : 'disabled'" size="M" @click="send">{{ left ? t('重新发送（{n}s）', left) : sent ? t('重新发送') : t('发送验证码') }}</VButton>
      </div>
      <input v-if="sent" v-model="code" class="ipt t14" :class="{ bad: err && err.red }" inputmode="numeric" maxlength="6" :placeholder="t('短信验证码')" @input="code = code.replace(/\D/g, ''); err = null" />
      <input v-if="sent && needPass" v-model="pass" class="ipt t14" inputmode="numeric" maxlength="4" :placeholder="bank === 'slice' ? t('请输入 Slice PIN 码（{n} 位数字）', 4) : t('请输入 MoneyView Passcode（{n} 位数字）', 4)" @input="pass = pass.replace(/\D/g, '')" />
      <span v-if="err" class="t12 cdanger">{{ t(err.text) }}</span>
    </div>
    <VButton :variant="ok ? 'primary' : 'disabled'" block @click="submit">{{ t('连接并确认到账') }}</VButton>
  </BottomSheet>
</template>
<script setup lang="ts">
import { computed, onUnmounted, ref, watch } from 'vue'
import BottomSheet from './BottomSheet.vue'
import BankIcon from './BankIcon.vue'
import VButton from './VButton.vue'
import VIcon from './VIcon.vue'
import { WALLETS } from '@/mock/cashier'
import { t } from '@/proto/i18n'
import { otpFail, type OtpFail } from '@/proto/otpErr'
import { toast } from '@/proto/store'
const props = withDefaults(defineProps<{ show: boolean; filled?: boolean }>(), { filled: false })
const emit = defineEmits(['close', 'done', 'nolink'])
const bank = ref(''); const phone = ref(''); const code = ref(''); const pass = ref(''); const sent = ref(false); const left = ref(0); const err = ref<OtpFail | null>(null)
const fp = (v: string) => { const d = v.replace(/\D/g, '').slice(0, 10); return d.length > 5 ? `${d.slice(0, 5)} ${d.slice(5)}` : d }
const phoneOk = computed(() => phone.value.replace(/\D/g, '').length === 10)
const needPass = computed(() => ['moneyview', 'slice'].includes(bank.value))
const pick = (id: string) => { bank.value = id; code.value = ''; pass.value = ''; sent.value = false; left.value = 0 }
const send = () => { if (!bank.value || !phoneOk.value || left.value) return; sent.value = true; left.value = 60; code.value = ''; toast(t('验证码已发送')) }
const ok = computed(() => sent.value && code.value.length === 6 && (!needPass.value || pass.value.length === 4))
const submit = () => { if (!ok.value) return; if (code.value === '999999') return emit('nolink'); err.value = otpFail(code.value); if (err.value) { if (err.value.resend) left.value = 0; return } emit('done') }
const timer = window.setInterval(() => { if (left.value > 0) left.value-- }, 1000)
onUnmounted(() => clearInterval(timer))
watch(() => props.show, (v) => {
  if (!v) return
  bank.value = ''; phone.value = ''; code.value = ''; pass.value = ''; sent.value = false; left.value = 0; err.value = null
  if (props.filled) { bank.value = 'moneyview'; phone.value = '98765 43210'; sent.value = true; left.value = 48; code.value = '482916' }
}, { immediate: true })
</script>
<style scoped>
.bks { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
.bk { height: 68px; padding: 8px 2px; gap: 6px; align-items: center; border-radius: 12px; box-shadow: inset 0 0 0 1px var(--border); min-width: 0; }
.bk span { max-width: 100%; }
.bk.on { background: var(--brand-tint); box-shadow: inset 0 0 0 1.5px var(--brand); }
.ipt { height: 48px; padding: 0 14px; border-radius: 12px; background: var(--bg-subtle); min-width: 0; width: 100%; }
.ipt.bad { box-shadow: inset 0 0 0 1px var(--danger); }
</style>
