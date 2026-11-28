import http from "@/utils/http";
/**
 * 日报表查询
 */
export function queryMerchantDailyReport(data: any) {
  return http.post("/ar-merchant/merchantDailyReport/queryMerchantDailyReport", data);
}
/**
 * 月表查询
 */
export function queryMerchantMonthReport(data: any) {
  return http.post("/ar-merchant/merchantMonthReport/queryMerchantMonthReport", data);
}


