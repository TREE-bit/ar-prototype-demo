<template>
  <div class="Temp_C">
    <a-row class="mb15">
      <a-col :span="3">
        <a-select
          v-model:value="query.dateType"
          style="width: 200px"
          :options="Object.entries(dateTypeMap).map(([key, value]) => ({ label: value, value: Number(key) }))"
        ></a-select>
      </a-col>
      <a-col v-show="dateType=='day'">
        <timeRange v-model:startTime="queryDay.startTime" v-model:endTime="queryDay.endTime" :title="$t('orderTime2')" :type="2" :num="6"/>
      </a-col>
      <a-col v-show="dateType!='day'">
        <timeRange v-model:startTime="queryMonth.startTime" v-model:endTime="queryMonth.endTime" :title="$t('orderTime2')" :type="3" :num="5"/>
      </a-col>
      <a-col class="c-row c-row-bottom">
        <a-button
          class="ml15"
          type="primary"
          :icon="h(SearchOutlined)"
          @click="getList"
          :loading="loading"
          >{{ $t('publicSearch') }}</a-button
        >
        <a-button class="ml15" :loading="loading" type="primary" @click="reset">{{ $t('publicReset') }}</a-button>
        <a-button
          class="ml15"
          :type="dateType == 'day' ? 'primary' : ''"
          @click="changeDateType('day')"
          :loading="loading"
          >{{ $t('reportBtnD') }}</a-button
        >
        <a-button
          class="ml15"
          :type="dateType == 'month' ? 'primary' : ''"
          @click="changeDateType('month')"
          :loading="loading"
          >{{ $t('reportBtnM') }}</a-button
        >
      <a-button class="ml15" v-permission="'moonOf.m23'" :loading="loading" type="primary" @click="getExport">{{ $t('m23') }}</a-button>
      </a-col>
    </a-row>

    <a-table
      size="small"
      :scroll="{ x: '100%' }"
      :dataSource="dataSource"
      :columns="columns"
      :pagination="paginationConfig"
      :loading="loading"
      @change="getChange"
      bordered
    >
    <template #bodyCell="{ column, record }">
      <template v-if="column.key === 'actualMoney'">
        <div>{{ record.actualMoney }}</div>
      </template>
      <template v-if="column.key === 'totalFee'">
        <div>{{ record.totalFee }}</div>
      </template>
  </template>
  </a-table>
  </div>
</template>

<script lang="ts" setup>
import { queryMerchantDailyReport, queryMerchantMonthReport} from "@/api/report";
import { exportMerchantDailyReport, exportMerchantMonthReport, } from "@/api/export.api";
import { useReport } from "@/hooks/useReport.hook";
import { ref, reactive, h, computed } from "vue";
import { SearchOutlined } from "@ant-design/icons-vue";
// import { paginationConfig, today } from "@/plugins/dataMap";
import { usePagination, today } from "@/plugins/dataMap";
import { onMounted } from "vue";
import dayjs from "dayjs";
import { useI18n } from "vue-i18n";
import { useUser } from "@/hooks/useUser.hook";
const { t } = useI18n();
const { dateType } = useReport();
const { paginationConfig } = usePagination();
const { userInfo, getUser } = useUser();
const userCode=ref<any>()
const dateTypeMap: any = {
  1: t('m186'),//全部
  2: 'ARPAY',
  3: 'ARUPI',
};
const query = ref<any>({
  pageNo: 1,
  pageSize: 20,
  reportType:1,
  dateType: 1,
});
const queryDay = ref<any>({
  startTime: "",
  endTime: "",
});
const queryMonth = ref<any>({
  startTime: "",
  endTime: "",
})
const dataSource = ref([]);
const columns = reactive([
  {
    title: t("reportColumns1"),
    dataIndex: "dateTime",
    key: "dateTime",
    align:"center",
  },
  {
    title: t("reportColumns2"),
    dataIndex: "money",
    key: "money",
    align:"center",
  },
  {
    title: t("reportColumns4"),
    dataIndex: "orderNum",
    key: "orderNum",
    align:"center",
  },
  {
    title: t("reportColumns5"),
    dataIndex: "successOrderNum",
    key: "successOrderNum",
    align:"center",
  },
  {
    title: t("reportColumns6"),
    dataIndex: "totalFee",
    key: "totalFee",
    align:"center",
  },
]);
const loading = ref(false);
const getList = async () => {
  let res;
  paginationConfig.pageSize = query.value.pageSize;
  loading.value = true;
  if(dateType.value == 'month'){
    res = await queryMerchantMonthReport(Object.assign({}, query.value, queryMonth.value)).finally(() => (loading.value = false));
  }else{
    res = await queryMerchantDailyReport(Object.assign({}, query.value, queryDay.value)).finally(() => (loading.value = false));
  }
  if (res.code === "1") {
    dataSource.value = res.data || [];
    paginationConfig.total = res.total || 0;
  }
};
const getExport = async () => {
  if(dateType.value == "month"){
    exportMerchantMonthReport(Object.assign(query.value, queryMonth.value));
  }else{
    exportMerchantDailyReport(Object.assign(query.value, queryDay.value));
  }
}
const changeDateType = async (type: any) => {
  dateType.value = type;
  query.value = {
    pageNo: 1,
    pageSize: 20,
    reportType:1,
    dateType: 1,
  };
  getList()
};
const reset = () => {
  query.value = {
    pageNo: 1,
    pageSize: 20,
    reportType:1,
    dateType: 1,
  };
  if(dateType.value == 'month'){
    queryMonth.value = {
      startTime: '',
      endTime: '',
    }
  }else{
    queryDay.value = {
      startTime: '',
      endTime: '',
    }
  }
  paginationConfig.current = 1
  getList()
};
const getChange = (value: any) => {
  const { current, pageSize } = value;
  query.value.pageNo = current;
  if (pageSize != query.value.pageSize) {
    query.value.pageSize = pageSize;
    query.value.pageNo = 1;
  }
  paginationConfig.current = current;
  getList();
};
onMounted(() => {
  getUser();
  getList();
});
</script>

<style lang="scss" scoped>
lable {
  display: inline-block;
  width: 100px;
}
</style>
