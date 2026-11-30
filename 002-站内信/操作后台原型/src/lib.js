import dayjs from 'dayjs'
import { message } from 'ant-design-vue'

export const LANGS = [
  { key: 'zh', label: '中文' },
  { key: 'en', label: '英文' },
  { key: 'hi', label: '印地语' },
]

export const CATEGORIES = ['交易', '账户', '运营']
export const MEMBER_TYPES = ['普通会员', '蚂蚁会员', '内部商户会员', '外部商户会员']
export const PROGRESS = ['草稿', '投递成功']
export const TYPE_MEMBERS = {
  普通会员: ['W10021', 'W10033', 'W10077', 'W10102'],
  蚂蚁会员: ['W10022', 'W10056', 'W10118'],
  内部商户会员: ['W10048', 'W10240'],
  外部商户会员: ['W10301'],
}
export const DELIVERY_STATUS = ['待投递', '成功', '失败']
export const READ_STATUS = ['已读', '未读']

export const JUMPS = [
  { value: '', label: '不跳转', token: '' },
  { value: 'order', label: '订单详情', token: 'orderId' },
  { value: 'parentOrder', label: '订单详情（母单）', token: 'orderId' },
  { value: 'cashier', label: '该订单收银台', token: 'orderId' },
  { value: 'home', label: '首页', token: '' },
  { value: 'merchantLink', label: '关联平台管理页面', token: '' },
  { value: 'fund', label: '资金记录', token: 'recordId' },
  { value: 'appeal', label: '申诉详情', token: 'appealId' },
  { value: 'kyc', label: 'KYC 重连', token: '' },
  { value: 'security', label: '安全中心', token: '' },
  { value: 'payPassword', label: '【我的】→【支付密码】进入的页面', token: '' },
  { value: 'receiving', label: '收款信息列表', token: '' },
  { value: 'realname', label: '实名认证状态页', token: '' },
]

export const EVENT_TREE = [
  {
    business: '订单',
    events: [
      { name: '买入成功', trigger: '买入订单状态变为成功时发送。', targets: ['order'] },
      { name: '买入超时', trigger: '买入订单超时未支付时发送。', targets: ['order'] },
      { name: '买入失败', trigger: '买入订单失败时发送。', targets: ['order'] },
      { name: '买入系统取消', trigger: '买入订单被系统取消时发送。', targets: ['order'] },
      { name: '卖出母单结果', trigger: '卖出按母单最终结果发送，包括全部成功、部分成功、未成交结束。', targets: ['order'] },
      { name: '订单余额被冻结', trigger: '订单对应余额被冻结后发送，展示投递时的冻结结果。', targets: ['order'] },
      { name: '解冻订单成功', trigger: '订单冻结金额解冻成功并退回可用余额后发送。', targets: ['order'] },
    ],
  },
  {
    business: '补单与申诉',
    events: [
      { name: '补单完成', trigger: '买家上分成功后发送。同次申诉处理已完成补单时，买家可收到合并结果。', targets: ['order'] },
      { name: '申诉成功', trigger: '申诉判定成功时发送。', targets: ['appeal'] },
      { name: '申诉失败', trigger: '申诉判定失败时发送。', targets: ['appeal'] },
      { name: '申诉需补凭证', trigger: '申诉需要会员补充凭证时发送。', targets: ['appeal'] },
    ],
  },
  {
    business: '资金',
    events: [
      { name: '冻结成功', trigger: '资金冻结成功后，按资金记录的实际结果发送。', targets: ['fund'] },
      { name: '解冻成功', trigger: '资金解冻成功后发送。', targets: ['fund'] },
      { name: '欠费产生', trigger: '产生欠费时发送。', targets: ['fund'] },
      { name: '扣款成功', trigger: '扣款成功时发送。', targets: ['fund'] },
      { name: '欠费结清', trigger: '欠费结清时发送。', targets: ['fund'] },
    ],
  },
  {
    business: '定向服务',
    events: [
      { name: '通道暂停', trigger: '具备自动圈选规则后，通道暂停时发送。运营上传名单的通知请走站内信任务。', targets: [] },
      { name: '通道恢复', trigger: '具备自动圈选规则后，通道恢复时发送。运营上传名单的通知请走站内信任务。', targets: [] },
    ],
  },
  {
    business: 'KYC',
    events: [
      { name: '持续断连', trigger: '持续断连达到通知条件且仍需会员重连时发送。同次断连只发送一次。', targets: ['kyc'] },
      { name: 'KYC断连', trigger: 'KYC 连接断开且仍需会员重连时发送。同次断连只发送一次。', targets: ['kyc'] },
    ],
  },
  {
    business: '风控',
    events: [
      { name: '限制生效', trigger: '账户、卖出或收款地址限制实际生效后发送，仅使用允许向会员展示的说明。', targets: [] },
      { name: '限制恢复', trigger: '上述限制恢复后发送。', targets: [] },
    ],
  },
]

export const MERCHANTS = [
  { id: 'M10086', name: '星河商户', members: ['W10021', 'W10077', 'W10102'] },
  { id: 'M10021', name: '北极商户', members: ['W10021', 'W10118'] },
  { id: 'M10055', name: '海港商户', members: ['W10240', 'W10301'] },
]

export const MEMBER_LANG = {
  W10021: 'en',
  W10022: 'hi',
  W10033: 'en',
  W10048: 'en',
  W10056: 'hi',
  W10077: 'en',
  W10102: 'en',
  W10118: 'hi',
  W10240: 'en',
  W10301: 'en',
}

export function clone(value) {
  return JSON.parse(JSON.stringify(value))
}

export function now() {
  return new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Asia/Kolkata',
    hour12: false,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).format(new Date())
}

export function includesText(value, keyword) {
  if (!keyword) return true
  return String(value || '').toLowerCase().includes(String(keyword).trim().toLowerCase())
}

export function exactText(value, keyword) {
  if (!keyword) return true
  return String(value || '') === String(keyword).trim()
}

export function inTime(value, start, end) {
  if (!start && !end) return true
  if (!value) return false
  const current = dayjs(value)
  if (start && current.isBefore(dayjs(start))) return false
  if (end && current.isAfter(dayjs(end))) return false
  return true
}

export async function copyText(text) {
  if (!text) return
  const value = String(text)
  try {
    await navigator.clipboard.writeText(value)
  } catch {
    const input = document.createElement('textarea')
    input.value = value
    document.body.appendChild(input)
    input.select()
    document.execCommand('copy')
    input.remove()
  }
  message.success('copy success')
}

export function categoryClass(name) {
  if (name === '交易') return 'trade'
  if (name === '账户') return 'account'
  return 'ops'
}

export function clientCategory(name) {
  if (name === '运营') return '平台'
  return name || '分类'
}

export function langLabel(key) {
  return LANGS.find((item) => item.key === key)?.label || key || '—'
}

export function jumpOf(value) {
  return JUMPS.find((item) => item.value === value) || JUMPS[0]
}

export function jumpLabel(value) {
  return jumpOf(value).label
}

export function interactionText(jump) {
  if (!jump?.target) return '不跳转'
  return `跳转${jumpOf(jump.target).label}`
}

export function eventsOf(business) {
  return EVENT_TREE.find((item) => item.business === business)?.events || []
}

export function allEvents() {
  return EVENT_TREE.flatMap((group) => group.events.map((event) => ({ ...event, business: group.business })))
}

export function findEvent(business, name) {
  return eventsOf(business).find((item) => item.name === name) || null
}

export function findEventByName(name) {
  return allEvents().find((item) => item.name === name) || null
}

export function merchantById(id) {
  return MERCHANTS.find((item) => item.id === id) || null
}

export function merchantLabel(ids) {
  if (!ids?.length) return ''
  return ids.map((id) => merchantById(id)?.name || id).join('、')
}

export function membersOfMerchants(ids) {
  const set = new Set()
  ids.forEach((id) => {
    merchantById(id)?.members.forEach((memberId) => set.add(memberId))
  })
  return [...set]
}

export function membersOfTypes(types) {
  const set = new Set()
  ;(types || []).forEach((type) => {
    ;(TYPE_MEMBERS[type] || []).forEach((memberId) => set.add(memberId))
  })
  return [...set]
}

export function merchantsForMember(memberId, merchantIds) {
  return (merchantIds || [])
    .map(merchantById)
    .filter((item) => item && item.members.includes(memberId))
}

export function validMemberIds(rows) {
  const seen = new Set()
  const ids = []
  rows.forEach((row) => {
    if (row.result !== '有效' || !row.memberId || seen.has(row.memberId)) return
    seen.add(row.memberId)
    ids.push(row.memberId)
  })
  return ids
}

export function formalMemberIds(rows) {
  return validMemberIds(rows).filter((id) => id !== 'W10048')
}

export function countImport(rows) {
  const summary = { 有效: 0, 重复: 0, 空值: 0, 无效: 0, 无权限: 0 }
  rows.forEach((row) => {
    if (summary[row.result] !== undefined) summary[row.result] += 1
  })
  return { summary, validCount: validMemberIds(rows).length }
}

export function parseDemoExcel() {
  return [
    { memberId: 'W10021', result: '有效' },
    { memberId: 'W10022', result: '有效' },
    { memberId: 'W10048', result: '有效' },
    { memberId: 'W10056', result: '有效' },
    { memberId: 'W10021', result: '重复' },
    { memberId: '', result: '空值' },
    { memberId: 'ABC', result: '无效' },
    { memberId: 'W20008', result: '无权限' },
  ]
}

export function scopeText(task) {
  if (task.scope === 'type') {
    const types = (task.memberTypes || []).join('、')
    return types ? `指定类型（${types}）` : '指定类型'
  }
  if (task.fileName) {
    return `指定名单（${task.fileName}，有效 ${countImport(task.importRows).validCount}）`
  }
  return '指定名单'
}

export function listTitle(content) {
  return content?.zh?.title || content?.en?.title || content?.hi?.title || '—'
}

export function pickContent(content, lang) {
  const current = content?.[lang]
  if (current?.title && current?.body) return { lang, ...current }
  if (content?.en?.title || content?.en?.body) return { lang: 'en', ...content.en }
  return { lang: lang || 'en', title: '', body: '' }
}

export function summaryOf(body) {
  return String(body || '').replace(/\s+/g, ' ').trim()
}

export function progressColor(status) {
  return {
    草稿: 'default',
    投递成功: 'success',
  }[status] || 'default'
}

export function deliveryColor(status) {
  return { 待投递: 'processing', 成功: 'success', 失败: 'error' }[status] || 'default'
}

export function dash(value) {
  return value === undefined || value === null || value === '' ? '—' : value
}

export function readText(record) {
  if (!record || record.status !== '成功') return '—'
  return record.read ? '已读' : '未读'
}

export function blankContent() {
  return {
    zh: { title: '', body: '' },
    en: { title: '', body: '' },
    hi: { title: '', body: '' },
  }
}

export function blankJump() {
  return { target: '', params: '', path: '', button: { zh: '', en: '', hi: '' } }
}
