// 待拉取队列 / 交易流水 统一页面的假数据。
// 接入：在 prototype/mock.ts 的 resolveKycMenu 前面加两行
//   const kycUnifiedBody = resolveKycUnified(url, config.data)
//   if (kycUnifiedBody) return kycUnifiedBody
// 每个场景造几条，覆盖：不适用列显示「-」、自动交易拆方向、彩票工单收入/支出、未匹配补单、DEFAULT TID 等。

import { APP_UPI_BANKS } from './appUpiBanks'

type Row = Record<string, any>

function readQuery(raw: unknown): Row {
  if (!raw) return {}
  if (typeof raw === 'string') {
    try {
      return JSON.parse(raw)
    } catch {
      return {}
    }
  }
  return raw as Row
}
const has = (v: unknown) => v !== undefined && v !== null && v !== '' && !(Array.isArray(v) && v.length === 0)
const contains = (src: unknown, kw: unknown) => !has(kw) || String(src ?? '').toLowerCase().includes(String(kw).trim().toLowerCase())
const same = (src: unknown, kw: unknown) => !has(kw) || String(src) === String(kw)
const inRange = (v: unknown, s: unknown, e: unknown) => {
  const text = String(v ?? '')
  if (has(s) && (!text || text < String(s))) return false
  if (has(e) && (!text || text > String(e))) return false
  return true
}
const pad = (n: number) => String(n).padStart(2, '0')
const time = (h: number, m: number) => `2026-11-30 ${pad(h)}:${pad(m)}:00`
const bank = (i: number) => APP_UPI_BANKS[i % APP_UPI_BANKS.length]

function body(rows: Row[], q: Row, extend: Row = {}) {
  const pageNo = Number(q.pageNo) || 1
  const pageSize = Number(q.pageSize) || 20
  const page = rows.slice((pageNo - 1) * pageSize, pageNo * pageSize)
  return { code: '1', msg: '操作成功', data: page, total: rows.length, extend, success: true }
}

// ---------------- 待拉取队列 ----------------
// [场景, 方向] 方向 1 买入 2 卖出；彩票工单不分方向
const PENDING_DEFS: [number, number | null][] = [
  [1, null], [2, 1], [3, 1], [4, 2], [5, 2], [6, 2], [7, 1], [7, 2],
]
function seedPending(): Row[] {
  const rows: Row[] = []
  let id = 1
  PENDING_DEFS.forEach(([scene, dir], d) => {
    for (let k = 0; k < 3; k++) {
      const i = d * 3 + k
      const b = bank(i)
      const linked = i % 3 !== 1
      rows.push({
        id: id++,
        queueScene: scene,
        flowProtocol: scene === 7 ? 2 : 1,
        tradeDirection: dir,
        memberId: scene === 5 ? `${10086020 + i},${10086040 + i}` : scene === 1 || scene === 7 ? null : String(10086100 + i),
        merchantMemberIds: scene === 5 ? `M88${1000 + i},M88${2000 + i}` : null,
        extChannelName: scene === 1 ? `星彩商户${k + 1}` : null,
        extChannelCode: scene === 1 ? `LT00${k + 1}` : null,
        kycId: scene === 7 ? null : `K${700100 + i * 7}`,
        newKycId: scene === 7 ? `NK${900100 + i}` : null,
        bankCode: b.bankCode,
        upiId: [4, 5].includes(scene) || (scene === 7 && dir === 2) ? `91000010${10 + i}${b.upiSuffix}` : null,
        phoneNumber: [1, 2, 3, 7].includes(scene) ? `91981230${10 + i}` : null,
        relOrderNo: scene === 6 ? `S26113000${10 + i}` : scene === 7 && dir === 1 ? `P26113091${10 + i}` : [2, 3].includes(scene) ? `B26113000${10 + i}` : null,
        utr: [2, 3, 6].includes(scene) ? `43361${2200000 + i * 13}` : null,
        linkStatus: scene === 7 ? null : linked ? 1 : 0,
        progressOrder: scene === 5 ? i % 4 : null,
        pullTimes: 12 + i * 3,
        successPullTimes: scene === 7 ? null : 9 + i * 2,
        waterCount: scene === 7 ? 5 + i : null,
        startTime: scene === 7 ? time(9, 10 + i) : null,
        putTime: time(8, 10 + i),
        lastPullTime: time(17, 10 + i),
        unLinkTime: scene === 7 || linked ? null : time(16, 20 + i),
        token: scene === 6 || scene === 7 ? null : `eyJhbGciOiJIUzI1NiJ9.kyc${3100 + i}.${'x'.repeat(40)}`,
      })
    }
  })
  return rows
}

function filterPending(q: Row) {
  return seedPending().filter((r) =>
    (!has(q.queueScenes) || q.queueScenes.map(Number).includes(r.queueScene)) &&
    same(r.tradeDirection, q.tradeDirection) &&
    same(r.flowProtocol, q.flowProtocol) &&
    contains(r.memberId, q.memberId) &&
    (contains(r.kycId, q.kycId) || (has(q.kycId) && contains(r.newKycId, q.kycId))) &&
    same(r.bankCode, q.bankCode) &&
    contains(r.upiId, q.upiId) &&
    contains(r.phoneNumber, q.phoneNumber) &&
    contains(r.relOrderNo, q.relOrderNo) &&
    contains(r.utr, q.utr) &&
    contains(r.extChannelName, q.extChannelName) &&
    contains(r.extChannelCode, q.extChannelCode) &&
    same(r.linkStatus, q.linkStatus) &&
    inRange(r.putTime, q.putTimeStart, q.putTimeEnd) &&
    inRange(r.lastPullTime, q.lastPullTimeStart, q.lastPullTimeEnd),
  )
}

// ---------------- 交易流水 ----------------
// 场景：1 彩票工单 2 买入申诉 3 买入快捷 4 自动交易 5 内部卖出 6 卖出快捷
const FLOW_DEFS: [number, number][] = [
  [1, 1], [1, 2], [2, 1], [3, 1], [4, 1], [4, 2], [5, 2], [6, 2],
]
function seedFlow(): Row[] {
  const rows: Row[] = []
  let id = 1
  FLOW_DEFS.forEach(([scene, dir], d) => {
    for (let k = 0; k < 3; k++) {
      const i = d * 3 + k
      const b = bank(i)
      const match = [0, 1, 2, 1, 3, 1][i % 6]
      const isBuyKyc = scene === 2 || scene === 3
      const isSellKyc = scene === 5 || scene === 6
      const isAuto = scene === 4
      rows.push({
        id: id++,
        flowScene: scene,
        flowProtocol: scene === 4 ? 2 : 1,
        tradeDirection: dir,
        buyMemberId: isBuyKyc || isAuto ? String(10086100 + i) : null,
        sellMemberId: isSellKyc ? (k === 2 ? `${10086300 + i},${10086400 + i},${10086500 + i}` : String(10086300 + i)) : isAuto ? String(10086300 + i) : null,
        kycId: isAuto ? null : `K${700100 + i * 7}`,
        newKycId: isAuto ? `NK${900100 + i}` : null,
        channelCode: scene === 1 ? (k === 1 ? 'LT001,LT002' : `LT00${k + 1}`) : null,
        appealId: (isBuyKyc || isSellKyc) && i % 3 === 0 ? `AP899${10 + i}` : null,
        chOrderNo: isAuto ? `AUTO9110${10 + i}` : null,
        buyerOrderId: isBuyKyc || isAuto ? `B26113000${10 + i}` : null,
        sellerOrderId: isBuyKyc || isSellKyc || isAuto ? `S26113000${10 + i}` : null,
        recipientType: scene === 3 ? (k % 2 ? 3 : 1) : null,
        bankCode: b.bankCode,
        phoneNumber: isSellKyc ? null : `91981230${10 + i}`,
        payer: `91000020${10 + i}@ibl`,
        recipient: `91000010${10 + i}${b.upiSuffix}`,
        cardOwnerName: isSellKyc ? null : `RAHUL K${i}`,
        bankCardNumber: isBuyKyc || isAuto ? `5021000034${10 + i}` : null,
        ifscCode: isSellKyc ? null : `HDFC00012${10 + i}`,
        amount: 500 + ((i * 1373) % 9000),
        utr: `43361${2200000 + i * 13}`,
        payeeFlag: isSellKyc || isBuyKyc || (isAuto && dir === 1) ? `91000030${10 + i}${b.upiSuffix}` : null,
        tId: scene === 1 ? null : i % 4 === 3 ? 'DEFAULT0000' : `T${5521000 + i}`,
        transactionId: isAuto ? `TXN88${4100 + i}` : null,
        originalStatus: scene === 1 || (isAuto && dir === 1) ? (k ? 'SUCCESS' : 'COMPLETED') : null,
        backendErrorCode: isAuto && dir === 1 && k ? 'E1002' : null,
        responseCode: isAuto && dir === 1 ? '00' : null,
        successFlag: isAuto && dir === 1 ? (k === 1 ? 0 : 1) : null,
        isMatch: scene === 1 ? null : match,
        isPhonepeWakeUp: isSellKyc ? k % 2 : null,
        hasReceivedInfo: isSellKyc ? (i % 3 ? 1 : 0) : null,
        misTypedUtr: isBuyKyc || isSellKyc ? (i % 5 === 0 ? 1 : 0) : null,
        misTypedUtrOrder: (isBuyKyc || isSellKyc) && i % 5 === 0 ? [`B26112900${80 + i}`] : [],
        misTypedUtrCompleted: isBuyKyc || isSellKyc ? (i % 5 === 0 ? 0 : 1) : null,
        replenishmentFlag: match === 2 ? 1 : null,
        transactionTime: time(10 + (i % 8), 10 + i),
        pullTime: time(10 + (i % 8), 12 + i),
        transactionUpdateTime: isAuto ? time(10 + (i % 8), 15 + i) : null,
      })
    }
  })
  return rows
}

function filterFlow(q: Row) {
  const timeKey = q.timeType === 'pullTime' ? 'pullTime' : 'transactionTime'
  return seedFlow().filter((r) =>
    (!has(q.flowScenes) || q.flowScenes.map(Number).includes(r.flowScene)) &&
    same(r.tradeDirection, q.tradeDirection) &&
    same(r.flowProtocol, q.flowProtocol) &&
    contains(r.buyMemberId, q.buyMemberId) &&
    contains(r.sellMemberId, q.sellMemberId) &&
    (contains(r.kycId, q.kycId) || (has(q.kycId) && contains(r.newKycId, q.kycId))) &&
    contains(r.appealId, q.appealId) &&
    (!has(q.orderNo) || [r.chOrderNo, r.buyerOrderId, r.sellerOrderId].some((o) => contains(o, q.orderNo) && o)) &&
    contains(r.channelCode, q.channelCode) &&
    same(r.bankCode, q.bankCode) &&
    contains(r.phoneNumber, q.phoneNumber) &&
    contains(r.payer, q.payer) &&
    contains(r.recipient, q.recipient) &&
    contains(r.bankCardNumber, q.bankCardNumber) &&
    contains(r.ifscCode, q.ifscCode) &&
    contains(r.cardOwnerName, q.cardOwnerName) &&
    contains(r.utr, q.utr) &&
    contains(r.tId, q.tId) &&
    contains(r.transactionId, q.transactionId) &&
    (!has(q.misTypedUtrOrder) || (r.misTypedUtrOrder || []).some((o: string) => contains(o, q.misTypedUtrOrder))) &&
    same(r.recipientType, q.recipientType) &&
    same(r.isMatch, q.isMatch) &&
    same(r.successFlag, q.successFlag) &&
    same(r.isPhonepeWakeUp, q.isPhonepeWakeUp) &&
    same(r.hasReceivedInfo, q.hasReceivedInfo) &&
    same(r.misTypedUtr, q.misTypedUtr) &&
    same(r.misTypedUtrCompleted, q.misTypedUtrCompleted) &&
    same(r.replenishmentFlag, q.replenishmentFlag) &&
    inRange(r[timeKey], q.startTime, q.endTime),
  )
}

export function resolveKycUnified(url: string, raw: unknown) {
  if (url.includes('/kycPendingQueueAdmin/listPage')) {
    const q = readQuery(raw)
    return body(filterPending(q), q)
  }
  if (url.includes('/kycTransFlowAdmin/listPage')) {
    const q = readQuery(raw)
    const all = filterFlow(q)
    const res = body(all, q)
    const sum = (rows: Row[]) => rows.reduce((a, r) => a + Number(r.amount || 0), 0)
    res.extend = { pageAmountSum: sum(res.data), totalAmountSum: sum(all) }
    return res
  }
  return null
}
