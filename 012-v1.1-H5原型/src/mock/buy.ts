// 002 买入示意数据（同 Figma 002 画面）
export const channels = [
  { k: 'UPI', sub: '+5%', rate: 0.05 },
  { k: 'OTP-UPI', sub: '+3%', rate: 0.03 },
  { k: 'Bank', sub: '+2%', rate: 0.02 },
  { k: 'USDT', sub: '1:91', rate: 0 },
]
// OTP-UPI / Bank：整笔购买（12-12 T18：v1.1 不做「奖励高」标签，已去掉 hot）
export const orders = [
  { id: 'm1', amount: 126000 },
  { id: 'm2', amount: 36510 },
  { id: 'm3', amount: 25000 },
  { id: 'm4', amount: 16050 },
  { id: 'm5', amount: 5680 },
  { id: 'm6', amount: 970 },
]
// UPI 栏目（内部单）：金额都是整百；可部分买入，有最少买。whole = 剩下的不能再拆，只能整单买入，点「买入」直接进收银台（12-16 晚）
export const upiOrders = [
  { id: 'u1', amount: 876200, min: 10000 },
  { id: 'u2', amount: 253700, min: 5000 },
  { id: 'u3', amount: 82400, min: 5000 },
  { id: 'u4', amount: 36500, min: 1000 },
  { id: 'u5', amount: 16000, min: 5000 },
  { id: 'u6', amount: 5700, min: 1000 },
  { id: 'u7', amount: 2000, min: 2000, whole: true },
  { id: 'u8', amount: 800, min: 800, whole: true },
]
// 按区间
export const ranges = [
  { label: '₹ 100 – 2,000', hot: true, reward: '+3–60', count: 23 },
  { label: '₹ 2,000 – 10,000', reward: '+60–300', count: 18 },
  { label: '₹ 10,000 – 50,000', reward: '+300–1,500', count: 9 },
  { label: '₹ 50,000 以上', reward: '', count: 0 },
]
export const upiBanks: [string, string][] = [
  ['phonepe', 'PhonePe'], ['paytm', 'Paytm'], ['jio', 'Jio'], ['navi', 'Navi'], ['mobikwik', 'MobiKwik'], ['freecharge', 'Freecharge'], ['axis', 'BHIM Axis Pay'],
  ['supermoney', 'Super.money'], ['slice', 'Slice'], ['freo', 'Freo'], ['moneyview', 'Money View'], ['airtel', 'Airtel'], ['pop', 'POP'], ['twid', 'Twid'],
]
