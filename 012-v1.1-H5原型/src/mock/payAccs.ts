// 付款账户（买入 / 抢单 / 申诉 / 收银台更换共用的弹层）。共 32 个：APP 14 个、OTP 18 个，用来演示「最多先展示 10 个，点展开全部」
import { accs, type Acc } from './sell'
const by = (id: string) => accs.find((a) => a.id === id)!
const mk = (proto: 'APP' | 'OTP', rows: string[]): Acc[] => rows.map((r, i) => { const [upi, bank] = r.split(' '); return { id: `${proto[0].toLowerCase()}x${i}`, upi, bank, proto, ok: true } as Acc })
export const payAccs: Acc[] = [
  by('a1'), by('a2'), by('a3'),
  by('a8'), // 断连的 APP 账户，演示「去银行 APP 登录」
  by('a4'), by('a5'), by('a6'), by('a7'), by('a9'), by('a10'), by('a11'),
  ...mk('APP', ['90****3312@paytm paytm', 'neha.r@ybl phonepe', 'vikram.s@jio jio', '70****8845@ybl phonepe', 'anil.p@paytm paytm', '81****2290@jio jio', 'sunita.d@ybl phonepe', 'deepak.m@paytm paytm', '95****6071@ybl phonepe', 'pooja.n@jio jio', '88****1907@paytm paytm']),
  ...mk('OTP', ['98****4410@ikwik mobikwik', '91****7723@navi navi', 'meena.v@ybl phonepe', '73****5508@paytm paytm', 'arjun.b@navi navi', '96****3184@ikwik mobikwik', 'ravi.t@jio jio', '84****9926@ybl phonepe', 'kavya.l@paytm paytm', '79****4467@jio jio']),
]
