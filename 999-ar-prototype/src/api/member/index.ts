import http from "@/utils/http";

/**
 * 获取商户会员列表
 */
export function memberInfoAdminList(data: any) {
  // return http.post("/ar-merchant/api/v1/biPaymentOrder/query", data);
  return http.post("/ar-merchant/merchantMember/listPage", data);
}
