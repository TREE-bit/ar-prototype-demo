// 003 卖出详情（母单）示意数据，同 Figma ③g ③h ③i ③j ③r
export type SubKind = 'appeal' | 'frozen' | 'frozenApp' | 'frozenOk' | 'frozenCs' | 'timeout'
export interface SubTodo { id: string; amount: number; no: string; time: string; kind: SubKind }
export interface SubRow { id: string; amount: number; no: string; time: string; status: '确认中' | '待支付' | '复核中' | '已完成' | '支付超时' | '取消' | '失败' }
export interface Acc { upi: string; bank: string; proto: 'APP' | 'OTP'; ok: boolean }
const APP_ACC = (ok: boolean): Acc => ({ upi: 'rahul.k@ybl', bank: 'phonepe', proto: 'APP', ok })
// ③h / ③j / ③r 子单「OTP 协议已断连」→ 母单收款账户用 OTP 协议账户（用户 12-09 定）
const OTP_ACC = (): Acc => ({ upi: '98****1234@paytm', bank: 'paytm', proto: 'OTP', ok: false })
export interface SellDetail {
  status: '匹配中' | '匹配超时' | '超时待完结' | '部分成功' | '已完成' | '失败'
  total: number; matched: number; sold: number; done: number; subCount: number // sold 已卖出、done 已卖笔数、subCount 撮合笔数（全部状态）
  acc: Acc
  todo: SubTodo[]; doing: SubRow[]
  ended?: { title: [string, ...(string | number)[]]; sub: [string, ...(string | number)[]]; rows: SubRow[] } // 一行汇总，点开列出子单
  others?: SubRow[] // 已结束的母单：除了冻结的，其他子单直接列出来（12-16）
  id?: string; date?: [number, number, string]; mins?: number // 母单号 / 创建时间 / 用时（分钟）
}

const TODO_ALL: SubTodo[] = [
  { id: 's1', amount: 5000, no: 'MS2563024152611', time: '14:55', kind: 'appeal' },
  { id: 's2', amount: 4000, no: 'MS2563024152619', time: '15:01', kind: 'frozen' },
  { id: 's3', amount: 5000, no: 'MS2563024152623', time: '15:10', kind: 'timeout' },
]
const DOING_H: SubRow[] = [
  { id: 'r1', amount: 6000, no: '152615', time: '14:58', status: '确认中' },
  { id: 'r2', amount: 8000, no: '152620', time: '15:03', status: '待支付' },
]
const ENDED_H = { title: ['已结束 {n} 笔', 2] as [string, number], sub: ['支付超时 {n} · 取消 {n} · 数量已退回待匹配', 1, 1] as [string, number, number], rows: [
  { id: 'e1', amount: 3000, no: '152608', time: '14:53', status: '支付超时' }, { id: 'e2', amount: 2000, no: '152609', time: '14:54', status: '取消' }] as SubRow[] }

export const ORDER = { id: '160001', date: [11, 29, '14:52'] as const, phone: [98, 1234] }

// key = 卖出页卖单卡 / 状态面板用的 ?s=
export const details: Record<string, () => SellDetail> = {
  new: () => ({ status: '匹配中', total: 36200, sold: 0, done: 0, matched: 0, subCount: 0, acc: APP_ACC(true), todo: [], doing: [] }),
  matching: () => ({ status: '匹配中', total: 36200, sold: 0, done: 0, matched: 28000, subCount: 7, acc: OTP_ACC(), todo: [...TODO_ALL], doing: [...DOING_H], ended: ENDED_H }),
  timeoutOtp: () => ({ ...details.timeout(), acc: OTP_ACC() }), // 匹配超时 · OTP 协议的收款账户
  timeout: () => ({ status: '匹配超时', total: 36200, sold: 20000, done: 3, matched: 20000, subCount: 4, acc: APP_ACC(false), todo: [], doing: [], ended: { title: ['已结束子单 {n} 笔', 4], sub: ['已到账 {n} 笔 · 支付超时 {n}', 3, 1], rows: [
    { id: 'e3', amount: 8000, no: '152560', time: '13:02', status: '已完成' }, { id: 'e4', amount: 7000, no: '152563', time: '13:10', status: '已完成' }, { id: 'e5', amount: 5000, no: '152566', time: '13:21', status: '已完成' }, { id: 'e6', amount: 2000, no: '152571', time: '13:26', status: '支付超时' }] } }),
  // 12-16：已结束的母单都能进详情。部分成功先列冻结的（处理完才能退回），再列其他子单
  endedFrozen: () => ({ status: '部分成功', total: 20000, sold: 14000, done: 4, matched: 14000, subCount: 6, acc: OTP_ACC(), id: '159840', date: [11, 29, '09:55'], mins: 380,
    todo: [TODO_ALL[1], { id: 's9', amount: 2000, no: 'MS2563024152602', time: '10:40', kind: 'frozenCs' }], doing: [],
    others: [{ id: 'd1', amount: 5000, no: '152598', time: '10:12', status: '已完成' }, { id: 'd2', amount: 4000, no: '152599', time: '10:20', status: '已完成' }, { id: 'd3', amount: 3000, no: '152606', time: '11:02', status: '已完成' }, { id: 'd4', amount: 2000, no: '152610', time: '11:40', status: '已完成' }] }),
  // 12-25：收款账户还连着，点「解冻」直接提交
  endedFrozenOk: () => ({ ...details.endedFrozen(), acc: { ...OTP_ACC(), ok: true }, todo: [{ ...TODO_ALL[1], kind: 'frozenOk' }, { id: 's9', amount: 2000, no: 'MS2563024152602', time: '10:40', kind: 'frozenCs' }] }),
  endedDone: () => ({ status: '已完成', total: 36000, sold: 36000, done: 4, matched: 36000, subCount: 4, acc: { ...OTP_ACC(), ok: true }, id: '159876', date: [11, 29, '15:08'], mins: 192, todo: [], doing: [],
    others: [{ id: 'd5', amount: 16000, no: '152540', time: '15:20', status: '已完成' }, { id: 'd6', amount: 8000, no: '152548', time: '15:41', status: '已完成' }, { id: 'd7', amount: 7000, no: '152551', time: '16:30', status: '已完成' }, { id: 'd8', amount: 5000, no: '152560', time: '17:52', status: '已完成' }] }),
  endedFail: () => ({ status: '失败', total: 8000, sold: 0, done: 0, matched: 0, subCount: 0, acc: { ...OTP_ACC(), ok: true }, id: '159812', date: [11, 29, '07:41'], mins: 120, todo: [], doing: [], others: [] }),
  timeoutEnd: () => ({
    status: '超时待完结', total: 36200, sold: 0, done: 0, matched: 20000, subCount: 3, acc: OTP_ACC(), todo: [TODO_ALL[2]],
    doing: [{ id: 'r3', amount: 8000, no: '152631', time: '14:56', status: '确认中' }, { id: 'r4', amount: 7000, no: '152635', time: '15:02', status: '待支付' }],
  }),
}

// 子单需要你处理的 3 种：原因 + 图标 + 按钮
export const TODO_META: Record<SubKind, { tag: string; tone: 'pending' | 'neutral' | 'danger'; icon: string; reason: string; btn: string; primary: boolean }> = {
  appeal: { tag: '申诉中', tone: 'pending', icon: 'appeal', reason: '买家已申诉，客服处理中', btn: '联系客服', primary: false },
  frozen: { tag: '失败', tone: 'neutral', icon: 'snow', reason: '已冻结，OTP 验证后解冻', btn: 'OTP 解冻', primary: true },
  frozenApp: { tag: '失败', tone: 'neutral', icon: 'snow', reason: '已冻结，登录银行 APP 后解冻', btn: 'APP 解冻', primary: true }, // 收款账户是 APP（12-17）
  frozenOk: { tag: '失败', tone: 'neutral', icon: 'snow', reason: '已冻结，点「解冻」提交复核', btn: '解冻##按钮', primary: true }, // 收款账户还连着（12-25）
  frozenCs: { tag: '失败', tone: 'neutral', icon: 'snow', reason: '已冻结，客服核实后解冻', btn: '联系客服', primary: false },
  timeout: { tag: '确认超时', tone: 'danger', icon: 'link', reason: 'OTP 已断连，重连后继续确认', btn: '重连 OTP', primary: true },
}

