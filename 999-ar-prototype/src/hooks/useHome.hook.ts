import { homeDataApi } from "@/api/home";
import { computed, ref } from "vue";

const homedata = ref({
  payAndWithdrawSuccessTotalNum: 0, // 支付代付成功总笔数
  payFinishTotalAmount: 0, // 支付总金额
  payFinishTotalNum: 0, // 代收成功总数量
  payNotNotifyTotalNum: 0, // 支付未回调订单总数量
  payNotifyFailedTotalNum: 0, // 支付回调失败订单总数量
  payTotalCommission: 0, // 支付总手续费(代收总手续费)
  payTotalNum: 0, // 支付订单总数量(下单成功总数量)
  remainingBalance: 0, // 剩余额度
  todayPayAmount: 0, // 今日支付金额(今日代收额)
  todayPayCommission: 0, // 今日支付手续费
  todayPayFinishNum: 0, // 今日支付成功笔数(今日代收笔数)
  todayWithdrawAmount: 0, // 今日代付金额(今日付收额)
  todayWithdrawCommission: 0, // 今日代付手续费
  todayWithdrawFinishNum: 0, // 今日代付成功笔数(今日付收笔数)
  transferDownAmount: 0, // 总下发金额
  transferDownCount: 0, // 总下发次数
  transferUpAmount: 0, // 总上分金额
  transferUpCount: 0, // 总上分次数
  withdrawFinishTotalAmount: 0, // 代付成功总金额(总付收额)
  withdrawFinishTotalNum: 0, // 代付已完成订单总数量
  withdrawNotNotifyTotalNum: 0, // 代付未回调订单总数量
  withdrawNotifyFailedTotalNum: 0, // 代付回调失败订单总数量
  withdrawTotalCommission: 0, // 代付总手续费(总手续费)
  withdrawTotalNum: 0, // 代付订单总数量(代付下单成功总数量)
});

export function useHome() {
  const homeData = computed(() => {
    return homedata.value;
  });
  const getHomeData = async () => {
    const res = await homeDataApi();
    // 新账号可能返回 data: null，保留默认的 0 值
    if (res?.data) homedata.value = { ...homedata.value, ...res.data };
  };
  return {
    homeData,
    getHomeData,
  };
}
