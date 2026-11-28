import { orderCallbackStatusApi, orderStatusApi } from "@/api/order";
import { computed, reactive } from "vue";

const publicStatus = reactive({
  callbackStatus: {},
  orderStatus: {},
});
export function useOrder() {
  const callbackStatus:any = computed(() => {
    return publicStatus.callbackStatus;
  });
  const orderStatus:any = computed(() => {
    // console.log('publicStatus.orderStatus', publicStatus.orderStatus)
    return publicStatus.orderStatus;
  });
  const getcallbackStatus = async()=>{
    const res = await orderCallbackStatusApi()
    publicStatus.callbackStatus = res.data || {}
  }
  const getorderStatus = async()=>{
    const res = await orderStatusApi()
    publicStatus.orderStatus = res.data || {}
  }
  const getPublicStatus =()=>{
    getcallbackStatus()
    getorderStatus()
  }
  const canCallback = (value: any) =>{
    const tStatus = ['1','3','5'];
    const oStatus = ['7','8'];
    const {tradeCallbackStatus, orderStatus} = value
    return !(tStatus.includes(tradeCallbackStatus) && oStatus.includes(orderStatus))
  }
  return { callbackStatus, getPublicStatus, orderStatus, canCallback };
}
