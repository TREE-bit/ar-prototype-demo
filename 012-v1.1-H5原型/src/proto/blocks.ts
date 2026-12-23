// 12-11 统一拦截 / 提醒弹框（I #11）：key = 原型状态名（?s=），各页 BlockHost 共用。
// 文案沿用线上意思（DisablePopup / RestrictionPopup / UseRealPopup / OrderPopup），按 v1.1 口吻改写。
// 动作：'close' 关闭；'cs' 打开 LiveChat；'/路由' 跳页
export interface Block {
  title: string; desc: string; args?: (string | number)[]; icon?: string; tone?: 'danger' | 'brand'
  big?: string; btn?: string; btnVariant?: 'primary' | 'danger'; link?: string; wait?: number
  act1?: string; act2?: string; figma: string
}
export const BLOCKS: Record<string, Block> = {
  // 001 首页（点买入 / 卖出）
  creditLow: { title: '信用分过低', desc: '你的信用分过低，暂时不能使用这个功能，请联系客服', tone: 'danger', btn: '联系客服', link: '我知道了', act1: 'cs', figma: '17-79221' },
  funcBan: { title: '功能禁用', desc: '你的这个功能已被管理员禁用。如需协助，请联系客服', icon: 'lock', tone: 'danger', btn: '联系客服', link: '我知道了', act1: 'cs', figma: '17-79303' },
  // 001 / 005：点自动买入的订单（12-22 R09，同线上「自动订单，请勿操作」）
  autoBuy: { title: '自动买入的订单', desc: '系统会自动处理这笔订单，请不要操作', icon: 'info', btn: '我知道了', figma: '40-14443' },
  // 002 买入
  buyLimit: { title: '买入功能受限', desc: '你的订单取消或失败次数较多，暂时不能继续买入。如有疑问，请联系客服', tone: 'danger', big: '05:59:59', btn: '联系客服', link: '我知道了', act1: 'cs', figma: '17-93331' },
  buyBan: { title: '买入功能被禁用', desc: '你的买入权限被平台禁用。如有疑问，请联系客服', icon: 'lock', tone: 'danger', btn: '联系客服', link: '我知道了', act1: 'cs', figma: '17-93377' },
  buyRisk: { title: '交易风控', desc: '这笔订单触发了交易风控，不能交易，请换一笔订单', icon: 'shield', tone: 'danger', btn: '我知道了', figma: '17-93422' },
  // 002 买入 · 12-11 二次确认 #5（K-Q04）
  buyKyc: { title: '请先完成实名认证', desc: '完成实名后才能买入，一般几分钟出结果', icon: 'idcard', btn: '去实名认证', link: '稍后再说', act1: '/main/verified', figma: '17-93466' },
  // 003 卖出
  sellBan: { title: '卖出功能被禁用', desc: '你的卖出功能已被管理员禁用。如需协助，请联系客服', icon: 'lock', tone: 'danger', btn: '联系客服', link: '我知道了', act1: 'cs', figma: '17-104834' },
  fundLimit: { title: '资金使用限制', desc: '你买入的 ₹ {n} 被平台冻结，需要向商户充值后重新提现才能卖出', args: ['8,000'], tone: 'danger', btn: '去商户充值', link: '我知道了', act1: 'merchant', figma: '17-104888' },
  needEmail: { title: '先绑定邮箱', desc: '绑定邮箱后才能卖出，邮箱用来接收订单最新进度', icon: 'mail', btn: '去绑定', link: '稍后再说', act1: '/main/bindemail', figma: '17-104942' },
  upiBan: { title: 'UPI 被禁用', desc: '{upi} 被系统标记为收款异常地址，暂时不能用它收款', args: ['rahul.k@ybl'], icon: 'x-circle', tone: 'danger', btn: '解除禁用', link: '换一个收款账户', act1: '/sell/upiBan', act2: 'acc', figma: '17-104996' },
  split2: { title: '注意', desc: '为了加快匹配，系统已把你的卖单拆成 {n} 笔', args: [2], icon: 'info', btn: '我知道了', wait: 3, act1: '/order?s=sell', figma: '17-105050' },
  // 003 卖出 · 12-11 二次确认 #6（K-Q15、G #3）
  sellRisk: { title: '注意收款账户风险', desc: '{upi} 是手机号格式的 UPI，容易被冒用收款。建议换成字母数字 UPI ID 再卖出', args: ['98****1234@paytm'], tone: 'danger', btn: '继续卖出', link: '换一个收款账户', act1: 'riskGo', act2: 'acc', figma: '17-105102' },
  sellRecvMax: { title: '今天收款次数已满', desc: '{upi} 今天的收款次数已达上限，请明天再用，或换一个收款账户', args: ['98****1234@paytm'], tone: 'danger', btn: '换一个收款账户', link: '我知道了', act1: 'acc', figma: '17-105156' },
  // 007 实名 · 12-11 二次确认 #16
  kycTomorrow: { title: '今天认证失败次数已满', desc: '请明天再试，或联系客服人工认证', tone: 'danger', btn: '联系客服', link: '我知道了', act1: 'cs', figma: '17-163378' },
  // 023 USDT：12-17 查后端 UsdtBuyServiceImpl，下单只拦「有没完成的 USDT 订单」（1027）；不查实名（1075）、没有取消 / 失败次数的倒计时限制（1008）
  usdtPending: { title: '订单还没完成', desc: '你还有一笔没完成的买入订单，请先完成', icon: 'hourglass', btn: '去支付', link: '我知道了', act1: '/order/cashier?s=usdt', figma: '17-219745' },
  // 12-22：待支付 →「去支付」进收银台；其他状态（确认中、人工审核等）→「查看订单」进详情
  usdtPendingView: { title: '订单还没完成', desc: '你还有一笔买入订单在处理中，有结果后才能再下单', icon: 'hourglass', btn: '查看订单', link: '我知道了', act1: '/usdt/detail?s=u4', figma: '32-67834' },
}
