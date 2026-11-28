<template>
  <div class="Temp_C">
    <a-row class="mb5">
      <a-col :span="3">
        <a-input v-trim
          v-model:value="query.memberId"
          :placeholder="$t('m1')"
          :style="searchStyle"
        />
      </a-col>
      <a-col :span="3">
        <a-input v-trim
          v-model:value="query.externalMemberId"
          :style="searchStyle"
          :placeholder="$t('m2')"
        />
      </a-col>
      <a-col :span="3">
        <a-input v-trim
          v-model:value="query.memberAccount"
          :placeholder="$t('m3')"
          :style="searchStyle"
        />
      </a-col>
      <a-col :span="3">
        <a-select
          ref="select"
          :placeholder="$t('m4')"
          v-model:value="query.status"
          :style="searchStyle"
        >
          <a-select-option v-for="(item, key) in statusMap" :value="key">{{
            item
          }}</a-select-option>
        </a-select>
      </a-col>
      <a-col :span="3">
        <a-select
          ref="select"
          :placeholder="$t('m5')"
          v-model:value="query.buyStatus"
          :style="searchStyle"
        >
          <a-select-option v-for="(item, key) in buySellStatusMap" :value="key">{{
            item
          }}</a-select-option>
        </a-select>
      </a-col>
      <a-col :span="3">
        <a-select
          ref="select"
          :placeholder="$t('m6')"
          v-model:value="query.sellStatus"
          :style="searchStyle"
        >
          <a-select-option v-for="(item, key) in buySellStatusMap" :value="key">{{
            item
          }}</a-select-option>
        </a-select>
      </a-col>
      <a-col :span="3" class="c-row c-row-bottom">
        <a-button
          class="mr15"
          type="primary"
          :icon="h(SearchOutlined)"
          @click="getList(1)"
          >{{ $t("publicSearch") }}</a-button
        >
        <a-button type="primary" :icon="h(RedoOutlined)" @click="resetQuery">{{
          $t("publicReset")
        }}</a-button>
      </a-col>
    </a-row>

    <a-table
      size="small"
      :loading="loading"
      @change="handleTableChange"
      :dataSource="dataSource"
      :columns="columns"
      bordered
      :pagination="pagination"
    >
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'status'">
          <div>{{ statusMap[record.status] }}</div>
        </template>
        <template v-if="column.key === 'buyStatus'">
          <div>{{ buySellStatusMap[record.buyStatus] }}</div>
        </template>
        <template v-if="column.key === 'sellStatus'">
          <div>{{ buySellStatusMap[record.sellStatus] }}</div>
        </template>
        <template v-if="column.key === 'realName'">
          <div>{{ record.realName || "-" }}</div>
        </template>
        <!-- <template v-if="column.key === 'payType'">
          <div>{{ payTypeStatus[record.payType] }}</div>
        </template>
        <template v-if="column.key === 'orderStatus'">
          <div>{{ orderStatus[record.orderStatus] }}</div>
        </template>
        <template v-if="column.key === 'tradeCallbackStatus'">
          <div>{{ callbackStatus[record.tradeCallbackStatus] }}</div>
        </template> -->
        <!-- <template v-else-if="column.key === 'operation'"> -->
          <!-- <a-button
            type="primary"
            danger
            @click="showDetail(record)"
            :loading="loading"
            >{{ $t('publicLook') }}</a-button
          > -->
        <!-- </template> -->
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
      <div class="name">{{ $t('order.remark') }}</div>
      <div class="val">{{ orderDetail?.tradeCallbackTime }}</div>
    </div>
    <h2>{{ $t('publicRemark') }}</h2>
    <div class="val">{{ orderDetail?.remark }}</div>
  </a-modal>
</template>

<script lang="ts" setup>
import { memberInfoAdminList } from "@/api/member";
import {  h, onMounted, reactive, ref } from "vue";
import { message } from "ant-design-vue";
import {  searchStyle } from "@/plugins/dataMap";
import { SearchOutlined, RedoOutlined } from "@ant-design/icons-vue";
import { useRoute } from "vue-router";
import dayjs from "dayjs";
import { useTableData } from "@/hooks/useTableData.hook";
import { useUser } from "@/hooks/useUser.hook";
import { useI18n } from "vue-i18n";
import { $toRef } from "vue/macros";
const { t } = useI18n();
const { userInfo, getUser } = useUser();
const userCode=ref<any>();
const statusMap = ref<any>({
  0: t('m17'),
  1: t('m18'),
})
const buySellStatusMap = ref<any>({
  0: t('m19'),
  1: t('m20'),
})
const query = ref<any>({
  asc: false,
  column: '',
  pageNo: 1,
  pageSize: 20,
  memberId: '',
  externalMemberId: '',
  memberAccount: '',
  status: null,
  buyStatus: null,
  sellStatus: null,
  firstPage: true,
  lastPage:false,
  direction: '', //翻页方向："next" 下一页，"prev" 上一页。首页/尾页请求时应为空
  nextColValue: '',//下一页所需列值（上次 extent 中返回的 nextColValue）。仅在 direction="next" 时需要 
  nextCursorId: '',//下一页所需主键 ID（上次 extent 中返回的 nextCursorId）。仅在 direction="next" 时需要 
  prevColValue: '',//上一页所需列值（上次 extent 中返回的 prevColValue）。仅在 direction="prev" 时需要
  prevCursorId: '',//上一页所需主键 ID（上次 extent 中返回的 prevCursorId）。仅在 direction="prev" 时需要
});
const columns = ref([
  {
    title: t('m7'),
    dataIndex: "id",
    key: "id",
    align: "center",
  },
  {
    title: t('m207'),
    dataIndex: "memberId",
    key: "memberId",
    align: "center",
  },
  {
    title: t('m8'),
    dataIndex: "memberAccount",
    key: "memberAccount",
    align: "center",
  },
  {
    title: t('m9'),
    dataIndex: "realName",
    key: "realName",
    align: "center",
  },
  {
    title: t('m10'),
    dataIndex: "rechargeNum",
    key: "rechargeNum",
    align: "center",
    sorter: true,
  },
  {
    title: t('m11'),
    dataIndex: "rechargeTotalAmount",
    key: "rechargeTotalAmount",
    align: "center",
    sorter: true,
  },
  {
    title: t('m12'),
    dataIndex: "withdrawNum",
    key: "withdrawNum",
    align: "center",
    sorter: true,
  },
  {
    title: t('m13'),
    dataIndex: "withdrawTotalAmount",
    key: "withdrawTotalAmount",
    align: "center",
    sorter: true,
  },
  {
    title: t('m14'),
    dataIndex: "status",
    key: "status",
    align: "center",
  },
  {
    title: t('m15'),
    dataIndex: "buyStatus",
    key: "buyStatus",
    align: "center",
  },
  {
    title: t('m16'),
    dataIndex: "sellStatus",
    key: "sellStatus",
    align: "center",
  },
]);
const {
  dataSource,
  extendData,
  pagination,
  loading,
  response,
  handleTableChange,
  getList,
  resetQuery,
} = useTableData({
  query,
  api: memberInfoAdminList,
  fetchType: 1,
  defaultPageSize: 10,
  filterRules: [],
});
// const paginationConfig = reactive({
//     pageSizeOptions: ["10", "20", "50", "100"],
//     showSizeChanger: true,
//     total: 0,
//     current: 1,
//     showTotal: (total:any) =>`一共 ${total} 条`,
//   })

const isChange = ref(false)
const orderDetail = ref<any>({});
const orderDetailDialog = ref(false);
// const loading = ref(false);
// const dataList = ref<any>([]);

// const columnVal=ref("");
// const sortVal=ref("");
// const getChange = (pag: { pageSize: number; current: number },filters:any, sorter:any) => {
//   paginationConfig.current = pag.current;
//   paginationConfig.pageSize = pag.pageSize;
//   query.value.pageNo = pag.current;
//   query.value.pageSize = pag.pageSize;
//   const { columnKey, order } = sorter;
//   if(columnVal.value === columnKey){
//     paginationConfig.current = pag.current;
//       query.value.pageNo = pag.current;
//     if(sortVal.value!=order){
//       paginationConfig.current = 1;
//       query.value.pageNo = 1;
//     }
//   }else{
//     if(order) {
//       paginationConfig.current = 1;
//       query.value.pageNo = 1;
//     }
//   }
//   if(order==undefined){
//     query.value.asc = '';
//     query.value.column = '';
//     columnVal.value = "";
//     sortVal.value = "";
//     isChange.value = false;
//   }else{
//     query.value.column = columnKey;
//     columnVal.value = columnKey;
//     sortVal.value = order;
//     query.value.asc = Boolean(order === "ascend");
//     isChange.value = true;
//   }
//   getList();
// };
// const search = async () => {
//   query.value.pageNo = 1;
//   getList();
// // };
// const restQuery = () => {
//   query.value = {
//     asc: '',
//     column: '',
//     pageNo: 1,
//     pageSize: 20,
//     memberId: '',
//     externalMemberId: '',
//     memberAccount: '',
//     status: null,
//     buyStatus: null,
//     sellStatus: null,
//   };
//   paginationConfig.current = 1;
// };
// const onReset = () => {
//   restQuery();
//   getList();
// };
// const getList = async () => {
//   loading.value = true;
//   paginationConfig.pageSize = query.value.pageSize;
//   const res = await memberInfoAdminList(query.value).finally(() => (loading.value = false));
//   if (res.code === "1") {
//     dataList.value = res.data || [];
//     paginationConfig.total = res.total || 0;
//     if(!isChange.value){
//       paginationConfig.current = query.pageNo;
//     }
//     isChange.value = false
//   }
// };
onMounted(() => {
  getUser();
  getList();
});
</script>

<style lang="scss" scoped>
.Temp_C {
  background-color: #fff;
  padding: 15px;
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
@/hooks/useOrder.hook
