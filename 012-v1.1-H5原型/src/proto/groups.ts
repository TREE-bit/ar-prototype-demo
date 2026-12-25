// 控制台的分类：导航按业务模块分，页面里的状态按「主流程 / 弹层 / 拦截」等分组。
// 只影响评审页和「状态」面板怎么摆，不影响原型本身。状态内容还是在 registry.ts 里改；
// 新加的状态没写进这里时，会自动出现在该页最后的「其他」组，不会丢。
import { PAGES, type ProtoPage, type ProtoState } from './registry'

/** tone：main 主画面 / step 流程 / sheet 弹层 / done 结果 / warn 拦截和异常 / empty 空状态 */
export type Tone = 'main' | 'step' | 'sheet' | 'done' | 'warn' | 'empty'
type G = [name: string, tone: Tone, keys: string]

export const MODULES: { name: string; pages: string[] }[] = [
  { name: '交易', pages: ['001', '002', '022', '021', '003', '023', '024'] },
  { name: '订单与账变', pages: ['005', '015', '014'] },
  { name: '权益与团队', pages: ['006', '010', '017'] },
  { name: '我的与账户', pages: ['004', '007', '008', '009', '012', '013', '016'] },
  { name: '消息与帮助', pages: ['011', '018', '019', '020'] },
  { name: '登录注册', pages: ['025'] },
]
export const childrenOf = (no: string) => PAGES.filter((p) => p.no.startsWith(no + '-'))
export const parentNo = (no: string) => no.slice(0, 3)

const GROUPS: Record<string, G[]> = {
  '001': [
    ['首页', 'main', 'buy noGrab empty'],
    ['智能抢单', 'step', 'grab grabCustom grabMore'],
    ['选付款账户', 'step', 'grabPay grabAll grabNone'],
    ['选了没登录的 APP 账户', 'step', 'payLogin payLoginNo payLoginFail payNoInstall payLoginOk'],
    ['进首页自动弹出', 'sheet', 'notice unfinished autoRe firstGuide'],
    ['拦截', 'warn', 'creditLow funcBan autoBuy'],
  ],
  '002': [
    ['按订单买入（OTP-UPI / BANK）', 'main', 'order filter noGrab empty banks'],
    ['点「买入」选付款账户', 'step', 'buyPay payOff payIphone payNoApp payOtpLimit'],
    ['智能抢单', 'step', 'grab grabCustom grabMore payAcc'],
    ['选了没登录的 APP 账户', 'step', 'payLogin payLoginNo payLoginFail payNoInstall'],
    ['按区间', 'main', 'range rangeFail rangeOnly'],
    ['UPI 栏目（内部单）', 'main', 'upi upiInput upiLow'],
    ['拦截', 'warn', 'sold limit levelLock buyKyc buyLimit buyBan buyRisk unfinished'],
  ],
  '003': [
    ['卖出页', 'main', 'default noOrders cardLock autoTrade'],
    ['点「确认卖出」后的流程', 'step', 'notice noticeOk split splitVip split2'],
    ['选择收款账户', 'sheet', 'switchAcc search accAll accIphone'],
    ['确认卖出时账户断连 → 连接', 'step', 'otp otpErr otpExpired otpPass appLogin appLoginNo appLoginFail appLoginInstall'],
    ['新账户第一次卖出 → 短信', 'step', 'firstSms firstSmsSendFail firstSmsErr firstSmsExp'],
    ['卖单重连 OTP', 'step', 'autoRe reOtp reOtp2 reOtp3 reOtpSendFail reOtpErr reOtpExp reOtpVerFail'],
    ['卖单重连 APP', 'step', 'reApp reAppNo reAppFail reAppInstall reAppIphone'],
    ['重新卖出', 'step', 'resell resellApp'],
    ['输入和条件不满足', 'warn', 'over overLimit orderMax noPin noAcc needEmail'],
    ['拦截', 'warn', 'sellBan fundLimit upiBan sellRisk sellRecvMax'],
  ],
  '003-1': [
    ['进行中的母单', 'main', 'new matching timeout timeoutEnd autoRe'],
    ['撤单 / 重新卖出', 'step', 'timeoutCancel cancelLimit resell resellAppNo resellAppFail resellAppInstall resellOtp resellOtpSendFail resellOtpErr resellOtpExp resellOtpVerFail'],
    ['已结束的母单', 'done', 'endedDone endedFrozen endedFrozenOk endedFail'],
  ],
  '004': [
    ['不同会员看到的', 'main', 'new pin pinOpen v3 nick vip quick'],
    ['弹层', 'sheet', 'lang langTest pwa logout logoutM unfinished'],
  ],
  '005': [
    ['我买入的', 'main', 'buy buyYday buyEmpty'],
    ['我卖出的', 'main', 'sell sellMore sellEmpty'],
    ['卖单重连收款账户', 'step', 'autoRe resell resellApp reOtp reOtpSendFail reOtpErr reOtpExp reOtpVerFail'],
    ['我卖出的 · 重连 APP', 'step', 'reApp reAppNo reAppFail reAppInstall'],
    ['筛选和弹层', 'sheet', 'status date sellStatus unfinished'],
  ],
  '005-1': [
    ['进行中 · UPI 栏目', 'main', 'g1 g1c g1d g1dNo g2 g3'],
    ['进行中 · OTP-UPI / BANK', 'main', 'g5 g5b g6 g6c g6cSendFail g6cErr g6cExp g6cVerFail g6d g6dApp g6dAppNo g6dAppFail g6dAppInstall g11'],
    ['申诉中', 'step', 'g4c g4 g4b'],
    ['已结束', 'done', 'g7 g8 g9 g10c'],
  ],
  '005-1b': [
    ['填写和提交', 'step', 'new filled full needShot redo'],
    ['提交后连接付款账户（UPI 栏目）', 'step', 'connect connectNone connectOtp connectOther connectOtherOk'],
    ['从收银台进来（OTP-UPI / BANK）', 'main', 'otpNoSms otpFail'],
  ],
  '005-2': [
    ['进行中', 'main', 'h1 h2 h3 h3SendFail h3Err h3Exp h3VerFail h3b h3bApp h3bAppNo h3bAppFail h3bAppInstall h4 h5 h6'],
    ['失败并冻结', 'warn', 'h7 h7c h7d h7dApp h7dOtp h7dNo h7dAppNo h7dAppFail h7dAppInstall h7k h7b h12 h12b h12c h12d'],
    ['已结束', 'done', 'h8 h9 h10 h11'],
  ],
  '006': [
    ['任务和奖励', 'main', 'claim claimed claimPart claimMiss done'],
    ['不同会员看到的', 'main', 'lv0 lv8 quick'],
    ['VIP 栏目', 'main', 'vipLock vipApply noKyc isVip'],
    ['邀请', 'sheet', 'invite inviteImg inviteLink inviteApp'],
    ['进页面自动弹出', 'sheet', 'unfinished'],
  ],
  '006-4': [['奖励记录', 'main', 'list ranged empty'], ['筛选弹层', 'sheet', 'type range']],
  '007': [
    ['第 1 步 · 证件', 'step', 's1 s1Err upload'],
    ['第 2 步 · 自拍', 'step', 's2 s2Done'],
    ['第 3 步 · 人脸视频', 'step', 's3 s3Rec s3Done confirm'],
    ['通过', 'done', 'success successFirst successAll done'],
    ['没通过', 'warn', 'fail failMany failAgain kycTomorrow'],
  ],
  '008-2': [['重置流程', 'step', 'fill pwd done'], ['填错', 'warn', 'smsErr']],
  '009': [
    ['第一次设置', 'step', 'set setFilled setOk'],
    ['修改', 'step', 'change changeOk'],
    ['忘记密码', 'step', 'forgot forgotOk'],
    ['填错和锁定', 'warn', 'mismatch smsErr wrong same locked'],
  ],
  '010': [['成员列表', 'main', 'l1 open l2 empty'], ['搜索', 'main', 'search searchNone'], ['弹层', 'sheet', 'sort invite']],
  '012': [
    ['账户列表', 'main', 'app otp appIphone offExpired empty'],
    ['搜索和筛选', 'sheet', 'filter otpNone'],
    ['添加成功', 'done', 'addOk addOkApp cardOk'],
    ['断开 → 重连 OTP', 'step', 'reOtp reOtpPass reOtpSendFail reOtpErr reOtpExp reOtpVerFail'],
    ['断开 → 重连 APP', 'step', 'reApp reAppSelf reAppNo reAppFail reAppWeb reAppInstall'],
    ['更换账号', 'step', 'change changeSame changeUsed changeBusy'],
    ['开自动交易', 'step', 'autoGrant autoGrantNo autoPin autoSms'],
    ['从卖出页进来选账户', 'main', 'pickApp pickOtp'],
    ['账户被禁用', 'warn', 'otpBan'],
  ],
  '012-2': [
    ['选银行和方式', 'step', 'bank method methodBound methodOtp methodIphone'],
    ['短信方式', 'step', 'pin sms smsPass smsUsed smsUpiUsed smsNoUpi'],
    ['APP 方式 · 钱包 APP', 'step', 'appPin download downloadPerm downloadFail downloadBad addApp addAppNo addAppUsed addAppInstall'],
    ['APP 方式 · H5', 'step', 'appPhone appPhoneUsed appPhoneBan appGo appGoOpen appGoNo appGoFail appGoWeb'],
    ['不能添加', 'warn', 'maint iphone noFlow noFlowFc'],
  ],
  '013': [
    ['绑定', 'step', 'bind bindSent bound'],
    ['更换', 'step', 'changeOld change changeFilled changeOk'],
    ['填错', 'warn', 'bindTaken bindCodeErr changeOldErr changeSame changeTaken'],
  ],
  '014': [['记录', 'main', 'all filtered frozen empty'], ['筛选弹层', 'sheet', 'type date']],
  '015': [
    ['申诉列表', 'main', 'all noAcc buy sell endedOnly empty'],
    ['重连付款账户', 'step', 'reOtp reOtpSendFail reOtpErr reOtpExp reOtpVerFail reApp reAppNo reAppFail reAppInstall'],
    ['提示和推送', 'done', 'submitted push'],
  ],
  '016': [['关联列表', 'main', 'list log empty'], ['取消关联', 'step', 'pin done'], ['推送', 'sheet', 'push']],
  '017': [['奖励卡', 'main', 'usable used expired empty'], ['弹层', 'sheet', 'rules']],
  '018': [['公告', 'main', 'notice noticeDetail empty'], ['活动', 'main', 'activity activityDetail activityEmpty']],
  '019': [
    ['已登录', 'main', 'home homeNone'],
    ['提交工单', 'step', 'order form formRe done'],
    ['工单进度', 'main', 'progress progressEmpty push'],
    ['没登录', 'main', 'guest guestForm query'],
  ],
  '021': [
    ['OTP-UPI', 'main', 'otp otpNoAcc otpSent otpFilled otpPass otpLinked otpLinkedOff otpWallet otpLock otpVoucher'],
    ['BANK', 'main', 'bank bankFilled bankFail'],
    ['USDT', 'main', 'usdt usdtCopied'],
    ['APP 银行', 'main', 'app appNoCd appCard appUtrReq appIphone'],
    ['APP 银行 · 打不开或没登录', 'step', 'appWakeFail appWakeWeb appLogin appLoginNo appLoginNoPhone appLoginFail appLoginInstall'],
    ['买入 UPI（内部商户）', 'main', 'upi upiOpened upiCopied'],
    ['付完之后', 'done', 'appConfirm appSuccess appFail'],
    ['提醒弹框', 'sheet', 'otpNotice otpRemind'],
    ['申诉', 'step', 'appealNoSms appealFail'],
    ['取消订单', 'step', 'cancelAsk cancel cancelHuman'],
    ['异常', 'warn', 'expired appExpired otpUtrShort loadFail'],
  ],
  '022': [['匹配流程', 'step', 'matching matched noMatch'], ['取消', 'step', 'cancelAsk cancelBusy cancelOrder']],
  '023': [['填写和选网络', 'step', 'empty filled net netSwitch netMin netMaint netAllMaint'], ['输入超出范围', 'warn', 'low high'], ['拦截', 'warn', 'usdtPending usdtPendingView']],
  '023-3': [['进行中', 'main', 'u4 u9'], ['已结束', 'done', 'u5 u6 u8']],
  '024-2': [['付商户订单', 'main', 'order'], ['验证', 'step', 'pin sms'], ['填错', 'warn', 'wrong smsErr']],
  '024-4': [['H5 · 点扫码进来', 'main', 'h5 h5Bad'], ['APP · 从扫一扫进来', 'main', 'order empty notFound member']],
  '025': [['登录', 'main', 'login logout'], ['弹层', 'sheet', 'lang'], ['填错', 'warn', 'wrong']],
  '025-2': [['注册', 'main', 'reg regOff invite'], ['填错', 'warn', 'noAgree codeErr']],
  '025-3': [['忘记密码', 'step', 'otp done'], ['填错', 'warn', 'otpErr']],
}

export interface StateView { key: string; code: string; title: string; isNew: boolean; noFigma: string; figma?: string; raw: string }
const CODE = /^(?:\d{3} )?([①-⑳][a-z]{0,2}(?:-(?:\d+[a-z]?|空))?)(?=\s)\s*/
const META = /\d{2}-\d{2}|#\d+|PRD|归档|作废|样式同/
const NOFIG = /没单独画|同一张图|只在原型里/
/** 把登记表里的长标题拆成：编号 / 干净的标题 / 是否 12-22 新改（标「新」） / 没有单独设计稿的说明。原文放在悬停提示里 */
export function viewState(s: ProtoState): StateView {
  let t = s.label, noFigma = s.figma ? '' : 'Figma 没有单独画这个状态'
  const code = t.match(CODE)?.[1] || ''
  t = t.replace(CODE, '')
  t = t.replace(/（([^（）]*)）/g, (m, x: string) => {
    if (NOFIG.test(x)) { noFigma = x; return '' }
    if (!META.test(x)) return m
    const keep = x.split('，').filter((y) => !META.test(y) && !/归档|作废/.test(y))
    return keep.length ? `（${keep.join('，')}）` : ''
  })
  t = t.replace(/\s*·\s*\d{2}-\d{2}\s*/g, '').replace(/^拦截 · /, '').trim()
  return { key: s.key, code, title: t, isNew: /12-22/.test(s.label), noFigma, figma: s.figma, raw: s.label }
}

export interface GroupView { name: string; tone: Tone; items: StateView[] }
export function groupsOf(p: ProtoPage): GroupView[] {
  const left = new Map((p.states || []).map((s) => [s.key, s]))
  const out: GroupView[] = []
  for (const [name, tone, keys] of GROUPS[p.no] || []) {
    const items = keys.split(' ').filter((k) => left.has(k)).map((k) => { const s = left.get(k)!; left.delete(k); return viewState(s) })
    if (items.length) out.push({ name, tone, items })
  }
  if (left.size) out.push({ name: out.length ? '其他' : '画面', tone: 'main', items: [...left.values()].map(viewState) })
  return out
}
/** 写进 GROUPS 但登记表里已经没有的状态，开发时检查用 */
export const staleKeys = () => Object.entries(GROUPS).flatMap(([no, gs]) => { const p = PAGES.find((x) => x.no === no); return gs.flatMap((g) => g[2].split(' ')).filter((k) => !p?.states?.some((s) => s.key === k)).map((k) => `${no}:${k}`) })
