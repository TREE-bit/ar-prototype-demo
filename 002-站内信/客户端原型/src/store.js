import { nextTick, reactive } from 'vue'
import {
  CATEGORIES,
  PAGE_SIZE,
  createAccounts,
  categoryLabel,
  formatFullTime,
  formatListTime,
  incomingMessage,
  isLongBody,
  summaryOf,
  accountOptions,
} from './data'

const snapshots = createAccounts()

export const state = reactive({
  accountId: 'amit',
  page: 'home',
  entry: 'home',
  category: 'all',
  expandedId: '',
  inboxStatus: 'idle',
  scrollMap: {},
  loadedMap: {},
  confirmOpen: false,
  toast: '',
  push: null,
  loadingMore: false,
  flags: {
    listFail: false,
    readAllFail: false,
  },
  log: [],
  accounts: {
    amit: structuredClone(snapshots.amit),
    priya: structuredClone(snapshots.priya),
    empty: structuredClone(snapshots.empty),
  },
})

export {
  CATEGORIES,
  categoryLabel,
  formatListTime,
  formatFullTime,
  isLongBody,
  summaryOf,
  accountOptions,
}

let scroller = null
let listToken = 0
let toastTimer = 0
let pushTimer = 0
let pushSerial = 0

export function bindScroller(el) {
  scroller = el
}

function readScroll() {
  return scroller ? scroller.scrollTop : 0
}

function writeScroll(top) {
  if (scroller) scroller.scrollTop = top
}

function delay(ms) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms)
  })
}

function scrollKey() {
  return `${state.accountId}:${state.category}`
}

function pushLog(text) {
  const time = new Date().toLocaleTimeString('zh-CN', { hour12: false })
  state.log.unshift({ time, text })
  if (state.log.length > 8) state.log.length = 8
}

export function toast(text) {
  state.toast = text
  window.clearTimeout(toastTimer)
  toastTimer = window.setTimeout(() => {
    state.toast = ''
  }, 2200)
}

export function toastLocked(name) {
  toast(name
    ? `${name}不在本次原型里`
    : '本次原型只有首页、我的、消息中心和消息详情')
}

export function currentAccount() {
  return state.accounts[state.accountId]
}

export function currentMessages() {
  return currentAccount().messages
}

export function unreadCount() {
  return currentMessages().filter((item) => !item.read).length
}

export function badgeText(count = unreadCount()) {
  if (!count) return ''
  return count > 99 ? '99+' : String(count)
}

export function filteredMessages() {
  const list = currentMessages().slice().sort((a, b) => b.deliveredAt - a.deliveredAt)
  if (state.category === 'all') return list
  return list.filter((item) => item.category === state.category)
}

export function visibleMessages() {
  const shown = state.loadedMap[scrollKey()] || PAGE_SIZE
  return filteredMessages().slice(0, shown)
}

export function hasMore() {
  if (state.inboxStatus !== 'success') return false
  const shown = state.loadedMap[scrollKey()] || PAGE_SIZE
  return shown < filteredMessages().length
}

function clearAccountViewState() {
  const prefix = `${state.accountId}:`
  Object.keys(state.scrollMap).forEach((key) => {
    if (key.startsWith(prefix)) delete state.scrollMap[key]
  })
  Object.keys(state.loadedMap).forEach((key) => {
    if (key.startsWith(prefix)) delete state.loadedMap[key]
  })
}

export function enterHome() {
  state.page = 'home'
  state.expandedId = ''
  state.confirmOpen = false
  pushLog(`进入首页，刷新未读数 ${unreadCount()}`)
}

export function enterMine() {
  state.page = 'mine'
  state.expandedId = ''
  state.confirmOpen = false
  pushLog(`进入我的，刷新未读数 ${unreadCount()}`)
}

export async function loadInbox() {
  const token = ++listToken
  const key = scrollKey()
  state.inboxStatus = 'loading'
  await delay(280)
  if (token !== listToken) return
  if (state.flags.listFail) {
    state.inboxStatus = 'error'
    pushLog('消息列表加载失败')
    return
  }
  if (!state.loadedMap[key]) state.loadedMap[key] = PAGE_SIZE
  state.inboxStatus = 'success'
}

export async function enterInbox(from) {
  state.inboxStatus = 'loading'
  state.entry = from
  state.category = 'all'
  clearAccountViewState()
  state.expandedId = ''
  state.confirmOpen = false
  state.page = 'inbox'
  pushLog(`从${from === 'mine' ? '我的' : '首页'}进入消息中心，默认全部，未读保持 ${unreadCount()}`)
  await loadInbox()
  await nextTick()
  writeScroll(0)
}

export async function setCategory(id) {
  if (id === state.category || state.page !== 'inbox') return
  state.inboxStatus = 'loading'
  state.scrollMap[scrollKey()] = readScroll()
  state.category = id
  await loadInbox()
  await nextTick()
  await new Promise((resolve) => {
    window.requestAnimationFrame(() => resolve())
  })
  writeScroll(state.scrollMap[scrollKey()] || 0)
  const label = CATEGORIES.find((item) => item.id === id)?.label || id
  pushLog(`切换到${label}，未读状态保持不变`)
}

export function onScreenScroll() {
  if (state.page !== 'inbox' || state.inboxStatus !== 'success') return
  if (!scroller) return
  state.scrollMap[scrollKey()] = scroller.scrollTop
  if (scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 80) {
    loadMore()
  }
}

export function loadMore() {
  if (state.loadingMore || state.page !== 'inbox' || state.inboxStatus !== 'success') return
  const key = scrollKey()
  const total = filteredMessages().length
  const shown = state.loadedMap[key] || PAGE_SIZE
  if (shown >= total) return
  state.loadingMore = true
  window.setTimeout(() => {
    if (scrollKey() !== key) {
      state.loadingMore = false
      return
    }
    state.loadedMap[key] = Math.min(total, shown + PAGE_SIZE)
    state.loadingMore = false
  }, 280)
}

export function toggleMessage(id) {
  const message = currentMessages().find((item) => item.id === id)
  if (!message) return
  if (isLongBody(message.body)) {
    state.expandedId = state.expandedId === id ? '' : id
  }
  if (!message.read) {
    message.read = true
    pushLog(`查看「${message.title}」，未读数变为 ${unreadCount()}`)
  }
}

export function goBack() {
  if (state.confirmOpen) {
    state.confirmOpen = false
    return
  }
  if (state.page === 'inbox') {
    if (state.entry === 'mine') enterMine()
    else enterHome()
  }
}

export function askReadAll() {
  if (unreadCount() <= 0) return
  state.confirmOpen = true
}

export async function confirmReadAll() {
  state.confirmOpen = false
  await delay(200)
  if (state.flags.readAllFail) {
    toast('标记失败，请重试')
    pushLog('全部已读失败，未读状态保留')
    return
  }
  currentMessages().forEach((item) => {
    item.read = true
  })
  toast('已全部标为已读')
  pushLog('全部已读成功，所有分类的未读都已清除')
}

export function cancelReadAll() {
  state.confirmOpen = false
}

function markRead(message, text) {
  if (!message || message.read) return
  message.read = true
  pushLog(`${text}，未读数变为 ${unreadCount()}`)
}

function showPushBanner(message, logText) {
  state.push = {
    id: message.id,
    title: message.title,
    summary: summaryOf(message.body),
    category: categoryLabel[message.category] || '平台',
  }
  window.clearTimeout(pushTimer)
  pushTimer = window.setTimeout(() => {
    if (state.push?.id === message.id) state.push = null
  }, 4500)
  pushLog(logText)
}

export function pushIncoming() {
  pushSerial += 1
  const message = incomingMessage(pushSerial)
  message.id = `live-${state.accountId}-${pushSerial}`
  currentMessages().unshift(message)
  showPushBanner(message, `收到新消息「${message.title}」，未读数变为 ${unreadCount()}`)
}

function categoryFromAdmin(name) {
  if (name === '交易') return 'trade'
  if (name === '账户') return 'account'
  return 'ops'
}

export function receiveLinked(item) {
  const id = `link-${item.seq}`
  if (currentMessages().some((row) => row.id === id)) return
  const message = {
    id,
    category: categoryFromAdmin(item.category),
    title: item.title,
    body: item.body,
    deliveredAt: Date.now(),
    read: false,
    action: item.button ? { label: item.button } : null,
  }
  currentMessages().unshift(message)
  const from = item.kind === 'retry' ? '重试失败' : '立即发送'
  showPushBanner(message, `后台${from}「${message.title}」，未读数变为 ${unreadCount()}`)
}

let linkCursor = 0
let linkTimer = 0
let linkPulling = false

async function pullAdminLink() {
  if (linkPulling) return
  linkPulling = true
  try {
    const res = await fetch(`/__link/pull?after=${linkCursor}`, { cache: 'no-store' })
    if (!res.ok) return
    const data = await res.json()
    ;(data.items || []).forEach((item) => {
      linkCursor = Math.max(linkCursor, Number(item.seq) || 0)
      receiveLinked(item)
    })
  } catch {
    /* 联动接口暂时不可用时，手动触发仍然可用 */
  } finally {
    linkPulling = false
  }
}

export async function startAdminLink() {
  if (linkTimer || window.__inboxLinkStarted) return
  window.__inboxLinkStarted = true
  window.addEventListener('message', (event) => {
    const data = event.data
    if (!data || data.source !== 'inbox-admin') return
    receiveLinked(data)
  })
  try {
    await fetch('/__link/clear', { method: 'POST', cache: 'no-store' })
  } catch {
    /* 刷新时清不掉服务端队列，也不影响页面回到初始消息 */
  }
  linkCursor = 0
  linkTimer = window.setInterval(pullAdminLink, 800)
}

export async function openPush() {
  const id = state.push?.id
  state.push = null
  window.clearTimeout(pushTimer)
  if (!id) return
  if (state.page === 'home' || state.page === 'mine') state.entry = state.page
  const entering = state.page !== 'inbox' || state.category !== 'all'
  state.category = 'all'
  state.page = 'inbox'
  state.expandedId = id
  const message = currentMessages().find((item) => item.id === id)
  if (message && isLongBody(message.body)) state.expandedId = id
  markRead(message, `点开通知「${message?.title || ''}」`)
  if (entering) {
    state.inboxStatus = 'loading'
    clearAccountViewState()
    await loadInbox()
  }
  await nextTick()
  writeScroll(0)
}

export function switchAccount(id) {
  if (id === state.accountId) return
  state.accountId = id
  state.expandedId = ''
  state.push = null
  state.confirmOpen = false
  state.category = 'all'
  state.loadingMore = false
  pushLog('切换账号，重新读取当前会员的消息和未读数')
  enterHome()
}

export function resetCurrent() {
  state.accounts[state.accountId] = structuredClone(snapshots[state.accountId])
  state.expandedId = ''
  state.push = null
  state.confirmOpen = false
  state.loadingMore = false
  clearAccountViewState()
  pushLog('已重置当前会员的消息')
  enterHome()
}

export async function copyText(text, label) {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    /* 原型里复制失败也给出反馈 */
  }
  toast(`已复制${label}`)
}
