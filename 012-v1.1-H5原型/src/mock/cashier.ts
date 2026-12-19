// 021 收银台示意数据（同 Figma 021 画面）
export type Kind = 'otp' | 'bank' | 'usdt' | 'app' | 'upi'
export const AMOUNT = 16000
export const LEFT = 7 * 60 + 46 // 07:46
export const USDT_LEFT = 27 * 60 + 13 // 27:13
export const RECV_UPI = '********@phonepe'
export const USDT_ADDR = 'TNNn6RNp5egx4dpgT42sZ89bWaj6srfngY'
export const BANK_INFO = [
  { k: '收款人姓名', v: 'Nandakumar P S' },
  { k: '银行卡号', v: '50100412345678', b: true },
  { k: 'IFSC', v: 'HDFC0001234', b: true },
  { k: '银行名称', v: 'HDFC Bank' },
]
export const APP_INFO = [{ k: '收款人姓名', v: 'Rahul Kumar' }, { k: '账号', v: '**** **** 888888' }]
// ⑮-16c 银行卡单：多显示银行名称、IFSC
export const APP_CARD_INFO = [{ k: '收款人姓名', v: 'Rahul Kumar' }, { k: '账号', v: '50100412345678' }, { k: '银行名称', v: 'HDFC Bank' }, { k: 'IFSC', v: 'HDFC0001234' }]
export const WALLETS = [
  { id: 'mobikwik', name: 'MobiKwik' },
  { id: 'phonepe', name: 'PhonePe' },
  { id: 'paytm', name: 'Paytm' },
  { id: 'freecharge', name: 'Freecharge' },
  { id: 'airtel', name: 'Airtel' },
  { id: 'moneyview', name: 'Money View' },
  { id: 'slice', name: 'Slice' },
]
export const BANK_PHONE = [77604, '03208'] as const
export const SMS_PHONE = '98765 43210'

// 付款须知（直接展开）
export const NOTICES: Record<Kind, (string | [string, ...(string | number)[]])[]> = {
  otp: ['同一个付款链接不要重复付款，重复付的钱不会自动退回', '填完 UTR 后要连接 OTP，订单才能完成；连接时需要接收并填写短信验证码', '必须用上面选中的支付 APP 付款，金额和应付金额完全一致，否则订单会失败'],
  bank: ['同一笔订单不要重复转账，重复转的钱不会自动退回', '填完 UTR 后要连接 OTP，订单才能完成；连接时需要接收并填写短信验证码', '必须用上面的付款账户转账，金额和应付金额完全一致，否则订单会失败'],
  usdt: ['只能转 USDT，转其他币种资产找不回', '必须用 TRON（TRC20）网络转账，网络选错资产找不回', ['到账以实际转账为准，不少于 {n} USDT；低于 {n} 无法处理，也不能退款', 100, 100]],
  app: ['付款完成后点「我已支付」，等系统确认，不要重复付款'],
  upi: [],
}

// 买入详情「收款地址」（12-16 17:42）：[字段, 值, 可复制]
export const UPI_ADDR: [string, string, boolean?][] = [['收款地址', 'nandakumar@okhdfcbank', true]]
export const BANK_ADDR: [string, string, boolean?][] = [['收款地址', '50100412345678', true], ['IFSC', 'HDFC0001234', true], ['银行名称', 'HDFC Bank'], ['收款人姓名', 'Nandakumar P S']]

// 付完后的订单详情（⑮-17 / ⑮-18 / ⑮-19，样式沿用 005 订单详情）
export const ORDER_INFO = (channel: string, wallet: string, reward = 480) => [
  { k: '订单号', v: 'MS2563024152623', copy: true },
  { k: '买入通道', v: channel },
  { k: '收款方式', v: channel === 'BANK' ? '银行卡' : 'UPI' },
  ...(channel === 'BANK' ? BANK_ADDR : channel === 'APP 银行' ? ([['收款地址', 'Rahul Kumar · **** 888888']] as [string, string, boolean?][]) : UPI_ADDR).map(([k, v, copy]) => ({ k, v, copy })),
  { k: '付款账户', v: wallet },
  { k: 'UTR', v: '2023112700023', copy: true },
  { k: '交易奖励', v: `+${reward} ARB` },
  { k: '创建时间', v: '2026-11-29 13:40:12' },
  { k: '支付时间', v: '2026-11-29 13:44:50' },
]
