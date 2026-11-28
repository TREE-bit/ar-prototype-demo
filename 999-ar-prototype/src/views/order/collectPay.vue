<template>
  <div class="Temp_C">
    <a-row class="mb5">
      <a-col :span="3">
        <a-input v-trim
          v-model:value="query.merchantOrder"
          :placeholder="$t('orderSearchTip1')"
          :style="searchStyle"
        />
      </a-col>
      <a-col :span="3">
        <a-input v-trim
          v-model:value="query.platformOrder"
          :placeholder="$t('orderSearchTip2')"
          :style="searchStyle"
        />
      </a-col>
      <a-col :span="3">
        <a-select
          ref="select"
          :placeholder="$t('m187')"
          v-model:value="query.sourceType"
          :style="searchStyle"
          :options="Object.entries(sourceTypeMap).map(([key, value]) => ({ label: value, value: Number(key) }))"
          ></a-select>
      </a-col>
      <a-col :span="3">
        <a-select
          ref="select"
          :placeholder="$t('orderSearchTip3')"
          v-model:value="query.orderStatus"
          :style="searchStyle"
        >
          <a-select-option v-for="(item, key) in orderStatus" :value="key">{{
            item
          }}</a-select-option>
        </a-select>
      </a-col>
      <a-col :span="3">
        <a-select
          ref="select"
          :placeholder="$t('orderSearchTip4')"
          v-model:value="query.callbackStatus"
          :style="searchStyle"
        >
          <a-select-option v-for="(item, key) in callbackStatus" :value="key">{{
            item
          }}</a-select-option>
        </a-select>
      </a-col>
      <a-col :span="3">
        <a-select
          ref="select"
          :placeholder="$t('m27')"
          v-model:value="query.timeType"
          :style="searchStyle"
          @change="changeDate"
        >
          <a-select-option v-for="(item, key) in timeType" :value="key">{{
            $t(item)
          }}</a-select-option>
        </a-select>
      </a-col>
      <a-col>
        <timeRange v-model:startTime="query.startTime" v-model:endTime="query.endTime" :type="1"/>
      </a-col>
      <a-col class="c-row c-row-bottom">
        <a-button
          class="mr15"
          type="primary"
          :icon="h(SearchOutlined)"
          @click="search"
          >{{ $t("publicSearch") }}</a-button
        >
        <a-button type="primary" :icon="h(RedoOutlined)" @click="onReset"
          >{{ $t("publicReset") }}</a-button
        >
      <a-button class="ml15" v-permission="'collectPay.m23'" type="primary" @click="getExport">{{ $t('m23') }}</a-button>
      </a-col>
    </a-row>

    <a-table
      size="small"
      :loading="loading"
      @change="getChange"
      :dataSource="dataList"
      :scroll="{ x: '100%' }"
      :columns="columns"
      :pagination="paginationConfig"
      bordered
    >
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'payType'">
          <div>{{ payTypeStatus[record.payType] }}</div>
        </template>
        <template v-if="column.key === 'orderStatus'">
          <div>{{ orderStatus[record.orderStatus] }}</div>
        </template>
        <template v-if="column.key === 'sourceType'">
          <div v-if="record.sourceType">{{ sourceTypeMap[record.sourceType] }}</div>
          <span v-else>-</span>
        </template>
        <template v-if="column.key === 'tradeCallbackStatus'">
          <div>{{ callbackStatus[record.tradeCallbackStatus] }}</div>
        </template>
        <template v-if="column.key === 'amount'">
          <div>{{ record.amount.toFixed(2) }}</div>
        </template>
        <template v-if="column.key === 'cost'">
          <div>{{ record.cost.toFixed(2) }}</div>
        </template>
        <template v-else-if="column.key === 'operation'">
          <a-popconfirm
            :title="$t('orderTip1')"
            :disabled="canCallback(record)"
            :ok-text="$t('publicYes')"
            :cancel-text="$t('publicNo')"
            @confirm="confirm(record.id)"
          >
            <a-button
              type="primary"
              class="mr15"
              :disabled="canCallback(record)"
              >{{ $t('orderBtn1') }}</a-button
            >
          </a-popconfirm>
          <!-- <a-button
            type="primary"
            danger
            @click="showDetail(record)"
            :loading="loading"
            >{{ $t('publicLook') }}</a-button
          > -->
        </template>
      </template>
    </a-table>
  </div>
  <!-- 查看-->
  <a-modal
    v-model:open="orderDetailDialog"
    class="Popup_C"
    :title="$t('orderCheckOrder')"
    :footer="null"
  >
    <div class="item">
      <div class="name">UPI ID</div>
      <div class="val">{{ orderDetail?.upiId }}</div>
    </div>
    <div class="item">
      <div class="name">UPI Name</div>
      <div class="val">{{ orderDetail?.upiName }}</div>
    </div>
    <h2>{{ $t('orderOrderRecode') }}</h2>
    <div class="item">
      <div class="name">{{ $t('orderTime1') }}</div>
      <div class="val">{{ orderDetail?.createTime }}</div>
    </div>
    <div class="item">
      <div class="name">{{ $t('orderTime2') }}</div>
      <div class="val">{{ orderDetail?.updateTime }}</div>
    </div>
    <div class="item">
      <div class="name">{{ $t('orderTime3') }}</div>
      <div class="val">{{ orderDetail?.tradeCallbackTime }}</div>
    </div>
    <h2>{{ $t('publicRemark') }}</h2>
    <div class="val">{{ orderDetail?.remark }}</div>
  </a-modal>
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
import { message } from "ant-design-vue";
import {
  timeType,
  todayStart,
  todayEnd,
  searchStyle,
  usePagination,
  indiaTimes,
} from "@/plugins/dataMap";
import { merchantInfoAdminFetchWithdrawOrderExport} from "@/api/export.api"
import { SearchOutlined, RedoOutlined } from "@ant-design/icons-vue";
import { useOrder } from "@/hooks/useOrder.hook";
import { fetchWithdrawOrderInfoApi, confirmSuccessApi, exportWithdrawOrderInfoApi } from "@/api/order";
import { sourceTypeMap } from "@/utils/publicData";
import { useRoute } from "vue-router";
import router from "@/router";
import { useI18n } from "vue-i18n";
import { useUser } from "@/hooks/useUser.hook";
import dayjs from "dayjs";
const { t } = useI18n();
const route = useRoute();
const { userInfo } = useUser();
const userCode=ref<any>()
const { getPublicStatus, callbackStatus, orderStatus, canCallback } =
  useOrder();
const query = ref<any>({
  callbackStatus: route.query.callbackStatus || undefined,
  merchantOrder: "",
  endTime: route.query.callbackStatus ? '' : indiaTimes.sEnd,
  orderStatus: undefined,
  pageNo: 1,
  pageSize: 20,
  platformOrder: "",
  startTime: route.query.callbackStatus ? '' : indiaTimes.sStart,
  timeType: "1",
  sourceType: undefined,
});
const columns = ref([
  {
    title: t("orderColumns2"),
    dataIndex: "createTime",
    key: "createTime",
    width: 170,
    align:"center",
  },
  {
    title: t("orderColumns1"),
    dataIndex: "merchantOrder",
    key: "merchantOrder",
    width: 220,
    align:"center",
  },
  // {
  //   title: t("m206"),
  //   dataIndex: "memberId",
  //   key: "memberId",
  //   align: "center",
  // },
  {
    title: t("m207"),
    dataIndex: "externalMemberId",
    key: "externalMemberId",
    width: 180,
    align:"center",
  },
  {
    title: t("orderColumns3"),
    dataIndex: "platformOrder",
    key: "platformOrder",
    width: 180,
    align:"center",
  },
  {
    title: t("m187"),
    dataIndex: "sourceType",
    key: "sourceType",
    width: 180,
    align:"center",
  },
  // {
  //   title: t("orderColumns4"),
  //   dataIndex: "payType",
  //   key: "payType",
  //   width: 180,
  // },
  // {
  //   title: "UPI ID",
  //   dataIndex: "upiId",
  //   key: "upiId",
  //   width: 180,
  // },
  {
    title: t("orderColumns5"),
    dataIndex: "amount",
    key: "amount",
    width: 180,
    align:"center",
  },
  // {
  //   title: t("orderColumns6"),
  //   dataIndex: "actualAmount",
  //   key: "actualAmount",
  //   width: 180,
  // },
  {
    title: t("orderColumns7"),
    dataIndex: "cost",
    key: "cost",
    width: 180,
    align:"center",
  },
  {
    title: t("orderColumns8"),
    dataIndex: "completionTime",
    key: "completionTime",
    width: 180,
    align:"center",
  },
  {
    title: t("orderColumns9"),
    dataIndex: "tradeCallbackTime",
    key: "tradeCallbackTime",
    width: 180,
    align:"center",
  },
  {
    title: t("orderColumns10"),
    dataIndex: "orderStatus",
    key: "orderStatus",
    width: 180,
    align:"center",
  },
  {
    title: t("orderColumns11"),
    dataIndex: "tradeCallbackStatus",
    key: "tradeCallbackStatus",
    width: 180,
    align:"center",
  },
  // {
  //   title: t("orderColumns12"),
  //   key: "operation",
  //   fixed: "right",
  //   width: 180,
  // },
]);
const { paginationConfig } = usePagination();
const orderDetail = ref<any>({});
const orderDetailDialog = ref(false);
const loading = ref(false);
const dataList = ref<any>([]);
const payTypeStatus:any = ref({
  1: t('b1'),
  2: t('b2'),
  3: t('b3'),
  4: t('b4'),
})
const searchDate = computed({
  get: () => {
    return [query.value.startTime, query.value.endTime];
  },
  set: (val) => {
    query.value.startTime = val ? val[0] : "";
    query.value.endTime = val ? val[1] : "";
  },
});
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
  if (
    !route.query.callbackStatus &&
    (!query.value.startTime || !query.value.endTime)
  ) {
    return message.warning(t('m24'));
  }
  if (
    Math.abs(dayjs(query.value.startTime).diff(query.value.endTime, "day")) > 30
  ) {
    return message.warning(t("m25"));
  }
  query.value.pageNo = 1;
  getList();
};
const restQuery = () => {
  query.value = {
    endTime: todayEnd,
    startTime: todayStart,
    callbackStatus: undefined,
    merchantOrder: "",
    orderStatus: undefined,
    pageNo: 1,
    pageSize: 20,
    platformOrder: "",
    timeType: "1",
    sourceType: undefined,
  };
  paginationConfig.current = 1;
};
const onReset = () => {
  restQuery();
  getList();
};
const getList = async () => {
  loading.value = true;
  paginationConfig.pageSize = query.value.pageSize;
  const res:any = await fetchWithdrawOrderInfoApi(query.value).finally(() => (loading.value = false));
  if (res.code === "1") {
    dataList.value = res.data || [];
    paginationConfig.total = res.total || 0;
  }
};
const exportDialog = ref(false);
const exportName=ref('')
const goExport = () => {
  router.push({ path: "/admin/export", query: { exportName: exportName.value } });
}
const getExport = async () => {
  // query.value.source = '2';
  // query.value.merchantCode = userCode.value;
  loading.value = true;
  const res:any = await exportWithdrawOrderInfoApi(query.value).finally(() => (loading.value = false));
  if (res.code === "1") {
    exportDialog.value = true;
    exportName.value=res.data
  }
}
const showDetail = async (value: any) => {
  orderDetail.value = value;
  orderDetailDialog.value = true;
};
const confirm = async (id: any) => {
  const res = await confirmSuccessApi({ id });
  if (res.code === "1") {
    message.success(t('m26'));
    getList();
  }
};
const changeDate = (val: any) => {
  if (val && Math.abs(dayjs(val[0]).diff(val[1], "day")) > 30) {
    message.warning(t('m25'));
  }
};
onMounted(() => {
  getPublicStatus();
  getList();
});
</script>

<style lang="scss" scoped>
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
@/hooks/useOrder.hook
