// 12-11 统一拦截 / 提醒弹框（I #11）：key = 原型状态名（?s=），各页 BlockHost 共用。
// 文案沿用线上意思（DisablePopup / RestrictionPopup / UseRealPopup / OrderPopup / 首页余额退回），按 v1.1 口吻改写。
// 动作：'close' 关闭；'cs' 打开 LiveChat；'/路由' 跳页
export interface Block {
  title: string; desc: string; args?: (string | number)[]; icon?: string; tone?: 'danger' | 'brand'
  big?: string; btn?: string; btnVariant?: 'primary' | 'danger'; link?: string; wait?: number
  act1?: string; act2?: string; figma: string
}
export const BLOCKS: Record<string, Block> = {
  // 001 首页（点买入 / 卖出、进首页）
  creditLow: { title: '信用分过低', desc: '你的信用分过低，暂时不能使用这个功能，请联系客服', tone: 'danger', btn: '联系客服', link: '我知道了', act1: 'cs', figma: '880-12825' },
  funcBan: { title: '功能禁用', desc: '你的这个功能已被管理员禁用。如需协助，请联系客服', icon: 'lock', tone: 'danger', btn: '联系客服', link: '我知道了', act1: 'cs', figma: '880-12929' },
  cashBack: { title: '你的余额已原路退回', desc: '你的账号余额已退回到最初充值的商户账号，请及时查收', icon: 'g-wallet', btn: '知道了', wait: 3, link: '联系客服', act2: 'cs', figma: '880-13030' },
  // 002 买入
  buyLimit: { title: '买入功能受限', desc: '你的订单取消或失败次数较多，暂时不能继续买入。如有疑问，请联系客服', tone: 'danger', big: '05:59:59', btn: '联系客服', link: '我知道了', act1: 'cs', figma: '880-1703' },
  buyBan: { title: '买入功能被禁用', desc: '你的买入权限被平台禁用。如有疑问，请联系客服', icon: 'lock', tone: 'danger', btn: '联系客服', link: '我知道了', act1: 'cs', figma: '880-1772' },
  buyRisk: { title: '交易风控', desc: '这笔订单触发了交易风控，不能交易，请换一笔订单', icon: 'shield', tone: 'danger', btn: '我知道了', figma: '880-1837' },
  // 002 买入 · 12-11 二次确认 #5（K-Q04）
  buyKyc: { title: '请先完成实名认证', desc: '完成实名后才能买入，一般几分钟出结果', icon: 'idcard', btn: '去实名认证', link: '稍后再说', act1: '/main/verified', figma: '905-30145' },
  // 003 卖出
  sellBan: { title: '卖出功能被禁用', desc: '你的卖出功能已被管理员禁用。如需协助，请联系客服', icon: 'lock', tone: 'danger', btn: '联系客服', link: '我知道了', act1: 'cs', figma: '880-7088' },
  fundLimit: { title: '资金使用限制', desc: '你买入的 ₹ {n} 被平台冻结，需要向商户充值后重新提现才能卖出', args: ['8,000'], tone: 'danger', btn: '去商户充值', link: '我知道了', act1: 'merchant', figma: '880-7143' },
  needEmail: { title: '先绑定邮箱', desc: '绑定邮箱后才能卖出，邮箱用来接收订单最新进度', icon: 'mail', btn: '去绑定', link: '稍后再说', act1: '/main/bindemail', figma: '880-7201' },
  upiBan: { title: 'UPI 被禁用', desc: '{upi} 被系统标记为收款异常地址，暂时不能用它收款', args: ['rahul.k@ybl'], icon: 'x-circle', tone: 'danger', btn: '解除禁用', link: '换一个收款账户', act1: '/sell/upiBan', act2: 'acc', figma: '880-7259' },
  split2: { title: '注意', desc: '为了加快匹配，系统已把你的卖单拆成 {n} 笔', args: [2], icon: 'info', btn: '我知道了', wait: 3, act1: '/order?s=sell', figma: '880-7317' },
  // 003 卖出 · 12-11 二次确认 #6（K-Q15、G #3）
  sellRisk: { title: '注意收款账户风险', desc: '{upi} 是手机号格式的 UPI，容易被冒用收款。建议换成字母数字 UPI ID 再卖出', args: ['98****1234@paytm'], tone: 'danger', btn: '继续卖出', link: '换一个收款账户', act1: 'riskGo', act2: 'acc', figma: '905-17107' },
  sellRecvMax: { title: '今天收款次数已满', desc: '{upi} 今天的收款次数已达上限，请明天再用，或换一个收款账户', args: ['98****1234@paytm'], tone: 'danger', btn: '换一个收款账户', link: '我知道了', act1: 'acc', figma: '905-17313' },
  // 007 实名 · 12-11 二次确认 #16
  kycTomorrow: { title: '今天认证失败次数已满', desc: '请明天再试，或联系客服人工认证', tone: 'danger', btn: '联系客服', link: '我知道了', act1: 'cs', figma: '905-31010' },
  // 023 USDT：12-17 查后端 UsdtBuyServiceImpl，下单只拦「有没完成的 USDT 订单」（1027）；不查实名（1075）、没有取消 / 失败次数的倒计时限制（1008）
  usdtPending: { title: '订单还没完成', desc: '你还有一笔没完成的买入订单，请先完成', icon: 'hourglass', btn: '去完成', link: '我知道了', act1: '/order/cashier?s=usdt', figma: '880-8925' },
}
