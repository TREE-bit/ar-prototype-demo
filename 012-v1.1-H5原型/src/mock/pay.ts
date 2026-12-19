// 024 扫码转账示意数据（最小数量 / 单笔上限 / 手续费由后台下发，12-09 定；转账单号格式待后端确认）
// 「收款地址」= 钱包代币的收款转账地址（AR 开头），不是会员 UID
// 12-16（K2-361）：用 USDT 买到的 ARB 不能转出，「可用余额」显示扣掉以后的数
const USDT_ARB = 9100
export const BAL = 36224.26 - USDT_ARB // 27,124.26
export const MAX_OUT = 27100 // 可转的整数部分（同卖出「最多可卖」的取法，示意）
export const LIMIT = { min: 100, max: 50000, fee: 0 } // 最少 / 单次最多 / 手续费：后台下发，示意
export const PEER = { name: 'Rahul K', id: 'AR35thxK2mQ9vLw8eR7tN53k' }
// 12-15：外部商户 AR_PAY 代收订单（同线上：按地址查到订单，金额由订单定）
export const ORDER = { merchant: 'Lucky Win', no: 'MR32324850012', amount: 1000, addr: 'AR88LuckyWin32324850012' } // addr：输入 / 扫到这个地址会查到订单（原型：AR88 开头都当订单）
export const ME = { name: 'Arjun S', id: 'AR7Kd2Xa9fT4hB6nW3cE5pQ81Lm' }
export const short = (id: string) => `${id.slice(0, 6)}…${id.slice(-8)}`
export const TX = { no: 'TR2612091530001', at: '2026-12-09 15:30:12' }
