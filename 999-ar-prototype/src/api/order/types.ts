/* 登录接口参数类型 */

export interface Res<T=any>{
    code:string;
    data:T
    msg:string
}
// 代收代付查询条件一样
export interface inquireData {
    pageNo:number
    pageSize:number
    merchantCode?: undefined;
    platformOrder?: string;
    merchantOrder?: string;
    orderStatus?: undefined;
    callbackStatus?: undefined;
    currency?: undefined;
    payType?: undefined;
    startTime?: number;
    endTime?: number;
}
// 代付订单
export interface OrderListRes {
    pageSize: number
    total: number
    pageNo: number
    list: CollectResList[]|PaymentResList[]|RecordsResList[]
}
export interface CollectResList{
    amount:string, //订单金额
    callbackStatus:string //回调状态
    callbackTime:string //回调时间
    collectedAmount:string //实际金额
    cost:number //费用
    createTime:string //订单时间
    currency:string //币种
    merchantOrder:string //订单号
    orderRate:number //费率
    orderStatus:string //支付状态
    payType:string //类型
    platformOrder:string //三方订单号 
}
// 代收订单
export interface PaymentResList{
    actualAmount:string, //实际金额
    amount:string //订单金额
    callbackStatus:string //回调状态
    callbackTime:string //回调时间
    cost:number //费用
    createTime:string //订单时间
    currency:string //币种
    merchantOrder:string //订单号
    orderRate:number //费率
    orderStatus:string //支付状态

}

// 账变
export interface RecordsResList{
    afterChange:number, //账变后额度
    amountChange:number //账变金额
    beforeChange:number //币账变前额度种
    createBy:string //回调时间
    createTime:string //订单时间
    currentcy:string //币种
    id:number //账变ID
    merchantCode:string //费率
    orderNo:string //支付状态
    type:string //类型
    updateBy:string
    updateTime:string
}

// 获取下拉列表(币种, 支付类型)
export interface orderSelectListRes{
    currency:MerchantInfo[],
    payType:MerchantInfo[]
}


// 获取商户名称列表
export interface MerchantInfo{
    code:string,
    username:string
}

export interface MerchantListRes{
    data:MerchantInfo[]
}
// 获取订单详情接口
export interface OrderDetailRes{
    username:string //商户名称
    channel:string //支付通道
    amount:string //订单金额
    collectedAmount:number //实际金额
    cost:number //费用
    currency:string //币种
    createTime:string //订单时间
    callbackTime:string //完成时间
    orderStatus:string //订单状态
    payType:string //类型
    accountName:string //收款人
    accountNumber:string //收款账号
}
