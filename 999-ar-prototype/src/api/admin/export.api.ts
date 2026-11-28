import http from "@/utils/http";

/**
 * 获取导出列表
 */
export function exportListPage(data: any) {
  return http.post("/ar-merchant/excelExportLog/listPage", data);
}

/**
 * 导出列表-下载
 */
export function getExportUrl(data: any) {
  return http.post("/ar-merchant/excelExportLog/getExportUrl", data);
}
