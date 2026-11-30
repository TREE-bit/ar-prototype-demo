import request from "./request";

// 统一页面的两个接口。路径为建议值，后端落地后替换。
// 现状（多表）：
//   待拉取：pendingKycListPage / pendingKycListPageForQuickKyc / pendingBuyKycListPage(selectType=2 为快捷)
//           / kycSellAppealPendingPull / extChannelKycAdmin/kycPending/listPage / autoTransferAdmin/waitingPull
//   流水：  kycPartnerRecipientAdmin/listPage(卖出、买入申诉；selectType=2 为买入快捷)
//           / autoTransferAdmin/paymentRecord / receiptRecord / extChannelKycAdmin/kycWaterSuccess/listPage

/** 待拉取队列（统一，含 OTP / APP 协议） */
export function kycPendingQueueListPage(data: any) {
  return request.post("/ar-manager/kycPendingQueueAdmin/listPage", data);
}

/** 交易流水（统一，含 OTP / APP 协议） */
export function kycTransFlowListPage(data: any) {
  return request.post("/ar-manager/kycTransFlowAdmin/listPage", data);
}
