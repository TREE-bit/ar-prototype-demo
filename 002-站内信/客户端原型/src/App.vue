<template>
  <div class="desk">
    <aside class="panel">
      <h1>站内信场景触发器</h1>
      <p class="panel-lead">左侧是核对用的操作，不在客户端页面里。手机里只有首页、我的和消息中心。</p>

      <h2>当前会员</h2>
      <button
        v-for="item in accountOptions"
        :key="item.id"
        type="button"
        class="member"
        :class="{ on: state.accountId === item.id }"
        @click="switchAccount(item.id)"
      >
        <b>{{ item.name }}</b>
        <span>{{ item.tip }}</span>
      </button>

      <p class="live">当前未读 {{ unreadCount() }} · 角标 {{ badgeText() || '隐藏' }}</p>

      <h2>新消息到来</h2>
      <button type="button" class="push-trigger" @click="pushIncoming">新消息到来</button>
      <p class="hint">点击后，手机顶部会滑下一条新消息通知。点通知会在列表里展开这条消息。</p>
      <p class="hint">操作后台的「立即发送」和列表「重试失败」也会推到当前会员。刷新页面后，这次推过来的消息会清空。</p>

      <h2>异常</h2>
      <label><input v-model="state.flags.listFail" type="checkbox"> 模拟列表加载失败</label>
      <label><input v-model="state.flags.readAllFail" type="checkbox"> 模拟全部已读失败</label>
      <p class="hint">打开后，下一次加载或全部已读会失败。关掉再点重试即可恢复。</p>

      <button type="button" class="reset" @click="resetCurrent">重置当前会员消息</button>

      <h2>刷新记录</h2>
      <ol class="log">
        <li v-for="(item, index) in state.log" :key="index"><time>{{ item.time }}</time>{{ item.text }}</li>
      </ol>
    </aside>

    <div class="phone">
      <div class="statusbar"><span>15:22</span><span class="sig" /></div>
      <header v-if="isTab" class="topbar">
        <div class="logo"><span>AR</span>WALLET</div>
      </header>
      <header v-else class="subbar">
        <button type="button" class="back" aria-label="返回" @click="goBack">
          <svg viewBox="0 0 11 18" width="11" height="18"><path d="M10.2 1.2 2.4 9l7.8 7.8" fill="none" stroke="#9399A6" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" /></svg>
        </button>
        <h1>消息中心</h1>
        <button
          v-if="state.page === 'inbox'"
          type="button"
          class="readall"
          :disabled="unreadCount() <= 0"
          @click="askReadAll"
        >全部已读</button>
        <span v-else class="readall-spacer" />
      </header>

      <div v-if="state.page === 'inbox'" class="tabs">
        <button
          v-for="item in CATEGORIES"
          :key="item.id"
          type="button"
          :class="{ on: state.category === item.id }"
          @click="setCategory(item.id)"
        >{{ item.label }}</button>
      </div>

      <div ref="screen" class="screen" @scroll="onScreenScroll">
        <HomePage v-if="state.page === 'home'" />
        <MinePage v-else-if="state.page === 'mine'" />
        <InboxPage v-else-if="state.page === 'inbox'" />
      </div>

      <nav v-if="isTab" class="tabbar">
        <button type="button" :class="{ on: state.page === 'home' }" @click="enterHome">
          <span class="icon"><img :src="state.page === 'home' ? '/tabber/home-active.svg' : '/tabber/home.svg'" alt=""></span>
          <p>首页</p>
        </button>
        <button type="button" @click="toastLocked('订单')">
          <span class="icon"><img src="/tabber/order.svg" alt=""></span>
          <p>订单</p>
        </button>
        <button type="button" class="pay" aria-label="支付" @click="toastLocked('支付')">
          <span class="icon"><img src="/tabber/payment.svg" alt=""></span>
        </button>
        <button type="button" @click="toastLocked('权益')">
          <span class="icon"><img src="/tabber/task.svg" alt=""></span>
          <p>权益</p>
        </button>
        <button type="button" :class="{ on: state.page === 'mine' }" @click="enterMine">
          <span class="icon"><img :src="state.page === 'mine' ? '/tabber/user-active.svg' : '/tabber/user.svg'" alt=""></span>
          <p>我的</p>
        </button>
      </nav>

      <Transition name="push">
        <button v-if="state.push" type="button" class="push" @click="openPush">
          <span class="push-top">
            <i>AR</i>
            <b>AR Wallet</b>
            <time>现在</time>
          </span>
          <strong>{{ state.push.category }} · {{ state.push.title }}</strong>
          <span class="push-body">{{ state.push.summary }}</span>
        </button>
      </Transition>

      <p v-if="state.toast" class="toast">{{ state.toast }}</p>

      <div v-if="state.confirmOpen" class="mask">
        <div class="dialog" role="dialog" aria-labelledby="readall-title">
          <h3 id="readall-title">全部已读</h3>
          <p>确认后将标记消息中心内的全部未读，包括其他分类。</p>
          <div class="dialog-actions">
            <button type="button" @click="cancelReadAll">取消</button>
            <button type="button" class="ok" @click="confirmReadAll">确认</button>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import HomePage from './components/HomePage.vue'
import MinePage from './components/MinePage.vue'
import InboxPage from './components/InboxPage.vue'
import {
  CATEGORIES,
  accountOptions,
  askReadAll,
  badgeText,
  bindScroller,
  cancelReadAll,
  confirmReadAll,
  enterHome,
  enterMine,
  goBack,
  openPush,
  pushIncoming,
  onScreenScroll,
  setCategory,
  state,
  switchAccount,
  resetCurrent,
  toastLocked,
  unreadCount,
} from './store'

const screen = ref(null)
const isTab = computed(() => state.page === 'home' || state.page === 'mine')

onMounted(() => {
  bindScroller(screen.value)
  enterHome()
})
</script>
