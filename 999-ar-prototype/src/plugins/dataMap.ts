import dayjs from "dayjs";
import { reactive } from "vue";
import i18n from "@/languages";

import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';

// 加载插件
dayjs.extend(utc);
dayjs.extend(timezone);

// 计算印度时间
const nowLocal = dayjs(); // 本地时间
const indiaTime = nowLocal.tz('Asia/Kolkata'); // 转为印度时间

// 计算印度时间当天的开始和结束时间
const indiaStartOfDay = indiaTime.startOf('day');  // 印度时间当天开始
const indiaEndOfDay = indiaTime.endOf('day');      // 印度时间当天结束

export const indiaTimes = {
  sStart: indiaStartOfDay.format('YYYY-MM-DD HH:mm:ss'),
  sEnd: indiaEndOfDay.format('YYYY-MM-DD HH:mm:ss'),
  dStart: indiaStartOfDay.format('YYYY-MM-DD'),
  dEnd: indiaEndOfDay.format('YYYY-MM-DD'),
}

export const today = dayjs();
export const searchStyle = "width: calc(100% - 20px)";
export const todayStart = today.startOf("day").format("YYYY-MM-DD HH:mm:ss");
export const todayEnd = today.endOf("day").format("YYYY-MM-DD HH:mm:ss");
// export const paginationConfig = () => {
//   return {
//     pageSizeOptions: ["10", "20", "50", "100"],
//     showSizeChanger: true,
//     total: 0,
//     current: 1,
//     showTotal: (total:any) =>`一共 ${total} 条`
//   };
// };
export const usePagination = () => {
  const paginationConfig:any = reactive({
    pageSizeOptions: ["10", "20", "50", "100"],
    showSizeChanger: true,
    total: 0,
    current: 1,
    showTotal: (total: any) => i18n.global.t("total", [total]),
  })

  return {
    paginationConfig
  }
}
export const timeType = {
  1: "orderColumns2",
  2: "orderColumns8",
};
