// 015 我的申诉示意数据（Figma 015 ⑨-1，12-08 终审：买入 3 笔 + 卖出 1 笔进行中；卖家不能发起申诉）
// 12-17：和订单「我买入的」同一套列表；断连的排最前，其余按时间从早到晚
// act：resubmit 重新提交材料 / reApp 重连 APP / reOtp 重连 OTP / service 联系客服 / connect 从没连接过 → 连接付款账户（12-22 H5-R2-09，和订单详情 g4c 一致）
export interface Ongoing { id: string; dir: 'buy' | 'sell'; amt: number; sub: [string, ...(string | number)[]]; reason: string; icon: string; utr: string; act: 'resubmit' | 'reApp' | 'reOtp' | 'service' | 'connect'; no?: string } // no：卖出的子单号，可复制（12-16）
export interface Ended { id: string; dir: 'buy' | 'sell'; amt: number; sub: [string, ...(string | number)[]]; ok: boolean; detail: string; no?: string; ym: string; md: string }

export const ONGOING: Ongoing[] = [
  { id: 'a4', dir: 'buy', amt: 5000, sub: ['UPI 栏目 · {n}-{n} {n}', '11', '30', '16:20'], reason: 'OTP 已断连，重连后客服才能核对', icon: 'alert', utr: '2023112700023', act: 'reOtp' },
  { id: 'a2', dir: 'buy', amt: 12500, sub: ['UPI 栏目 · {n}-{n} {n}', '12', '01', '11:20'], reason: 'APP 已断连，重连后客服才能核对', icon: 'alert', utr: '2023112700023', act: 'reApp' },
  { id: 'a1', dir: 'buy', amt: 16000, sub: ['UPI 栏目 · {n}-{n} {n}', '12', '01', '14:02'], reason: '客服处理中，可补充材料', icon: 'appeal', utr: '2023112700023', act: 'resubmit' },
  { id: 'a3', dir: 'sell', amt: 8000, sub: ['子单 {id}', 'MS2563024152623'], no: 'MS2563024152623', reason: '买家已发起申诉，客服处理中', icon: 'appeal', utr: '2023112700023', act: 'service' },
]

// 已结束：ym 用来按月分组，md 放在行首
const B = (id: string, amt: number, sub: string, date: string, ok: boolean): Ended => ({ id, dir: 'buy', amt, ok, sub: [sub], ym: date.slice(0, 7), md: date.slice(5), detail: ok ? 'buyOk' : 'buyFail' })
const S = (id: string, amt: number, no: string, date: string, ok: boolean): Ended => ({ id, dir: 'sell', amt, ok, sub: ['子单 {id}', no], no, ym: date.slice(0, 7), md: date.slice(5), detail: ok ? 'subOk' : 'subFail' })
// OTP-UPI / BANK 只有收银台的「收不到短信」「验证不通过」能申诉；确认超时只有 UPI 栏目有（12-22：失败单不能申诉）
export const ENDED: Ended[] = [
  B('e1', 12000, 'UPI 栏目 · 确认超时申诉', '2026-11-28', true),
  S('e2', 3500, 'MS2563024098812', '2026-11-25', false),
  B('e3', 2000, 'OTP-UPI · 收不到短信申诉', '2026-11-20', false),
  B('e4', 20000, 'UPI 栏目 · 确认超时申诉', '2026-11-12', true),
  B('e5', 6500, 'BANK · 验证不通过申诉', '2026-11-06', true),
  S('e6', 4200, 'MS2563024071534', '2026-11-02', true),
  B('e7', 3000, 'UPI 栏目 · 确认超时申诉', '2026-10-28', true),
  B('e8', 15000, 'OTP-UPI · 验证不通过申诉', '2026-10-21', false),
  B('e9', 9800, 'UPI 栏目 · 确认超时申诉', '2026-10-15', true),
  B('e10', 1200, 'BANK · 收不到短信申诉', '2026-10-09', false),
  B('e11', 25000, 'UPI 栏目 · 确认超时申诉', '2026-10-02', true),
  B('e12', 7600, 'UPI 栏目 · 确认超时申诉', '2026-09-24', true),
]
