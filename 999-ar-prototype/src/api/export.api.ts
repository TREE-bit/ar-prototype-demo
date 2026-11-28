
import axios, { InternalAxiosRequestConfig } from "axios";
import { isPrototypeMode, mockBlobResponse } from "@/mock/prototype";
const ex = axios.create({
  baseURL: import.meta.env.VITE_APP_BASE_API,
  timeout: 30 * 1000,
  responseType: 'blob'
});
// 添加请求拦截器
ex.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    if (isPrototypeMode()) {
      config.adapter = () => Promise.resolve(mockBlobResponse(config) as any);
    }
    config.data.lang = localStorage.getItem('language') || 'zh';
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.authorization = "Bearer " + token;
    }
    return config;
  },
  (error: any) => {
    // 处理请求错误
    return Promise.reject(error);
  }
);

const createFile = (content:any) => {
  const blob = new Blob([content.data]);
  const fileName = content.headers['content-disposition'].split('filename=')[1];
  if ("download" in document.createElement("a")) {
    // 非IE下载
    const elink = document.createElement("a");
    elink.download = fileName;
    elink.style.display = "none";
    elink.href = URL.createObjectURL(blob);
    document.body.appendChild(elink);
    elink.click();
    URL.revokeObjectURL(elink.href); // 释放URL 对象
    document.body.removeChild(elink);
  } else {
    // IE10+下载
    navigator.msSaveBlob(blob, fileName);
  }
}


/**
 * 日报表导出
 */
export async function exportMerchantDailyReport(data: any) {
  createFile(await ex.post("/ar-merchant/merchantDailyReport/exportMerchantDailyReport", data));
}
/**
 * 月报表导出
 */
export async function exportMerchantMonthReport(data: any) {
  createFile(await ex.post("/ar-merchant/merchantMonthReport/exportMerchantMonthReport", data));
}
/**
 * 代收订单导出
 */
export async function merchantInfoAdminExport(data: any) {
  createFile(await ex.post("/ar-merchant/collectionOrder/exportMerchantCollectionOrder", data));
}
/**
 * 代付订单导出
 */
export async function merchantInfoAdminFetchWithdrawOrderExport(data: any) {
  createFile(await ex.post("/ar-merchant/paymentOrder/exportMerchantPaymentOrder", data));
}
/**
 * 商户账变导出
 */
export async function accountChangeAdminExport(data: any) {
  createFile(await ex.post("/ar-merchant/merchantAccountChange/exportMerchantAccountChange", data));
}