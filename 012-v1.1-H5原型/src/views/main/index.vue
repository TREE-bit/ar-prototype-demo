<!-- 004 我的（Figma 004 ⑥ 行）。/main?s=
     12-12 T24：团队中心不看 VIP / 实名，快捷 / NPC 会员不显示 → quick ⑥h
     v3 ⑥ 已实名 LV3 非 VIP 2/3（默认）/ new ⑥b 新用户 0/3 / pin ⑥c 1/3 下一步实名（收起）/ pinOpen ⑥c-2 1/3 展开 / vip ⑥d 全部完成（3/3 不显示账户安全卡，入口在「更多」） / lang ⑥e 切换语言 / logout 025 ⑲-5 退出登录确认 -->
<template>
  <div class="page">
    <StatusBar />
    <NavBar :bell="unread" @scan="go(scanTo())" @bell="go('/main/message')" @refresh="toast(t('已刷新'))" />
    <div class="content col">
      <!-- 身份卡 -->
      <div class="pc col" @click="go('/main/securityCenter')">
        <div class="row" style="gap:12px">
          <img class="av" :src="AVATARS[profile.avatar]" alt="" />
          <div class="col grow" style="gap:4px;min-width:0">
            <span class="t16b cw ellipsis">{{ profile.nick || '+91 98****3210' }}</span>
            <span class="row n12 ch2" style="gap:4px">UID 001320131<button class="row" @click.stop="toast(t('已复制'))"><VIcon name="copy" :size="12" color="#A9B0BA" /></button></span>
            <span class="row" style="gap:6px;margin-top:2px">
              <img class="lvb" :src="BADGE[st.lv]" alt="" />
              <span class="tg tg-lv t11m">LV{{ st.lv }}</span>
              <span class="tg t11m" :class="st.verified ? 'tg-ok' : 'tg-no'">{{ st.verified ? t('已实名') : t('未实名') }}</span>
            </span>
          </div>
          <VIcon name="chevron-right" :size="16" color="#A9B0BA" />
        </div>
        <div class="wa row" @click.stop="toast(t('已复制钱包地址'))">
          <VIcon name="g-wallet" :size="16" color="#A9B0BA" /><span class="t12 ch2 grow">{{ t('钱包地址') }}</span>
          <span class="n12 cw">AR35th…d29NXfjJ</span><VIcon name="copy" :size="14" color="#FFC40B" />
        </div>
      </div>

      <!-- 团队中心：不看 VIP / 实名，都显示「进入」；快捷 / NPC 会员不显示这张卡（12-12 T24） -->
      <div v-if="st.team" class="team row tm-on" @click="go('/main/team')">
        <span class="tm-ic"><VIcon name="g-users" :size="22" /><i v-if="st.msg" class="rd" /></span>
        <span class="col grow" style="gap:2px;min-width:0">
          <span class="t16b">{{ t('团队中心') }}</span>
          <span class="t12 c2 ellipsis">{{ t('团队 {n} 人 · 本月奖励 {n} ARB', st.members, fmt(st.members ? 1280 : 0)) }}</span>
        </span>
        <VButton size="S">{{ t('进入') }}</VButton>
      </div>

      <!-- 账户安全（12-16）：0/3 一直展开；1/3、2/3 默认收起成一行，点整行展开、点标题行收起；3/3 不显示，入口放到「更多」第一行 -->
      <div v-if="secFold && !secOpen" class="card secd row" @click="secOpen = true">
        <span class="sd-ic"><VIcon name="shield" :size="20" /></span>
        <span class="col grow" style="gap:2px;min-width:0"><span class="t14m">{{ t('账户安全') }}</span><span class="t12 c2 ellipsis">{{ t(nx.next) }}</span></span>
        <span class="n17 cok">{{ st.done }}/3</span><VIcon name="chevron-down" :size="16" />
      </div>
      <div v-else-if="st.done < 3" class="card sec col">
        <div class="row" :style="{ gap: '8px', cursor: secFold ? 'pointer' : undefined }" @click="secFold && (secOpen = false)"><VIcon name="shield" :size="20" /><span class="t16b grow">{{ t('账户安全') }}</span><span class="n17 cok">{{ st.done }}/3</span><VIcon v-if="secFold" name="chevron-up" :size="16" /></div>
        <div class="row" style="gap:4px"><span v-for="i in 3" :key="i" class="seg" :class="{ on: i <= st.done }" /></div>
        <div class="todo row">
          <VIcon name="alert" :size="18" color="#B46A00" />
          <span class="col grow" style="gap:2px;min-width:0"><span class="t14m">{{ t(nx.title) }}</span><span class="t12 c2 ellipsis">{{ t(nx.desc) }}</span></span>
          <VButton variant="secondary" size="S" @click.stop="go(nx.to)">{{ t(nx.btn) }}</VButton>
        </div>
        <span v-if="st.done < 2" class="t12 c2">{{ t('还差：' + SEC.filter((x, i) => !secHas(i + 1) && x !== nx).map((x) => x.chip).join(' · ')) }}</span>
        <div v-if="st.done" class="row" style="gap:6px;flex-wrap:wrap">
          <span v-for="i in sec.have" :key="i" class="okc row t11m"><VIcon name="check" :size="12" />{{ t(SEC[i - 1].chip) }}</span>
        </div>
      </div>

      <!-- 收款账户入口 -->
      <div class="card po row" @click="st.payout === 'lock' ? toast(t('设置支付密码后才能添加'), false) : go('/main/collection')">
        <span class="po-ic"><VIcon name="g-card" :size="20" /></span>
        <span class="col grow" style="gap:4px;min-width:0" :class="{ lock: st.payout === 'lock' }">
          <span class="t14m">{{ t('收款账户') }}</span>
          <span v-if="st.payout === 'ok'" class="t12 c2 ellipsis">{{ t('APP {n} 个 / OTP {n} 个', 2, 1) }}</span>
          <span v-else class="t12 c2 ellipsis">{{ st.payout === 'lock' ? t('设置支付密码后才能添加') : t('还没有收款账户，卖出前需要添加') }}</span>
        </span>
        <span v-if="st.payout === 'ok'" class="banks row"><BankIcon v-for="b in ['phonepe', 'paytm', 'jio']" :key="b" :name="b" :size="24" /></span>
        <VIcon v-if="st.payout === 'lock'" name="lock" :size="20" color="#9EA4AC" />
        <template v-else><span v-if="st.payout === 'empty'" class="t12m cbt nowrap">{{ t('去添加') }}</span><VIcon name="chevron-right" :size="16" :color="st.payout === 'empty' ? '#A87A00' : '#6B727C'" /></template>
      </div>

      <SectionHeader>{{ t('我的交易') }}</SectionHeader>
      <div class="tiles">
        <button v-for="x in TILES" :key="x.k" class="card tile row" @click="x.to ? go(x.to) : toast(t('敬请期待'), false)">
          <span class="tl-ic"><VIcon :name="x.icon" :size="20" /><i v-if="x.dot" class="tl-dot" /></span>
          <span class="col grow" style="gap:2px;text-align:left;min-width:0"><span class="t14m">{{ t(x.k) }}</span><span v-if="x.sub" class="t12 c2 ellipsis">{{ t(...(x.sub as [string])) }}</span></span>
          <span v-if="x.badge" class="bdg t11m">{{ x.badge }}</span>
        </button>
      </div>

      <SectionHeader>{{ t('帮助与公告') }}</SectionHeader>
      <div class="card help row">
        <button v-for="h in HELP" :key="h.k" class="hp col" @click="go(h.to)">
          <span class="hp-ic"><VIcon :name="h.icon" :size="22" /><span v-if="h.badge" class="dot n12">{{ h.badge }}</span></span>
          <span class="t12">{{ t(h.k) }}</span>
        </button>
      </div>

      <SectionHeader>{{ t('更多') }}</SectionHeader>
      <div class="card col">
        <button v-for="(m, i) in MORE.filter((x) => !x.h5 || proto.end !== 'app')" :key="m.k" class="lr row" :class="{ line: i }" @click="m.act()">
          <VIcon :name="m.icon" :size="20" /><span class="t14 grow" style="text-align:left">{{ t(m.k) }}</span>
          <span v-if="m.badge" class="bdg n12">{{ m.badge }}</span>
          <span v-else-if="m.hint" class="t12 c3">{{ m.hint() }}</span>
          <VIcon name="chevron-right" :size="16" color="#6B727C" />
        </button>
      </div>
      <!-- 12-18：退出登录给 1 内部商户、2 外部商户、3 钱包、4 蚂蚁会员显示；5 快捷、6 NPC 会员不显示（quick ⑥h） -->
      <button v-if="st.team" class="row t14 c2" style="gap:6px;justify-content:center;height:36px" @click="sheet = 'logout'"><VIcon name="g-logout" :size="16" />{{ t('退出登录') }}</button>
    </div>
    <TabBar active="main" :main-dot="st.msg" />

    <!-- 025 ⑲-5 退出登录确认 -->
    <CenterDialog :show="sheet === 'logout'" @close="sheet = ''">
      <span class="lo-ic"><VIcon name="g-logout" :size="26" color="#E5484D" /></span>
      <span class="col" style="gap:4px;align-items:center;text-align:center"><span class="t16b">{{ t('确定退出登录？') }}</span><span class="t12 c2">{{ s === 'logoutM' ? t('再次登录：从商户平台进入；或者用手机号，点「忘记密码」设置登录密码后登录') : t('退出后要用手机号和登录密码重新登录') }}</span></span>
      <VButton variant="danger" block @click="go('/login?s=logout')">{{ t('退出登录') }}</VButton>
      <button class="t12m c2 dlk" @click="sheet = ''">{{ t('取消') }}</button>
    </CenterDialog>

    <!-- ⑥e 切换语言 -->
    <BottomSheet :show="sheet === 'lang'" handle :closable="false" pad="10px 20px 28px" :gap="12" @close="sheet = ''">
      <div class="col" style="gap:2px;flex:none;align-items:center"><span class="t16b">{{ t('切换语言') }}</span><span class="t12 c2">{{ t('选择后立即生效') }}</span></div>
      <button v-for="l in LANGS" :key="l.k" class="lo row" :class="{ on: proto.lang === l.k }" @click="proto.lang = l.k; sheet = ''">
        <span class="t14m grow" style="text-align:left">{{ l.name }}</span><VIcon v-if="proto.lang === l.k" name="check" :size="20" color="#A87A00" />
      </button>
      <button class="t14m c2" style="height:32px;margin-top:4px;flex:none" @click="sheet = ''">{{ t('取消') }}</button>
    </BottomSheet>
    <!-- ⑥g 12-11（J #17）：添加到桌面 = 浏览器原生安装提示（沿用线上 PWA，原型示意） -->
    <CenterDialog sys :show="pwa" @close="pwa = false">
      <div class="col" style="gap:12px;align-self:stretch">
        <span class="t16b">{{ t('安装应用？') }}</span>
        <div class="row" style="gap:12px"><span class="pwa-ic n17">AR</span><span class="col" style="gap:2px"><span class="t14m">AR Wallet</span><span class="t12 c2">arwallet.in</span></span></div>
        <div class="row" style="gap:24px;justify-content:flex-end"><button class="t14m pwa-b" @click="pwa = false">{{ t('取消') }}</button><button class="t14m pwa-b" @click="pwa = false; toast(t('已添加到桌面'))">{{ t('安装') }}</button></div>
        <span class="t11 c3">{{ t('浏览器原生弹框，只做示意；浏览器不支持时提示用浏览器菜单「添加到主屏幕」') }}</span>
      </div>
    </CenterDialog>
  </div>
</template>

<script setup lang="ts">
import { unread } from '@/mock/notice'
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import StatusBar from '@/components/v11/StatusBar.vue'
import NavBar from '@/components/v11/NavBar.vue'
import TabBar from '@/components/v11/TabBar.vue'
import VIcon from '@/components/v11/VIcon.vue'
import VButton from '@/components/v11/VButton.vue'
import BankIcon from '@/components/v11/BankIcon.vue'
import SectionHeader from '@/components/v11/SectionHeader.vue'
import BottomSheet from '@/components/v11/BottomSheet.vue'
import CenterDialog from '@/components/v11/CenterDialog.vue'
import { BADGE } from '@/mock/task'
import { t } from '@/proto/i18n'
import { fmt } from '@/proto/fmt'
import { AVATARS, profile, sec, SEC, secHas, secNext, secSet } from '@/proto/security'
import { proto, scanTo, toast } from '@/proto/store'

const route = useRoute(); const router = useRouter()
const s = (route.query.s as string) || 'v3'
const pwa = ref(s === 'pwa')
if (s === 'nick') profile.nick = 'ACE Trader' // ⑥i 设过昵称：主卡手机号换成昵称（12-17）
const go = (p: string) => router.push(p)

// team = 是否显示团队中心卡（快捷 / NPC 会员不显示）；members = 团队人数；msg = 团队有新消息（新成员 / 新返佣），卡和「我的」标签显示红点（12-15）
const STATES: Record<string, { lv: number; verified: boolean; team: boolean; members: number; msg?: boolean; done: number; payout: 'lock' | 'empty' | 'ok' }> = {
  new: { lv: 0, verified: false, team: true, members: 0, done: 0, payout: 'lock' },
  pin: { lv: 0, verified: false, team: true, members: 0, done: 1, payout: 'empty' },
  v3: { lv: 3, verified: true, team: true, members: 12, msg: true, done: 2, payout: 'ok' },
  vip: { lv: 3, verified: true, team: true, members: 12, msg: true, done: 3, payout: 'ok' },
  quick: { lv: 3, verified: true, team: false, members: 0, done: 3, payout: 'ok' },
}
// 流程里完成了哪项就按哪项显示（proto/security.ts）；状态面板重新选状态时从那个状态开始
const base = STATES[s === 'pinOpen' ? 'pin' : s] || STATES.v3
if (route.query.s ? sec.from !== s : !sec.on) secSet(base.done, s)
const start = STATES[sec.from === 'pinOpen' ? 'pin' : sec.from] || base
const st = { ...start, done: sec.have.length, verified: start.verified || secHas(2), payout: start.payout === 'lock' && secHas(1) ? 'empty' as const : start.payout }
// 账户安全可收起（1/3、2/3）；每次进入都是收起，不记住上次状态
const nx = SEC[(secNext() || 1) - 1] // 下一步 = 第一个没完成的
const secFold = st.done > 0 && st.done < 3
const secOpen = ref(s === 'pinOpen' && st.done === 1)
const fresh = st.lv === 0
const TILES = [
  { k: '账变记录', icon: 'g-history', sub: ['余额变动明细'], to: '/main/transaction' },
  { k: '我的申诉', icon: 'g-appeal', sub: fresh ? ['查看进度'] : ['{n} 笔进行中', 4], badge: fresh ? 0 : 4, to: '/main/appeal' },
  { k: '奖励卡', icon: 'g-ticket', sub: null, to: '' }, // 12-16（K2-289）：奖励卡页本期不做，不显示张数，点了提示「敬请期待」,
  { k: '活动', icon: 'g-gift', dot: true, sub: null, to: '/main/announcement?s=activity' },
]
const HELP = [
  { k: '平台公告', icon: 'g-megaphone', badge: 2, to: '/main/announcement' },
  { k: '新手教程', icon: 'g-book', to: '/main/guide' },
  { k: '7×24 客服', icon: 'g-headset', to: '/helpCenter' },
  { k: '用户须知', icon: 'g-info', to: '/main/userNotice' },
]
const sheet = ref(s === 'langTest' ? 'lang' : s === 'lang' || s === 'logout' ? s : s === 'logoutM' ? 'logout' : '')
// 12-16（K2-285）：中文只在测试环境显示（?s=langTest 演示），正式环境只有 English / हिन्दी
const ALL_LANGS = [{ k: 'zh' as const, name: '中文' }, { k: 'en' as const, name: 'English' }, { k: 'hi' as const, name: 'हिन्दी' }]
const LANGS = computed(() => ALL_LANGS.filter((l) => l.k !== 'zh' || s === 'langTest'))
const MORE: { k: string; icon: string; h5?: boolean; badge?: number; hint?: () => string; act: () => unknown }[] = [
  // 12-16：账户安全 3/3 后上面的卡隐藏，入口放到这里（快捷 / NPC 会员也有）
  ...(st.done === 3 ? [{ k: '账户安全', icon: 'g-shield', act: () => go('/main/securityCenter') }] : []),
  // 12-15：快捷 / NPC 会员不显示邀请好友
  ...(st.team ? [{ k: '邀请好友', icon: 'g-user-plus', hint: () => t('邀请码 {code}', 'ARBN1JU'), act: () => go('/main/invite') }] : []),
  { k: '消息中心', icon: 'g-bell', badge: unread.value, act: () => go('/main/message') },
  // 12-23：只有 H5 有这两个入口，Android 不做
  { k: '添加到桌面', icon: 'g-phone', h5: true, hint: () => t('下次一键打开'), act: () => (pwa.value = true) },
  { k: '下载官方 APP', icon: 'g-download', h5: true, act: () => go('/main/download') },
  { k: '切换语言', icon: 'g-globe', hint: () => ALL_LANGS.find((l) => l.k === proto.lang)!.name, act: () => (sheet.value = 'lang') },
]
</script>

<style scoped lang="scss">
.page { min-height: 100vh; display: flex; flex-direction: column; }
.content { padding: 8px 16px 110px; gap: 16px; flex: 1; }
.pc { background: var(--bg-hero); border-radius: 20px; padding: 20px; gap: 18px; cursor: pointer; }
.av { width: 56px; height: 56px; border-radius: 28px; object-fit: cover; flex: none; }
.tg { height: 20px; padding: 3px 8px; border-radius: 6px; }
.tg-lv { background: var(--brand-tint-strong); color: var(--brand-text); }
.tg-ok { background: var(--success-tint); color: var(--success); }
.tg-no { background: var(--bg-subtle); color: var(--text-secondary); }
.lvb { width: 28px; height: 25px; margin: -3px -3px -3px -4px; object-fit: contain; flex: none; }
.wa { height: 36px; padding: 10px 12px; gap: 8px; border-radius: 12px; background: var(--bg-hero-raised); }
.team { padding: 17px 16px; gap: 12px; border-radius: 16px; cursor: pointer; }
.tm-on { background: var(--brand-tint); box-shadow: inset 0 0 0 1px var(--brand-tint-strong); }
.tm-ic { position: relative; width: 44px; height: 44px; border-radius: 22px; background: #fff; display: flex; align-items: center; justify-content: center; flex: none; }
.rd { position: absolute; right: 1px; top: 1px; width: 10px; height: 10px; border-radius: 5px; background: var(--danger); box-shadow: 0 0 0 2px #fff; }
.sec { padding: 16px; gap: 12px; cursor: pointer; overflow: visible; }
.cok { color: var(--success); }
.seg { flex: 1; height: 6px; border-radius: 3px; background: var(--bg-subtle); }
.seg.on { background: var(--success); }
.todo { padding: 12px; gap: 10px; border-radius: 12px; background: var(--pending-tint); }
.okc { height: 20px; padding: 3px 8px; gap: 4px; border-radius: 999px; background: var(--success-tint); color: var(--success); }
.secd { padding: 16px; gap: 12px; cursor: pointer; }
.secd .sd-ic { width: 40px; height: 40px; border-radius: 20px; }
.sd-ic, .po-ic, .tl-ic { width: 44px; height: 44px; border-radius: 22px; background: var(--bg-subtle); display: flex; align-items: center; justify-content: center; flex: none; }
.tl-ic { width: 36px; height: 36px; position: relative; }
.tl-dot { position: absolute; right: 2px; top: 2px; width: 8px; height: 8px; border-radius: 4px; background: var(--danger); box-shadow: 0 0 0 1.5px #fff; }
.po-ic { width: 40px; height: 40px; border-radius: 20px; }
.lock > span { color: var(--text-tertiary); }
.po { padding: 16px; gap: 10px; cursor: pointer; }
.banks { flex: none; } .banks > * + * { margin-left: -6px; }
.tiles { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.tile { height: 70px; padding: 16px; gap: 10px; }
.bdg { min-width: 18px; height: 18px; padding: 0 5px; border-radius: 9px; background: var(--danger); color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 500; flex: none; }
.help { padding: 16px 8px; }
.hp { flex: 1; gap: 8px; align-items: center; }
.hp-ic { position: relative; width: 44px; height: 44px; border-radius: 22px; background: var(--bg-subtle); display: flex; align-items: center; justify-content: center; }
.dot { position: absolute; right: -4px; top: -4px; min-width: 16px; height: 16px; padding: 0 4px; border-radius: 8px; background: var(--danger); color: #fff; font-size: 10px; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 0 1.5px #fff; }
.lr { height: 48px; padding: 0 16px; gap: 12px; width: 100%; }
.line { border-top: 1px solid var(--border); }
.lo-ic { width: 56px; height: 56px; border-radius: 28px; background: var(--danger-tint); display: flex; align-items: center; justify-content: center; }
.lo { height: 52px; padding: 0 16px; border-radius: 12px; box-shadow: inset 0 0 0 1px var(--border); flex: none; }
.lo.on { background: var(--brand-tint); box-shadow: inset 0 0 0 1.5px var(--brand); }
.pwa-ic { width: 40px; height: 40px; border-radius: 12px; background: var(--bg-hero); color: var(--brand); display: flex; align-items: center; justify-content: center; }
.pwa-b { color: #1A73E8; height: 20px; }
</style>
