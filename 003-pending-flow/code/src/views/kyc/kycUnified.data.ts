// KYC 待拉取队列 / KYC 交易流水 统一页面共用的枚举与列适用范围。
// 依据：003 待拉取和流水页面字段优化 / KYC待拉取队列-页面统一方案-v0.3.xlsx、KYC交易流水-页面统一方案-v0.2.xlsx

/** 待拉取队列 业务场景 queueScene */
export const queueSceneMap: Record<number, string> = {
  1: 'kycu_scene_lottery', // 彩票工单
  2: 'kycu_scene_buyAppeal', // 买入申诉
  3: 'kycu_scene_buyQuick', // 买入快捷
  4: 'kycu_scene_sellInner', // 内部卖出
  5: 'kycu_scene_sellQuick', // 卖出快捷
  6: 'kycu_scene_sellAppeal', // 卖出申诉
  7: 'kycu_scene_auto', // 自动交易
}

/** 交易流水 业务场景 flowScene */
export const flowSceneMap: Record<number, string> = {
  1: 'kycu_scene_lottery', // 彩票工单
  2: 'kycu_scene_buyAppeal', // 买入申诉
  3: 'kycu_scene_buyQuick', // 买入快捷
  4: 'kycu_scene_auto', // 自动交易
  5: 'kycu_scene_sellInner', // 内部卖出
  6: 'kycu_scene_sellQuick', // 卖出快捷
}

/** 交易方向 tradeDirection：1 买入 2 卖出（彩票工单 支出=买入、收入=卖出） */
export const directionMap: Record<number, string> = {
  1: 'n104', // 买入
  2: 'n100', // 卖出
}

/** 场景标签颜色：antd 浅底深字预设，避免白字彩底（规范要求） */
export const sceneColorMap: Record<string, string> = {
  kycu_scene_lottery: 'magenta',
  kycu_scene_buyAppeal: 'blue',
  kycu_scene_buyQuick: 'cyan',
  kycu_scene_sellInner: 'orange',
  kycu_scene_sellQuick: 'gold',
  kycu_scene_sellAppeal: 'red',
  kycu_scene_auto: 'purple',
}

/**
 * 流水协议 flowProtocol：1 OTP、2 APP
 * 自动交易（原自动交易买入 / 卖出流水、自动交易待拉取）走 APP 银行协议，其余场景都是 OTP 协议。
 * 后端返回 flowProtocol 时以返回值为准；没返回时按场景推断。
 */
export const protocolMap: Record<number, string> = { 1: 'OTP', 2: 'APP' }
export function pendingProtocolOf(record: any) {
  return Number(record.flowProtocol) || (Number(record.queueScene) === 7 ? 2 : 1)
}
export function flowProtocolOf(record: any) {
  return Number(record.flowProtocol) || (Number(record.flowScene) === 4 ? 2 : 1)
}

/** 匹配状态 isMatch：沿用现有口径 */
export const isMatchTextMap: Record<number, string> = { 0: 'm697', 1: 'm696', 2: 'm806', 3: 'm917' }

/** 订单类型 recipientType（仅买入快捷） */
export const recipientTypeMap: Record<number, string> = { 1: 'kycu_quickCard', 3: 'kycu_quickUpi' }

/**
 * 列适用范围：key = 列 dataIndex，value = 适用的场景值。
 * 不在范围内的场景，这一格固定显示「-」，不看后端返回值。
 * 没写的列 = 全部场景适用。
 */
export const pendingColumnScenes: Record<string, number[]> = {
  memberId: [2, 3, 4, 5, 6],
  merchantMemberIds: [5],
  extChannelName: [1],
  extChannelCode: [1],
  upiId: [4, 5, 7], // 自动交易只在卖出方向有
  phoneNumber: [1, 2, 3, 7],
  relOrderNo: [2, 3, 6, 7], // 自动交易只在买入方向有
  utr: [2, 3, 6],
  progressOrder: [5],
  waterCount: [7],
  startTime: [7],
  token: [1, 2, 3, 4, 5],
  // 自动交易走 APP 银行协议，没有 KYC 短信协议的连接状态 / 断连 / 有效拉取次数（2026-11-30 确认）
  linkStatus: [1, 2, 3, 4, 5, 6],
  unLinkTime: [1, 2, 3, 4, 5, 6],
  successPullTimes: [1, 2, 3, 4, 5, 6],
}

export const flowColumnScenes: Record<string, number[]> = {
  buyMemberId: [2, 3, 4],
  sellMemberId: [4, 5, 6],
  channelCode: [1],
  appealId: [2, 3, 5, 6],
  chOrderNo: [4],
  buyerOrderId: [2, 3, 4],
  sellerOrderId: [2, 3, 4, 5, 6],
  recipientType: [3],
  phoneNumber: [1, 2, 3, 4],
  cardOwnerName: [1, 2, 3, 4],
  bankCardNumber: [2, 3, 4],
  ifscCode: [1, 2, 3, 4],
  tId: [2, 3, 4, 5, 6],
  transactionId: [4],
  originalStatus: [1, 4], // 自动交易只在买入方向有
  backendErrorCode: [4], // 自动交易买入
  responseCode: [4], // 自动交易买入
  successFlag: [4], // 自动交易买入
  isMatch: [2, 3, 4, 5, 6],
  isPhonepeWakeUp: [5, 6],
  hasReceivedInfo: [5, 6],
  misTypedUtr: [2, 3, 5, 6],
  misTypedUtrOrder: [2, 3, 5, 6],
  misTypedUtrCompleted: [2, 3, 5, 6],
  replenishmentFlag: [2, 3, 5, 6],
  transactionUpdateTime: [4],
  payeeFlag: [2, 3, 4, 5, 6], // 会员收款 UPI ID（原 UTR 下方灰字）
  operate: [2, 3, 5, 6],
}

/** 自动交易里只属于某一方向的列 */
export const pendingDirectionOnly: Record<string, number> = { upiId: 2, relOrderNo: 1 }
export const flowDirectionOnly: Record<string, number> = { originalStatus: 1, backendErrorCode: 1, responseCode: 1, successFlag: 1, payeeFlag: 1 }
const AUTO_PENDING = 7
const AUTO_FLOW = 4

export function pendingApplies(key: string, record: any) {
  const scenes = pendingColumnScenes[key]
  if (scenes && !scenes.includes(Number(record.queueScene))) return false
  if (Number(record.queueScene) === AUTO_PENDING && pendingDirectionOnly[key]) {
    return Number(record.tradeDirection) === pendingDirectionOnly[key]
  }
  return true
}

export function flowApplies(key: string, record: any) {
  const scenes = flowColumnScenes[key]
  if (scenes && !scenes.includes(Number(record.flowScene))) return false
  // 彩票工单的银行原始状态两个方向都有；只有自动交易限买入方向
  if (Number(record.flowScene) === AUTO_FLOW && flowDirectionOnly[key]) {
    return Number(record.tradeDirection) === flowDirectionOnly[key]
  }
  return true
}

/** 补单弹框 waterType：沿用现有页面传值（卖出 1、买入申诉 2、买入快捷 3） */
/** 自动交易（APP 银行协议）用 newKycId 存 KYC ID，显示时带 (NEW)，沿用撮合页写法 */
export function kycIdOf(record: any) {
  return record.newKycId || record.kycId || ''
}
export function isNewKycId(record: any) {
  return !!record.newKycId
}

/** 待拉取关联订单号：自动交易是撮合订单号，其余买入场景是买入订单号 */
export function relOrderKind(record: any): 'match' | 'buy' | 'sell' {
  if (Number(record.queueScene) === 7) return 'match'
  return Number(record.tradeDirection) === 1 ? 'buy' : 'sell'
}

export function replenishWaterType(record: any) {
  const scene = Number(record.flowScene)
  if (scene === 2) return 2
  if (scene === 3) return 3
  return 1 // 内部卖出、卖出快捷。卖出快捷是否另有取值待后端确认
}
