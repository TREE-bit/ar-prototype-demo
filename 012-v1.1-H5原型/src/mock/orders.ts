// 005 我的订单示意数据（Figma 005 ④ / ④b / ④c）
// act：[按钮文案, variant, 去向]。12-17：除了「去支付」，去向都先进订单详情（「A|B」= 先进 A 再进 B），返回先到详情，再返回才到列表；chip：[提示色 gray/red/yellow, 图标, 文案]；to：点整行去的详情
export type Tx = [string, ...(string | number)[]]
export interface Row { amt: string; sub: Tx; tag: string; chip?: [string, string, string]; act?: [string, string, string]; to: string; cd?: number }
export interface HRow { tm: string; amt: string; sub: Tx; tag: string; to: string; appeal?: boolean; appealing?: boolean; voucher?: 1 | 2 }
export interface Day { key: string; label: Tx; n: number; rows: HRow[] }

export const BUY_TODO: Row[] = [
  { amt: '16,059', sub: ['OTP-UPI · {n}-{n} {n} 创建', 11, 29, '13:40'], tag: '待支付', cd: 272, act: ['去支付', 'primary', '/order/cashier?s=otp&amt=16059'], to: '/order/cashier?s=otp&amt=16059' },
  { amt: '8,200', sub: ['UPI 栏目 · {n}-{n} {n} 创建', 11, 29, '13:52'], tag: '确认超时', chip: ['gray', 'alert', '系统还没确认到账'], act: ['发起申诉', 'secondary', '/order/detail?s=g3&amt=8200|/order/appeal?amt=8200'], to: '/order/detail?s=g3&amt=8200' },
  { amt: '12,000', sub: ['OTP-UPI · {n}-{n} {n} 创建', 11, 29, '13:58'], tag: '确认中', chip: ['red', 'alert', 'OTP 已断连，重连后继续确认'], act: ['重连 OTP', 'primary', '/order/detail?s=g6c&amt=12000'], to: '/order/detail?s=g6&amt=12000' },
  // 12-16 16:55：付款账户是 APP 协议且断连 →「重连 APP」
  { amt: '6,800', sub: ['OTP-UPI · {n}-{n} {n} 创建', 11, 29, '14:01'], tag: '确认中', chip: ['red', 'alert', 'APP 已断连，重连后继续确认'], act: ['重连 APP', 'primary', '/order/detail?s=g6dApp&amt=6800'], to: '/order/detail?s=g6d&amt=6800' },
  { amt: '25,000', sub: ['UPI 栏目 · {n}-{n} {n} 创建', 11, 29, '14:05'], tag: '申诉中', chip: ['yellow', 'appeal', '客服处理中，可补充材料'], act: ['重新提交材料', 'secondary', '/order/detail?s=g4&amt=25000|/order/appeal?s=redo&amt=25000'], to: '/order/detail?s=g4&amt=25000' },
  { amt: '12,500', sub: ['UPI 栏目 · {n}-{n} {n} 创建', 11, 29, '14:20'], tag: '确认中', chip: ['gray', 'link', '可以用 OTP 自动确认到账'], act: ['OTP 确认到账', 'secondary', '/order/detail?s=g1c&amt=12500'], to: '/order/detail?s=g1&amt=12500' },
  // 12-16：没有操作的进行中订单也放这里，排最后、没有按钮
  { amt: '5,000', sub: ['BANK · {n}-{n} {n} 创建', 11, 29, '14:31'], tag: '确认中', to: '/order/detail?s=g5b&amt=5000' },
]
const H = (tm: string, amt: string, ch: string, no: string, tag: string, to: string, extra = ''): HRow => ({ tm, amt, tag, to: to.startsWith('/') ? to : `/order/detail?s=${to}&amt=${amt.replace(/,/g, '')}`, sub: extra ? [`${ch} · 订单号 …{id} · ${extra}`, no] : [`${ch} · 订单号 …{id}`, no] })
// 12-16 16:55：历史日期只有今天写「今天 · 」，不再写「昨天」，其他日期写「月-日 周几」
export const BUY_HIS: Day[] = [
  // 12-16：没结束的订单也列在历史里（时间倒序），只显示状态；待支付点了进收银台
  { key: '11-29', label: ['今天 · {n}-{n}', 11, 29], n: 11, rows: [
    H('14:31', '5,000', 'BANK', '152701', '确认中', 'g5b'), H('14:20', '12,500', 'UPI 栏目', '152699', '确认中', 'g1'), H('14:05', '25,000', 'UPI 栏目', '152696', '申诉中', 'g4'),
    H('14:01', '6,800', 'OTP-UPI', '152695', '确认中', 'g6d'), H('13:58', '12,000', 'OTP-UPI', '152694', '确认中', 'g6'), H('13:52', '8,200', 'UPI 栏目', '152692', '确认超时', 'g3'), H('13:40', '16,059', 'OTP-UPI', '152690', '待支付', '/order/cashier?s=otp&amt=16059'),
    { ...H('12:48', '10,000', 'UPI 栏目', '152688', '已完成', 'g7'), voucher: 1 }, { ...H('11:05', '3,500', 'UPI 栏目', '152671', '失败', 'g10'), appeal: true }, { ...H('10:20', '2,600', 'OTP-UPI', '152655', '失败', '/order/detail?s=g10ap&amt=2600&ch=OTP-UPI'), appealing: true }, { ...H('09:30', '20,000', 'BANK', '152640', '已完成', 'g7'), voucher: 2 }] },
  { key: '11-28', label: ['{n}-{n} 周六', 11, 28], n: 4, rows: [H('21:16', '6,000', 'UPI', '151903', '已完成', 'g7'), { ...H('18:42', '15,000', 'UPI 栏目', '151877', '失败', 'g10'), appeal: true }, H('15:10', '2,000', 'BANK', '151820', '取消', 'g9'), H('10:03', '9,800', 'UPI', '151766', '已完成', 'g7')] },
  { key: '11-27', label: ['{n}-{n} 周五', 11, 27], n: 6, rows: [H('22:31', '4,000', 'UPI', '151702', '已完成', 'g7'), H('20:05', '7,500', 'BANK', '151688', '已完成', 'g7'), H('17:40', '1,200', 'UPI', '151650', '支付超时', 'g8'), H('14:12', '30,000', 'UPI', '151612', '已完成', 'g7'), H('11:08', '2,500', 'BANK', '151590', '取消', 'g9'), H('09:15', '5,000', 'UPI', '151577', '已完成', 'g7')] },
  { key: '11-26', label: ['{n}-{n} 周四', 11, 26], n: 2, rows: [H('19:22', '8,000', 'UPI', '151520', '已完成', 'g7'), H('10:47', '3,000', 'UPI', '151498', '已完成', 'g7')] },
]

const SS = (sell: string, no: string, tm: string): Tx => ['卖单 {n} · 子单 …{id} · {n}', sell, no, tm]
export const SELL_TODO: Row[] = [
  { amt: '8,000', sub: SS('16,000', '152619', '10:15'), tag: '失败', chip: ['gray', 'snow', '已冻结，OTP 验证收款手机后解冻'], act: ['OTP 解冻', 'primary', 'unfreeze'], to: '/order/sub?s=h7' },
  { amt: '5,000', sub: SS('16,000', '152602', '10:40'), tag: '失败', chip: ['gray', 'snow', '已冻结，需要客服核实后解冻'], act: ['联系客服', 'secondary', '/helpCenter'], to: '/order/sub?s=h7b' },
  { amt: '3,000', sub: SS('8,500', '152630', '11:52'), tag: '确认超时', chip: ['red', 'link', 'OTP 协议已断连，重连后系统继续确认'], act: ['重连 OTP', 'primary', 'reOtp'], to: '/order/sub?s=h5' },
  { amt: '2,000', sub: SS('12,000', '152634', '12:05'), tag: '确认超时', chip: ['red', 'smartphone', 'APP 协议已断连，去银行 APP 登录后继续确认'], act: ['重连 APP', 'primary', 'reApp'], to: '/order/sub?s=h3b' },
]
export const SELL_ING: Row[] = [
  { amt: '6,000', sub: SS('20,000', '152611', '11:25'), tag: '申诉中', to: '/order/sub?s=h6' },
  { amt: '5,000', sub: SS('20,000', '152612', '11:30'), tag: '确认中', to: '/order/sub?s=h2' },
  { amt: '4,500', sub: SS('8,500', '152633', '11:48'), tag: '确认超时', to: '/order/sub?s=h4' },
  { amt: '6,000', sub: SS('36,200', '152615', '14:58'), tag: '确认中', to: '/order/sub?s=h2' },
  { amt: '8,000', sub: SS('36,200', '152620', '15:03'), tag: '待支付', to: '/order/sub?s=h1' },
]
const SH = (tm: string, amt: string, sell: string, no: string, tag: string, to: string): HRow => ({ tm, amt, tag, to, sub: no ? ['卖单 {n} · 子单 …{id}', sell, no] : ['卖单 {n} · 已退回卖单', sell] })
export const SELL_HIS: Day[] = [
  { key: '11-29', label: ['今天 · {n}-{n}', 11, 29], n: 4, rows: [SH('09:42', '10,000', '30,000', '152590', '已完成', 'h8'), SH('09:10', '4,000', '10,000', '', '支付超时', 'h9'), SH('08:30', '6,000', '10,000', '152577', '失败', 'h11'), SH('07:45', '20,000', '30,000', '152571', '已完成', 'h8')] },
  { key: '11-28', label: ['{n}-{n} 周六', 11, 28], n: 7, rows: [SH('22:10', '5,000', '20,000', '151980', '已完成', 'h8'), SH('20:44', '3,000', '20,000', '151962', '已完成', 'h8'), SH('18:20', '2,000', '8,000', '', '取消', 'h10'), SH('16:05', '6,000', '20,000', '151933', '已完成', 'h8'), SH('13:31', '1,500', '8,000', '', '支付超时', 'h9'), SH('11:02', '4,500', '8,000', '151901', '已完成', 'h8'), SH('09:18', '6,000', '20,000', '151877', '已完成', 'h8')] },
  { key: '11-27', label: ['{n}-{n} 周五', 11, 27], n: 3, rows: [SH('21:00', '8,000', '16,000', '151810', '已完成', 'h8'), SH('15:22', '8,000', '16,000', '151795', '已完成', 'h8'), SH('10:40', '2,000', '5,000', '', '支付超时', 'h9')] },
]
