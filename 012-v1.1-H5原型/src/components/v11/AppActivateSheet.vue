<!-- 012 ⑤-10 / ⑤-10b H5 添加 APP 账户：安装并登录（12-17 19:02 改成 3 个入口：下载、打开、检测）。H5 查不到装没装，用手机号问服务端登录了没有。
     第一次添加（has = false）主按钮是「下载」；下载过、或从「未登录」的卡进来（has = true）主按钮是「打开」。× = 稍后再去，列表里留一张「未登录」的卡。
     原型演示（12-19 改）：不走控制台时一路顺利 ——「已登录，检测一下」直接添加成功，「打开」后再点也成功；
     控制台选了「没检测到」类状态（init = no）才演示：没点过「打开」就点检测 = 没检测到；第 2 次点「打开」也会先查 -->
<template>
  <BottomSheet :show="show && !over" title="" :mask-close="false" pad="20px 16px 28px" :title-h="20" @close="$emit('close')">
    <span style="align-self:center"><BankIcon :name="bank" :size="56" /></span>
    <div class="col" style="gap:6px;align-items:center"><span class="t16b center">{{ b(t('安装并登录 PhonePe')) }}</span><span class="t14 c2 center" style="text-wrap:balance">{{ b(t('装好 AR 钱包提供的 PhonePe，用 {phone} 登录，登录成功就添加好了。', phone.replace(/ /g, '\u00A0'))) }}</span></div>
    <div v-if="no" class="bad row t12m"><VIcon name="alert" :size="14" /><span>{{ b(t('还没检测到 PhonePe 登录，请登录后再点')) }}</span></div>
    <VButton block @click="has ? open() : (over = 'dl')">{{ b(has ? t('打开 PhonePe') : t('去下载 PhonePe')) }}</VButton>
    <VButton block variant="secondary" @click="check">{{ t('已登录，检测一下') }}</VButton>
    <button class="t14m c2" style="height:32px;flex:none" @click="has ? (over = 'dl') : open()">{{ b(has ? t('还没装？去下载') : t('已装好，打开 PhonePe')) }}</button>
  </BottomSheet>
  <WakeFailSheet :show="show && over === 'fail'" :name="name" :web="web" @close="$emit('close')" @download="over = 'dl'" @retry="over = ''; has = true; open()" />
  <AppDownloadSheet :show="show && over === 'dl'" :bank="bank" :name="name" @close="over = ''" @installed="over = ''; has = true" />
</template>
<script setup lang="ts">
import { ref, watch } from 'vue'
import BottomSheet from './BottomSheet.vue'
import BankIcon from './BankIcon.vue'
import VIcon from './VIcon.vue'
import VButton from './VButton.vue'
import WakeFailSheet from './WakeFailSheet.vue'
import AppDownloadSheet from './AppDownloadSheet.vue'
import { t } from '@/proto/i18n'
import { toast } from '@/proto/store'
// init：no 没检测到 / fail 唤醒失败 / web 聊天软件里打不开
const props = defineProps<{ show: boolean; bank: string; name: string; phone: string; init?: string; installed?: boolean }>()
const emit = defineEmits<{ close: []; done: [] }>()
const b = (s: string) => s.replace(/PhonePe/g, props.name)
const has = ref(false); const no = ref(false); const web = ref(false); const opened = ref(0); const over = ref<'' | 'fail' | 'dl'>('')
watch(() => props.show, (v) => {
  if (!v) return
  no.value = props.init === 'no'; web.value = props.init === 'web'; has.value = !!props.installed || no.value; opened.value = 0
  over.value = props.init === 'fail' || web.value ? 'fail' : ''
}, { immediate: true })
const strict = ref(false)
watch(() => props.show, (v) => { if (v) strict.value = props.init === 'no' }, { immediate: true })
const open = () => { has.value = true; if (opened.value > 1 || (!strict.value && opened.value)) return emit('done'); if (opened.value === 1) no.value = true; opened.value++; toast(b(t('已打开 PhonePe'))) }
const check = () => { if (opened.value || !strict.value) return emit('done'); no.value = true }
</script>
<style scoped>
.bad { padding: 8px 12px; gap: 6px; border-radius: 12px; background: var(--danger-tint); color: var(--danger); flex: none; }
</style>
