// 012 收款账户示意数据（Figma 012 ⑤-1 / ⑤-2 / ⑤-7）
// used：[类型, 时间, 排序权重]。today / yday / date / never / just
export type Used = { k: 'today' | 'yday' | 'date' | 'never' | 'just'; v?: string; d?: string; ts: number }
export interface AppAcc { bank: string; name: string; phone: string; used: Used; state: 'on' | 'lost' | 'changing' | 'off'; auto?: boolean; newPhone?: string; noGrant?: boolean; fresh?: boolean; expired?: boolean } // 12-17 19:02：noGrant = 银行开了强制授权、还没授权；fresh = 没过首次短信；expired = H5 预留的号码过了 24 小时
export interface OtpAcc { id: string; upi: string; bank: string; name: string; phone: string; ok: boolean; used: Used; busy?: number; ban?: boolean } // ban：12-11 #19 被禁用（跟线上 status 禁用）

export const APP_ACCS: AppAcc[] = [
  { bank: 'phonepe', name: 'PhonePe', phone: '+91 98****3210', used: { k: 'today', v: '14:32', ts: 9 }, state: 'on', auto: true },
  { bank: 'paytm', name: 'Paytm', phone: '+91 98****3210', used: { k: 'yday', v: '20:11', ts: 7 }, state: 'on', auto: false, noGrant: true },
  { bank: 'airtel', name: 'Airtel', phone: '+91 98****3210', used: { k: 'date', d: '12-06', v: '19:25', ts: 6 }, state: 'lost' },
  { bank: 'jio', name: 'Jio', phone: '+91 98****3210', used: { k: 'date', d: '12-05', v: '10:02', ts: 5 }, state: 'changing', newPhone: '+91 77329 92120' },
  { bank: 'mobikwik', name: 'MobiKwik', phone: '+91 90011 22334', used: { k: 'never', ts: 0 }, state: 'off' },
]

// busy = 进行中订单笔数（有就不能删）
export const OTP_ACCS: OtpAcc[] = [
  { id: 'o1', upi: 'rahul.k@ybl', bank: 'phonepe', name: 'PhonePe', phone: '+91 98****3210', ok: true, used: { k: 'today', v: '14:32', ts: 9 } },
  { id: 'o2', upi: '9876543210@paytm', bank: 'paytm', name: 'Paytm', phone: '+91 98****3210', ok: true, used: { k: 'today', v: '09:15', ts: 8 } },
  { id: 'o3', upi: '9876543210@ikwik', bank: 'mobikwik', name: 'MobiKwik', phone: '+91 98****3210', ok: true, used: { k: 'yday', v: '18:40', ts: 7 }, ban: true },
  { id: 'o4', upi: 'rahulkumar@ibl', bank: 'phonepe', name: 'PhonePe', phone: '+91 90011 22334', ok: false, used: { k: 'date', d: '12-03', v: '11:20', ts: 4 }, busy: 2 },
  { id: 'o5', upi: '9876543210@airtel', bank: 'airtel', name: 'Airtel', phone: '+91 98****3210', ok: false, used: { k: 'date', d: '11-28', v: '16:05', ts: 2 } },
]

// 17 家银行（12-22 H5-R2-05 加最后 3 家；图标和卡面是占位，等设计给正式素材）：品牌色渐变（左→右）、买入 / 卖出是否支持（后台按银行下发）；maint = 维护中，ios = iPhone 不支持，installed = 已经装好银行 APP，添加时跳过下载（演示）
export interface Bank { key: string; name: string; g: [string, string]; buy: boolean; sell: boolean; upi: string; maint?: boolean; ios?: boolean; installed?: boolean; app?: boolean; noWake?: boolean }
// noWake = 没有唤起链接，登录弹框只有「已登录，继续」。Airtel 拿到链接和安卓包名之前也按这个做（12-25），原型画的是拿到以后的样子
// app = 支持 APP 方式（后端按银行返回，线上同字段；这里是演示数据，以后台为准），没有的只能选短信验证
const APP_BANKS = ['airtel', 'paytm', 'freecharge', 'jio', 'mobikwik', 'phonepe', 'moneyview', 'paytmbiz', 'bharatpebiz']
export const BANK_LIST: Bank[] = [
  { key: 'airtel', name: 'Airtel', g: ['#FF4040', '#E00000'], buy: true, sell: true, upi: 'airtel' },
  { key: 'paytm', name: 'Paytm', g: ['#6FD0FA', '#38B5EB'], buy: true, sell: false, upi: 'paytm' },
  { key: 'freecharge', name: 'Freecharge', g: ['#FF9752', '#F56224'], buy: false, sell: true, upi: 'freecharge' },
  { key: 'jio', name: 'Jio', g: ['#F2BE75', '#E0A039'], buy: false, sell: true, upi: 'jio' },
  { key: 'mobikwik', name: 'MobiKwik', g: ['#2184DC', '#0242CF'], buy: true, sell: true, upi: 'ikwik', installed: true },
  { key: 'phonepe', name: 'PhonePe', g: ['#8937DC', '#52259F'], buy: true, sell: true, upi: 'ybl' },
  { key: 'supermoney', name: 'Super.money', g: ['#5B52FF', '#4A42DE'], buy: true, sell: true, upi: 'superyes' },
  { key: 'axis', name: 'BHIM Axis Pay', g: ['#C2306E', '#AE265F'], buy: true, sell: false, upi: 'axl' },
  { key: 'freo', name: 'Freo', g: ['#3A3A3A', '#212121'], buy: true, sell: true, upi: 'freo' },
  { key: 'slice', name: 'Slice', g: ['#E51BE9', '#C71ECA'], buy: false, sell: true, upi: 'sliceaxis', ios: true },
  { key: 'twid', name: 'Twid', g: ['#333333', '#171717'], buy: true, sell: true, upi: 'twid', maint: true },
  { key: 'pop', name: 'POP', g: ['#333333', '#171717'], buy: true, sell: true, upi: 'pop' },
  { key: 'moneyview', name: 'Money View', g: ['#0D7A52', '#144835'], buy: true, sell: false, upi: 'mvw' },
  { key: 'navi', name: 'Navi', g: ['#700095', '#3C0050'], buy: true, sell: true, upi: 'naviaxis' },
  { key: 'omnicard', name: 'OmniCard', g: ['#5C6470', '#3E454F'], buy: true, sell: true, upi: 'omni' },
  { key: 'paytmbiz', name: 'Paytm Business', g: ['#5C6470', '#3E454F'], buy: false, sell: true, upi: 'paytm', noWake: true },
  { key: 'bharatpebiz', name: 'BharatPe Business', g: ['#5C6470', '#3E454F'], buy: false, sell: true, upi: 'bharatpe', noWake: true },
]
BANK_LIST.forEach((b) => { b.app = APP_BANKS.includes(b.key) })
export const bankOf = (k: string) => BANK_LIST.find((b) => b.key === k) || BANK_LIST[5]

