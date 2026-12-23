<!-- 008 账户安全（Figma 008 ②-1 ~ ②-3b）。/main/securityCenter?s=
     home ②-1 / avatar ②-2 更换头像 / nick ②-3 修改昵称 -->
<template>
  <div class="page">
    <StatusBar />
    <NavBar type="sub" :title="t('账户安全')" @back="$router.back()" @refresh="toast(t('已刷新'))" @close="$router.push('/main')" />
    <div class="content col">
      <div class="pf row">
        <button class="av-w" @click="openAvatar"><span class="av" :style="{ backgroundImage: `url(${AV[profile.avatar]})` }" /><span class="pen"><VIcon name="pencil" :size="12" /></span></button>
        <span class="col grow" style="gap:6px;min-width:0">
          <button class="row t20b cw" style="gap:6px" @click="openNick">{{ profile.nick || t('暂无昵称') }}<VIcon name="pencil" :size="16" color="#A9B0BA" /></button>
          <span class="row n12 ch2" style="gap:4px">UID 123456789<button class="row" @click="toast(t('已复制'))"><VIcon name="copy" :size="12" color="#A9B0BA" /></button></span>
          <span class="t12 ch2">{{ t('点头像或昵称即可修改') }}</span>
        </span>
      </div>

      <div class="card col">
        <button v-for="(r, i) in ROWS" :key="r.k" class="lr row" :class="{ line: i }" @click="r.to && !(r.pin && pinBlocked()) ? $router.push(r.to) : null">
          <VIcon :name="r.icon" :size="20" /><span class="t14">{{ t(r.k) }}</span><span v-if="r.dot" class="rdot" />
          <span class="grow" /><span class="t12 c3">{{ r.v }}</span>
          <VIcon v-if="r.to" name="chevron-right" :size="16" color="#9EA4AC" />
        </button>
        <!-- 12-11（G #14）：系统自动卖出 ARB 开关（后台没返回字段时不显示；没有可用 APP 收款账户时置灰） -->
        <div class="lr row line">
          <VIcon name="spark" :size="20" /><span class="t14">{{ t('系统自动卖出 ARB') }}</span>
          <span class="grow" /><button class="sw" :class="{ on: autoSell }" @click="autoSell = !autoSell; toast(autoSell ? t('已开启系统自动卖出') : t('已关闭系统自动卖出'))"><i /></button>
        </div>
      </div>
      <span class="t12 c3">{{ t('手机号是注册账号，不可更换') }}</span>
      <span class="t12 c3">{{ t('系统自动卖出：开着时，系统会用你的 APP 收款账户自动卖出 ARB；没有可用的 APP 账户时开关置灰') }}</span>
    </div>

    <!-- ②-2 更换头像：16 个预设，4×4 正圆，金圈选中 -->
    <BottomSheet :show="sheet === 'avatar'" handle :closable="false" pad="10px 20px 24px" :gap="16" @close="sheet = ''">
      <div class="col" style="gap:2px;align-items:center;flex:none"><span class="t16b">{{ t('更换头像') }}</span><span class="t12 c2">{{ t('选择一个系统头像') }}</span></div>
      <div class="avs">
        <button v-for="(c, i) in AV" :key="i" class="ao" :class="{ on: pick === i }" @click="pick = i"><span class="av" :style="{ backgroundImage: `url(${c})` }" /><span v-if="pick === i" class="ck"><VIcon name="check" :size="12" color="#1F262F" /></span></button>
      </div>
      <VButton block glow @click="profile.avatar = pick; sheet = ''; toast(t('已更换头像'))">{{ t('确定') }}</VButton>
      <button class="t14m c2" style="height:32px;flex:none" @click="sheet = ''">{{ t('取消') }}</button>
    </BottomSheet>

    <!-- ②-3 修改昵称：最多 12 个字（12-11 二次确认 #17：去掉「不能重名」，跟线上） -->
    <BottomSheet :show="sheet === 'nick'" handle :closable="false" pad="10px 20px 24px" :gap="16" @close="sheet = ''">
      <span class="t16b" style="text-align:center;flex:none">{{ t('修改昵称') }}</span>
      <div class="fg" style="flex:none"><span class="t12m c2">{{ t('昵称') }}</span>
      <label class="ni row" :class="{ err: taken }"><input v-model="draft" class="t14 grow" maxlength="12" @input="taken = false" /><span class="n12 c3">{{ draft.length }}/12</span></label>
      <span class="t12 c3">{{ t('最多 {n} 个字', 12) }}</span></div>
      <VButton :variant="draft.trim() && !taken ? 'primary' : 'disabled'" block @click="saveNick">{{ t('保存') }}</VButton>
      <button class="t14m c2" style="height:32px;flex:none" @click="sheet = ''">{{ t('取消') }}</button>
    </BottomSheet>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import StatusBar from '@/components/v11/StatusBar.vue'
import NavBar from '@/components/v11/NavBar.vue'
import VIcon from '@/components/v11/VIcon.vue'
import VButton from '@/components/v11/VButton.vue'
import BottomSheet from '@/components/v11/BottomSheet.vue'
import { t } from '@/proto/i18n'
import { toast } from '@/proto/store'
import { pinBlocked } from '@/proto/pinLock'
import { AVATARS, profile, sec, secHas } from '@/proto/security'

const s = (useRoute().query.s as string) || 'home'
const autoSell = ref(true)
// 头像：16 个系统头像（Figma ②-2 正式素材）
const AV = AVATARS
// 跟着账户安全进度走（proto/security.ts）；没走过流程时按画面：只差邮箱
const has = (i: number) => (sec.on ? secHas(i) : i <= 2)
const ROWS = computed(() => [
  { k: '实名认证', icon: 'idcard', v: has(2) ? t('已认证') : t('未认证'), to: has(2) ? '/main/verified?s=done' : '/main/verified' },
  { k: '手机号', icon: 'smartphone', v: '+91 98****3210' },
  { k: '重置密码', icon: 'lock', v: t('去重置'), to: '/main/resetPwd' },
  { k: '支付密码', icon: 'shield', v: has(1) ? t('已设置') : t('未设置'), to: has(1) ? '/main/paymentPwd?s=change&from=sec' : '/main/paymentPwd', pin: has(1) },
  { k: '绑定邮箱', icon: 'mail', v: has(3) ? t('已绑定') : t('未绑定'), to: has(3) ? '/main/bindemail?s=bound' : '/main/bindemail', dot: !has(3) },
  { k: '关联平台', icon: 'link', v: t('{n} 个平台', 3), to: '/main/linkedPlatform' },
])
const pick = ref(1)
if (useRoute().query.s && !profile.nick) profile.nick = 'ACE' // 画面里演示的是设过昵称的；从「我的」点进来没设过，显示「暂无昵称」
const draft = ref(''); const taken = ref(false)
const sheet = ref('')
const openAvatar = () => { pick.value = profile.avatar; sheet.value = 'avatar' }
const openNick = () => { draft.value = profile.nick; taken.value = false; sheet.value = 'nick' }
const saveNick = () => { if (!draft.value.trim()) return; profile.nick = draft.value.trim(); sheet.value = ''; toast(t('已保存')) }
if (s === 'avatar') openAvatar()
if (s === 'nick') { openNick(); draft.value = 'ACE Trader' }
</script>

<style scoped>
.page { min-height: 100vh; display: flex; flex-direction: column; }
.content { padding: 8px 16px 32px; gap: 16px; }
.pf { padding: 20px; gap: 20px; border-radius: 20px; background: var(--bg-hero); }
.av-w { position: relative; flex: none; }
.av { display: block; width: 64px; height: 64px; border-radius: 32px; background: center / cover no-repeat; }
.pen { position: absolute; right: -2px; bottom: -2px; width: 22px; height: 22px; border-radius: 11px; background: var(--brand); display: flex; align-items: center; justify-content: center; box-shadow: 0 0 0 2px var(--bg-hero); }
.lr { height: 49px; padding: 0 16px; gap: 12px; width: 100%; }
.sw { width: 40px; height: 24px; border-radius: 12px; background: var(--border); position: relative; flex: none; transition: background .2s; }
.sw i { position: absolute; left: 2px; top: 2px; width: 20px; height: 20px; border-radius: 10px; background: #fff; box-shadow: 0 1px 3px rgba(31, 38, 47, .2); transition: left .2s; }
.sw.on { background: var(--brand); } .sw.on i { left: 18px; }
.line { border-top: 1px solid var(--border); }
.rdot { width: 6px; height: 6px; border-radius: 3px; background: var(--danger); }
.avs { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; justify-items: center; flex: none; }
.ao { position: relative; border-radius: 50%; padding: 2px; }
.ao .av { width: 60px; height: 60px; }
.ao.on { box-shadow: 0 0 0 3px var(--brand); }
.ck { position: absolute; right: -4px; bottom: -2px; width: 20px; height: 20px; border-radius: 10px; background: var(--brand); display: flex; align-items: center; justify-content: center; box-shadow: 0 0 0 2px #fff; }
.ni { height: 48px; padding: 0 14px; gap: 8px; border-radius: 12px; background: var(--bg-subtle); flex: none; }
.ni:focus-within { background: var(--bg-subtle); box-shadow: inset 0 0 0 1.5px var(--brand); }
.ni.err { background: var(--danger-tint); box-shadow: inset 0 0 0 1px var(--danger); }
</style>
