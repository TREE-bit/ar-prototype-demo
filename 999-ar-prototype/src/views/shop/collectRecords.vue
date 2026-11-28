<template>
  <div class="Temp_C">
    <a-row class="mb5">
      <a-col :span="3">
        <a-input v-trim
          v-model:value="query.orderNo"
          :placeholder="$t('m30')+$t('m28')"
          :style="searchStyle"
        />
      </a-col>
      <a-col :span="3">
        <a-input v-trim
          v-model:value="query.merchantOrder"
          :placeholder="$t('m30')+$t('m29')"
          :style="searchStyle"
        />
      </a-col>
      <a-col :span="3">
        <a-select
          ref="select"
          :placeholder="$t('orderSearchTip5')"
          v-model:value="query.changeType"
          :style="searchStyle"
        >
          <a-select-option v-for="(item, key) in orderStatus" :value="key">{{
            item
          }}</a-select-option>
        </a-select>
      </a-col>
      <a-col :span="3">
        <a-input v-trim
          v-model:value="query.remark"
          :placeholder="$t('m30')+$t('userForm5')"
          :style="searchStyle"
        />
      </a-col>
      <a-col>
        <!-- <a-range-picker
          show-time
          v-model:value="searchDate"
          valueFormat="YYYY-MM-DD HH:mm:ss"
          :placeholder="[$t('publicStartTime'), $t('publicEndTime')]"
          :style="searchStyle"
        /> -->
        <timeRange v-model:startTime="query.startTime" v-model:endTime="query.endTime" :type="1" :num="0"/>
      </a-col>
      <a-col style="margin-left: 15px;">
        <a-button
          class="mr15"
          type="primary"
          :icon="h(SearchOutlined)"
          @click="search"
          >{{ $t('publicSearch') }}</a-button
        >
        <a-button type="primary" :icon="h(RedoOutlined)" @click="onReset"
          >{{ $t('publicReset') }}</a-button
        >
        <a-button class="ml15" v-permission="'collectRecords.m23'" type="primary" @click="getExport">{{ $t('m23') }}</a-button>
      </a-col>
    </a-row>

    <a-table
      size="small"
      :loading="loading"
      @change="getChange"
      :dataSource="dataList"
      :scroll="{ x: '100%' }"
      :columns="columns"
      bordered
      :pagination="paginationConfig"
    >
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'changeType'">
          <div>{{ orderStatus[record.changeType] }}</div>
        </template>
        <template v-if="column.key === 'beforeChange'">
          <div>{{ record.beforeChange.toFixed(2) }}</div>
        </template>
        <template v-if="column.key === 'amountChange'">
          <div>{{ record.amountChange.toFixed(2) }}</div>
        </template>
        <template v-if="column.key === 'afterChange'">
          <div>{{ record.afterChange.toFixed(2) }}</div>
        </template>
      <template v-if="column.key === 'remark'">
        <a-tooltip>
          <template #title>{{ record.remark }}</template>
          <div style="text-overflow: ellipsis;overflow: hidden;">
              {{ record.remark }}
          </div>
        </a-tooltip>
      </template>
      </template>
    </a-table>
  </div>
  <a-modal
    v-model:open="exportDialog"
    :title="$t('m197')"
    :footer="null"
    @cancel="exportDialog = false"
    >
      <a-button type="link" class="mr15" @click="goExport()">{{ exportName }}</a-button>
  </a-modal>
</template>

<script lang="ts" setup>
import { computed, h, onMounted, reactive, ref } from "vue";
import {
  todayStart,
  todayEnd,
  searchStyle,
  usePagination,
} from "@/plugins/dataMap";
import { SearchOutlined, RedoOutlined } from "@ant-design/icons-vue";
import { fetchAccountTypeApi, queryMerchantAccountChange,exportMerchantAccountChange } from "@/api/order";
import { accountChangeAdminExport } from "@/api/export.api";
import router from "@/router";
import { useI18n } from "vue-i18n";
import { useUser } from "@/hooks/useUser.hook";
import { message } from "ant-design-vue";

const { userInfo } = useUser();
const { t } = useI18n();
const orderStatus: any = ref({
  1: t("m209"),//代收->ARPAY代收
  2: t("m33"),//代付->ARPAY代付
  3: t("m210"),//下发
  4: t("m35"),//上分
  5: t("m211"),//代收费用->ARPAY代收费用
  6: t("m212"),//代付费用->ARPAY代付费用
  7: t("m38"),//下发回退
  8: t("m183"),//下分
  17: t("m39"),//余额退回
  18: t("m198"),//补单上分
  19: t("m199"),//补单代收费用
  20: t("m200"),//代付退回
  21: t("m201"),//代付费用退回
  22: t("m202"),//快捷提现代付->ARUPI代付
  23: t("m203"),//快捷提现代付费用->ARUPI代付费用
  24: t("m204"),//代收AR_UPI->ARUPI代收
  25: t("m205"),//AR_UPI代收费用->ARUPI代收费用
  26: t("m208"),//优惠金额
});
const query = ref<any>({
  endTime: todayEnd,
  changeType: undefined,
  pageNo: 1,
  pageSize: 20,
  orderNo: "",
  merchantOrder: "",
  startTime: todayStart,
  remark: "",
});
const { paginationConfig } = usePagination();
const loading = ref(false);
const dataList = ref<any>([]);
const searchDate = computed({
  get: () => {
    return [query.value.startTime, query.value.endTime];
  },
  set: (val) => {
    query.value.startTime = val ? val[0] : "";
    query.value.endTime = val ? val[1] : "";
  },
});
const columns = ref([
  {
    title: t('m28'),
    dataIndex: "merchantOrder",
    key: "merchantOrder",
    fixed: "left",
    width: 180,
    align:"center",
  },
  {
    title: t('m29'),
    dataIndex: "orderNo",
    key: "orderNo",
    fixed: "left",
    width: 180,
    align:"center",
  },
  {
    title: t('orderColumns2'),
    dataIndex: "createTime",
    key: "createTime",
    width: 170,
    align:"center",
  },
  {
    title: t('orderColumns4'),
    dataIndex: "changeType",
    key: "changeType",
    width: 180,
    align:"center",
  },
  {
    title: t('orderColumns13'),
    dataIndex: "beforeChange",
    key: "beforeChange",
    width: 180,
    align:"center",
  },
  {
    title: t('orderColumns14'),
    dataIndex: "amountChange",
    key: "amountChange",
    width: 180,
    align:"center",
  },
  {
    title: t('orderColumns15'),
    dataIndex: "afterChange",
    key: "afterChange",
    width: 180,
    align:"center",
  },
  {
    title: t('userForm5'),
    dataIndex: "remark",
    key: "remark",
    width: 180,
    align:"center",
  },
]);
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
const search = async () => {
  query.value.pageNo = 1;
  getList();
};
const restQuery = () => {
  query.value = {
    merchantCode: userInfo.value.code,
    endTime: '',
    changeType: undefined,
    pageNo: 1,
    pageSize: 20,
    orderNo: "",
    merchantOrder: "",
    startTime: '',
    remark: "",
  };
  paginationConfig.current = 1;
};
const onReset = () => {
  restQuery();
  getList();
};
const getList = async () => {
  loading.value = true;
  const res:any = await queryMerchantAccountChange(query.value).finally(() => (loading.value = false));
  if (res.code === "1") {
    dataList.value = res.data || [];
    paginationConfig.total = res.total || 0;
  }
};
// const getStatus = async () => {
//   const res = await fetchAccountTypeApi();
//   if (res.code === "1") {
//     orderStatus.value = res.data;
//   }
// };
const exportDialog = ref(false);
const exportName=ref('')
const goExport = () => {
  router.push({ path: "/admin/export", query: { exportName: exportName.value } });
}
const getExport = async () => {
  loading.value = true;
  const res:any = await exportMerchantAccountChange(query.value).finally(()=>loading.value = false);
  if (res.code === "1") {
    exportDialog.value = true;
    exportName.value=res.data
  }
}
onMounted(() => {
  // getStatus();
  getList();
});
</script>

<style lang="scss" scoped>
.Temp_C {
  background-color: #fff;
}
.lab {
  display: inline-block;
  width: 100px;
}

.item {
  display: flex;
  justify-content: space-between;
  .value {
    text-align: right;
  }
  .name {
    color: #555;
  }
}
.val {
  color: #000;
}
</style>
