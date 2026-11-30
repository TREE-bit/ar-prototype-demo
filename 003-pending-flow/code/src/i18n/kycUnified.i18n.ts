// 统一页面新增文案。按项目规则「只追加键，不改已有键」：
// 把 zh / en 两段分别追加到 src/i18n/locales/zh.ts、en.ts 的导出对象末尾。
// 键名用 kycu_ 前缀方便识别；如需改成项目的 m/n 编号，整体替换即可。
// 其余文案全部复用已有键（m562 请输入、m563 请选择、c9 会员ID、m149 买入会员ID、m150 卖出会员ID、
// n41 买入订单号、n40 卖出订单号、m810 拉取次数、n413 有效拉取次数、n1539 流水数量、m224 添加时间、
// m809 最后拉取时间、m950 断连时间、n727 连接状态、n1120 卖单数量、m694 交易时间、m869 拉取时间、
// n1510 银行原始状态、n1506 KYC响应码、n1511 成功标识、m695 匹配状态 …）。

export const zh = {
  kycu_pendingTitle: '待拉取队列',
  kycu_flowTitle: '交易流水',
  kycu_scene: '业务场景',
  kycu_direction: '交易方向',
  kycu_scene_lottery: '彩票工单',
  kycu_scene_buyAppeal: '买入申诉',
  kycu_scene_buyQuick: '买入快捷',
  kycu_scene_sellInner: '内部卖出',
  kycu_scene_sellQuick: '卖出快捷',
  kycu_scene_sellAppeal: '卖出申诉',
  kycu_scene_auto: '自动交易',
  kycu_relOrderNo: '关联订单号',
  kycu_linked: '已连接',
  kycu_unlinked: '未连接',
  kycu_chOrderNo: '撮合订单号',
  kycu_errorCode: '错误码',
  kycu_updateTime: '更新时间',
  kycu_success: '成功',
  kycu_fail: '失败',
  kycu_replenished: '已补单',
  kycu_quickCard: '快捷提现-银行卡',
  kycu_quickUpi: '快捷提现-UPI',
  kycu_expand: '展开',
  kycu_collapse: '收起',
  kycu_matchShort: '撮合',
  kycu_memberRecvUpi: '会员收款UPI ID',
  kycu_protocol: '流水协议',
}

export const en = {
  kycu_pendingTitle: 'Pending Pull Queue',
  kycu_flowTitle: 'Transaction Flow',
  kycu_scene: 'Business Scene',
  kycu_direction: 'Trade Direction',
  kycu_scene_lottery: 'Lottery Work Order',
  kycu_scene_buyAppeal: 'Buy Appeal',
  kycu_scene_buyQuick: 'Buy Quick',
  kycu_scene_sellInner: 'Internal Sell',
  kycu_scene_sellQuick: 'Sell Quick',
  kycu_scene_sellAppeal: 'Sell Appeal',
  kycu_scene_auto: 'Auto Trading',
  kycu_relOrderNo: 'Related Order No.',
  kycu_linked: 'Connected',
  kycu_unlinked: 'Not Connected',
  kycu_chOrderNo: 'Match Order No.',
  kycu_errorCode: 'Error Code',
  kycu_updateTime: 'Update Time',
  kycu_success: 'Success',
  kycu_fail: 'Failed',
  kycu_replenished: 'Replenished',
  kycu_quickCard: 'Quick Withdrawal-Bank Card',
  kycu_quickUpi: 'Quick Withdrawal-UPI',
  kycu_expand: 'More',
  kycu_collapse: 'Less',
  kycu_matchShort: 'Match',
  kycu_memberRecvUpi: 'Member Receiving UPI ID',
  kycu_protocol: 'Flow Protocol',
}
