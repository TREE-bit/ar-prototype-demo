import tasks from '../../操作后台原型/本地数据/站内信任务.json'
import pushes from '../../操作后台原型/本地数据/站内信推送.json'
export const NOW_TS = new Date(2026, 10, 28, 15, 22, 0).getTime()

export const PAGE_SIZE = 8

export const CATEGORIES = [
  { id: 'all', label: '全部' },
  { id: 'trade', label: '交易' },
  { id: 'account', label: '账户' },
  { id: 'ops', label: '平台' },
]

export const categoryLabel = {
  trade: '交易',
  account: '账户',
  ops: '平台',
}

export const accountOptions = [
  { id: 'amit', name: '会员 A · Amit', tip: '6 条未读，角标显示 6' },
  { id: 'priya', name: '会员 B · Priya', tip: '102 条未读，角标显示 99+' },
  { id: 'empty', name: '会员 C · 空收件箱', tip: '没有消息，角标隐藏' },
]

function pad(n) {
  return String(n).padStart(2, '0')
}

function sameDay(a, b) {
  return a.getFullYear() === b.getFullYear()
    && a.getMonth() === b.getMonth()
    && a.getDate() === b.getDate()
}

export function at(y, m, d, hh, mm, ss = 0) {
  return new Date(y, m - 1, d, hh, mm, ss).getTime()
}

export function formatListTime(ts) {
  const d = new Date(ts)
  const n = new Date(NOW_TS)
  const hm = `${pad(d.getHours())}:${pad(d.getMinutes())}`
  if (sameDay(d, n)) return hm
  const yest = new Date(n)
  yest.setDate(yest.getDate() - 1)
  if (sameDay(d, yest)) return `昨天 ${hm}`
  if (d.getFullYear() === n.getFullYear()) {
    return `${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${hm}`
  }
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

export function formatFullTime(ts) {
  const d = new Date(ts)
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`
}

export function summaryOf(body) {
  return body.replace(/\s+/g, ' ').trim()
}

function parseStamp(text) {
  const [date, time = '00:00:00'] = String(text || '').split(' ')
  const [y, m, d] = date.split('-').map(Number)
  const [hh, mm, ss] = time.split(':').map(Number)
  return new Date(y, (m || 1) - 1, d || 1, hh || 0, mm || 0, ss || 0).getTime()
}

function categoryId(name) {
  if (name === '交易') return 'trade'
  if (name === '账户') return 'account'
  return 'ops'
}

function fromRecord(record, deliveredAt) {
  const zh = record.content?.zh || {}
  const button = record.jump?.button?.zh || ''
  return {
    id: record.id,
    category: categoryId(record.category),
    title: zh.title || record.name || '',
    body: zh.body || '',
    deliveredAt,
    read: false,
    action: button ? { label: button } : null,
  }
}

export const messageCatalog = [
  ...tasks
    .filter((item) => item.progress === '投递成功')
    .map((item) => fromRecord(item, parseStamp(item.sentAt || item.createdAt))),
  ...pushes
    .filter((item) => item.enabled)
    .map((item) => fromRecord(item, parseStamp(item.updatedAt))),
].sort((a, b) => b.deliveredAt - a.deliveredAt)

export function isLongBody(body) {
  return (body || '').replace(/\s+/g, ' ').trim().length > 36
}

function cloneMessage(item, id, deliveredAt, read) {
  return {
    ...item,
    id,
    deliveredAt,
    read,
    action: item.action ? { ...item.action } : null,
  }
}

const amitMessages = messageCatalog.map((item, index) => (
  cloneMessage(item, item.id, item.deliveredAt, index >= 6)
))

function buildPriyaMessages() {
  const list = []
  for (let copy = 0; copy < 3; copy += 1) {
    messageCatalog.forEach((item, index) => {
      const seq = copy * messageCatalog.length + index
      list.push(cloneMessage(
        item,
        `${item.id}-p${copy}`,
        item.deliveredAt - copy * 24 * 60 * 60 * 1000,
        seq >= 102,
      ))
    })
  }
  return list
}

export function incomingMessage(serial) {
  const item = messageCatalog[serial % messageCatalog.length]
  return cloneMessage(item, `live-${serial}`, NOW_TS + serial * 1000, false)
}

export function createAccounts() {
  return {
    amit: {
      id: 'amit',
      nickname: 'Amit',
      uid: '88291033',
      realName: 'AMIT SHARMA',
      verified: true,
      level: 'LV3',
      balance: '12,580.00',
      inrBalance: '3,260.00',
      arbFrozen: '1,200.00',
      inrFrozen: '320.00',
      address: 'TQn9Y2khEsLMWD2g3sY2b8k91cQ',
      order: {
        side: '买入',
        tone: 'buy',
        status: '待支付',
        statusTone: 'pay',
        amount: '1,000.00',
        orderNo: 'B20261128018',
        tip: '订单状态为支付中，请在倒计时结束前完成支付',
      },
      messages: amitMessages,
    },
    priya: {
      id: 'priya',
      nickname: 'Priya',
      uid: '77120418',
      realName: 'PRIYA NAIR',
      verified: true,
      level: 'LV1',
      balance: '860.50',
      inrBalance: '120.00',
      arbFrozen: '0.00',
      inrFrozen: '50.00',
      address: 'THk21pQe88mN4cR7wL0d2aa31Kx',
      order: {
        side: '卖出',
        tone: 'sell',
        status: '确认中',
        statusTone: 'ok',
        amount: '500.00',
        orderNo: 'S20261128006',
        tip: '订单确认中，请检查收款账户，到账前不要确认',
      },
      messages: buildPriyaMessages(),
    },
    empty: {
      id: 'empty',
      nickname: '未设置昵称',
      uid: '10000001',
      realName: '',
      verified: false,
      level: 'LV0',
      balance: '0.00',
      inrBalance: '0.00',
      arbFrozen: '0.00',
      inrFrozen: '0.00',
      address: 'TEmptyWalletAddress00000001',
      order: null,
      messages: [],
    },
  }
}
