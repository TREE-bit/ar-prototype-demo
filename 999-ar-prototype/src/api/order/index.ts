import http from '@/utils/http'
import type { inquireData, OrderListRes } from './types'
/**
 * 回调状态
 * @returns
 */
export function orderCallbackStatusApi() {
    return http.post('/ar-merchant/common/orderCallbackStatus')
}

/**
 * 订单状态
 * @returns
 */
export function orderStatusApi() {
    return http.post('/ar-merchant/common/paymentOrderStatus')
}
/**
 * 代付订单-列表
 */
export function fetchWithdrawOrderInfoApi(data: inquireData) {
    return http.post<OrderListRes>('/ar-merchant/paymentOrder/queryMerchantPaymentOrder', data)
}
/**
 * 代付订单-列表导出
 */
export function exportWithdrawOrderInfoApi(data: inquireData) {
    data.lang = localStorage.getItem('language') || 'zh';
    return http.post<OrderListRes>('/ar-merchant/paymentOrder/exportMerchantPaymentOrder', data)
}
/**
 * 代付订单-手动回调
 */
export function confirmSuccessApi(data: any) {
    return http.post<any>('/ar-merchant/merchantInfoAdmin/confirmSuccess', data)
}
/**
 * 代收订单-列表
 */
export function fetchRechargeOrderInfoApi(data: inquireData) {
    return http.post<OrderListRes>('/ar-merchant/collectionOrder/queryMerchantCollectionOrder', data)
}
/**
 * 代收订单-列表导出
 */
export function exportRechargeOrderInfoApi(data: inquireData) {
    data.lang = localStorage.getItem('language') || 'zh';
    return http.post<OrderListRes>('/ar-merchant/collectionOrder/exportMerchantCollectionOrder', data)
}
/**
 * 代收订单-手动回调
 */
export function rechargeConfirmSuccessApi(data: any) {
    const config = {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
    };
    return http.post<any>('/ar-merchant/merchantInfoAdmin/rechargeConfirmSuccess', data, config)
}

/**
 * 帐变记录-帐变类型
 */
export function fetchAccountTypeApi() {
    return http.post<any>('/ar-merchant/api/v1/accountChangeAdmin/fetchAccountType')
}

/**
 * 帐变记录-列表
 */
export function queryMerchantAccountChange(data: any) {
    return http.post<any>('/ar-merchant/merchantAccountChange/queryMerchantAccountChange', data)
}

/**
 * 帐变记录-列表导出
 */
export function exportMerchantAccountChange(data: any) {
    data.lang = localStorage.getItem('language') || 'zh';
    return http.post<any>('/ar-merchant/merchantAccountChange/exportMerchantAccountChange', data)
}
