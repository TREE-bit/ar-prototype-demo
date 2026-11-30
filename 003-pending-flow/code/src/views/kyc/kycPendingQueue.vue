<!-- 待拉取队列（统一页面，含 OTP 与 APP 两种协议）
  替代：卖出KYC待拉取列表（两个页签）、KYC卖出申诉待拉取列表、买入KYC待拉取列表、
       彩票工单待拉取列表、快捷提现-买入待拉取队列、自动交易待拉取列表
  需求：003 待拉取和流水页面字段优化 / 待拉取队列与交易流水-产品需求.md -->
<template>
  <div class="search">
    <h2>{{ $t("kycu_pendingTitle") }}</h2>
    <a-row>
      <a-col :span="4">
        <a-select
          class="searchstyle"
          mode="multiple"
          :maxTagCount="2"
          v-model:value="query.queueScenes"
          :options="sceneOptions"
          :placeholder="$t('m563') + $t('kycu_scene')"
          :allowClear="true"
        />
      </a-col>
      <a-col :span="3">
        <a-select
          class="searchstyle"
          v-model:value="query.tradeDirection"
          :options="directionOptions"
          :placeholder="$t('m563') + $t('kycu_direction')"
          :allowClear="true"
        />
      </a-col>
      <a-col :span="3">
        <a-select
          class="searchstyle"
          v-model:value="query.flowProtocol"
          :options="protocolOptions"
          :placeholder="$t('m563') + $t('kycu_protocol')"
          :allowClear="true"
        />
      </a-col>
      <a-col :span="3">
        <a-input v-trim v-model:value="query.memberId" class="searchstyle" :placeholder="$t('m562') + $t('c9')" allow-clear />
      </a-col>
      <a-col :span="3">
        <a-input v-trim v-model:value="query.kycId" class="searchstyle" :placeholder="$t('m562') + 'KYC ID'" allow-clear />
      </a-col>
      <a-col :span="3">
        <a-select
          class="searchstyle"
          show-search
          v-model:value="query.bankCode"
          :options="groupList"
          :placeholder="$t('m563') + $t('m582')"
          :allowClear="true"
        />
      </a-col>
      <a-col :span="3">
        <a-input v-trim v-model:value="query.upiId" class="searchstyle" :placeholder="$t('m562') + 'UPI ID'" allow-clear />
      </a-col>
      <a-col :span="3">
        <a-input v-trim v-model:value="query.phoneNumber" class="searchstyle" :placeholder="$t('m562') + $t('m591')" allow-clear />
      </a-col>
      <a-col :span="3">
        <a-input v-trim v-model:value="query.relOrderNo" class="searchstyle" :placeholder="$t('m562') + $t('kycu_relOrderNo')" allow-clear />
      </a-col>
      <a-col :span="3">
        <a-input v-trim v-model:value="query.utr" class="searchstyle" :placeholder="$t('m562') + 'UTR'" allow-clear />
      </a-col>
      <a-col :span="3">
        <a-input v-trim v-model:value="query.extChannelName" class="searchstyle" :placeholder="$t('m562') + $t('n1276')" allow-clear />
      </a-col>
      <a-col :span="3">
        <a-input v-trim v-model:value="query.extChannelCode" class="searchstyle" :placeholder="$t('m562') + $t('n1278')" allow-clear />
      </a-col>
      <a-col :span="3">
        <a-select
          class="searchstyle"
          v-model:value="query.linkStatus"
          :options="linkStatusOptions"
          :placeholder="$t('m563') + $t('n727')"
          :allowClear="true"
        />
      </a-col>
      <a-col>
        <timeRange v-model:startTime="query.putTimeStart" v-model:endTime="query.putTimeEnd" :title="$t('m224')" :type="1" />
      </a-col>
      <a-col>
        <timeRange v-model:startTime="query.lastPullTimeStart" v-model:endTime="query.lastPullTimeEnd" :title="$t('m809')" :type="1" />
      </a-col>
      <a-col>
        <a-button type="primary" :icon="h(SearchOutlined)" @click="search">{{ $t("search") }}</a-button>
        <a-button type="primary" @click="reset">{{ $t("reset") }}</a-button>
      </a-col>
    </a-row>
  </div>
  <a-table
    :dataSource="dataSource"
    :columns="columns"
    :pagination="pagination"
    :loading="loading"
    :scroll="{ x: '100%', y: getTabH + 'px' }"
    @change="handleTableChange"
    bordered
    :row-key="(record: any) => record.id ?? JSON.stringify(record)"
  >
    <template #bodyCell="{ column, record }">
      <!-- 不适用该场景的列：固定显示「-」 -->
      <template v-if="!pendingApplies(String(column.key), record)">-</template>

      <template v-else-if="column.key === 'queueScene'">
        <a-tag :color="sceneColorMap[queueSceneMap[record.queueScene]]">{{ $t(queueSceneMap[record.queueScene] || '-') }}</a-tag>
      </template>

      <template v-else-if="column.key === 'flowProtocol'">
        <a-tag :color="pendingProtocolOf(record) === 2 ? 'geekblue' : 'default'">{{ protocolMap[pendingProtocolOf(record)] }}</a-tag>
      </template>

      <template v-else-if="column.key === 'tradeDirection'">
        {{ directionMap[record.tradeDirection] ? $t(directionMap[record.tradeDirection]) : '-' }}
      </template>

      <!-- 会员ID：卖出快捷一格多个，逗号分隔，逐个换行 -->
      <template v-else-if="column.key === 'memberId'">
        <template v-if="record.memberId">
          <div v-for="(id, i) in String(record.memberId).split(',')" :key="i">
            <a-button type="link" style="padding: 0" @click="showMember(id)">{{ id }}</a-button>
            <CopyOutlined class="copyId" @click="$copyId(id)" />
          </div>
        </template>
        <span v-else>-</span>
      </template>

      <template v-else-if="column.key === 'merchantMemberIds'">
        <a-tooltip v-if="record.merchantMemberIds">
          <template #title>
            {{ record.merchantMemberIds }}
            <CopyOutlined class="copyId" @click="$copyId(record.merchantMemberIds)" />
          </template>
          <div class="toopTipStyle">{{ record.merchantMemberIds }}</div>
        </a-tooltip>
        <span v-else>-</span>
      </template>

      <!-- KYC ID：自动交易读 newKycId，带 (NEW) -->
      <template v-else-if="column.key === 'kycId'">
        <template v-if="kycIdOf(record)">
          {{ kycIdOf(record) }}<span v-if="isNewKycId(record)"> (NEW)</span>
          <CopyOutlined class="copyId" @click="$copyId(kycIdOf(record))" />
        </template>
        <span v-else>-</span>
      </template>

      <!-- 可复制的长文本 -->
      <template v-else-if="['extChannelName', 'extChannelCode', 'utr', 'phoneNumber'].includes(String(column.key))">
        <a-tooltip v-if="record[String(column.key)]">
          <template #title>{{ record[String(column.key)] }}</template>
          <div class="toopTipStyle">
            {{ record[String(column.key)] }}
            <CopyOutlined class="copyId" @click="$copyId(record[String(column.key)])" />
          </div>
        </a-tooltip>
        <span v-else>-</span>
      </template>

      <!-- UPI ID：内部卖出、卖出快捷点击打开关联订单列表 -->
      <template v-else-if="column.key === 'upiId'">
        <a-tooltip v-if="record.upiId">
          <template #title>{{ record.upiId }}</template>
          <div class="toopTipStyle">
            <a-button v-if="[4, 5].includes(Number(record.queueScene))" type="link" style="padding: 0" @click="showUpi(record)">{{ record.upiId }}</a-button>
            <span v-else>{{ record.upiId }}</span>
            <CopyOutlined class="copyId" @click="$copyId(record.upiId)" />
          </div>
        </a-tooltip>
        <span v-else>-</span>
      </template>

      <!-- 关联订单号：买入场景是买入订单号，自动交易是撮合订单号（加「撮合」标记）；两者都可点进撮合 -->
      <template v-else-if="column.key === 'relOrderNo'">
        <template v-if="record.relOrderNo">
          <a-tag v-if="relOrderKind(record) === 'match'" color="purple" style="margin-right: 4px">{{ $t("kycu_matchShort") }}</a-tag>
          <a-button v-if="relOrderKind(record) !== 'sell'" type="link" style="padding: 0" @click="goAssemble(record)">{{ record.relOrderNo }}</a-button>
          <span v-else>{{ record.relOrderNo }}</span>
          <CopyOutlined class="copyId" @click="$copyId(record.relOrderNo)" />
        </template>
        <span v-else>-</span>
      </template>

      <template v-else-if="column.key === 'linkStatus'">
        <a-badge :color="record.linkStatus == 1 ? 'green' : 'red'" :text="record.linkStatus == 1 ? $t('kycu_linked') : $t('kycu_unlinked')" />
      </template>

      <!-- 次数类：空值显示 0 -->
      <template v-else-if="['pullTimes', 'successPullTimes', 'waterCount'].includes(String(column.key))">
        {{ record[String(column.key)] ?? 0 }}
      </template>

      <template v-else-if="column.key === 'token'">
        <a-tooltip v-if="record.token" :overlayStyle="{ width: 'auto', maxWidth: 'none' }">
          <template #title>
            <div style="width: 440px; height: 200px; overflow-y: auto">{{ record.token }}</div>
          </template>
          <div class="toopTipStyle3">{{ record.token }}</div>
        </a-tooltip>
        <span v-else>-</span>
      </template>

      <template v-else>
        {{ show(record[String(column.dataIndex)]) }}
      </template>
    </template>
  </a-table>

  <!-- 会员详情 -->
  <a-modal v-model:open="detailModel" :footer="null" wrap-class-name="full-modal" width="100%">
    <memberDetail v-if="detailModel" :memberID="detailId.memberId" :id="detailId.id" />
  </a-modal>
  <!-- UPI 关联订单 -->
  <a-modal v-model:open="upiModel" :footer="null" wrap-class-name="full-modal" width="100%">
    <kycWaitRecWithUpi v-if="upiModel" :upiInfo="upiInfo" />
  </a-modal>
</template>

<script lang="ts" setup>
import { onMounted, ref, h, computed } from "vue";
import { SearchOutlined } from "@ant-design/icons-vue";
import { useI18n } from "vue-i18n";
import router from "@/router";
import { getKycBankCodeList } from "@/api/kycConfig.api";
import { kycPendingQueueListPage } from "@/api/kycUnified.api";
import memberDetail from "@/components/Member/memberDetail.vue";
import kycWaitRecWithUpi from "./components/kycWaitRecWithUpi.vue";
import { useTabHeight } from "@/hooks/useTabHeight.hooks";
import { useTableData } from "@/hooks/useTableData.hook";
import {
  queueSceneMap,
  directionMap,
  sceneColorMap,
  pendingApplies,
  kycIdOf,
  isNewKycId,
  relOrderKind,
  protocolMap,
  pendingProtocolOf,
} from "./kycUnified.data";

const { t } = useI18n();
const { getTabH } = useTabHeight();

const initQuery = () => ({
  asc: false,
  column: "",
  pageNo: 1,
  pageSize: 20,
  queueScenes: [] as number[], // 多选，空 = 全部
  flowProtocol: undefined, // 流水协议：1 OTP、2 APP
  tradeDirection: undefined, // 交易方向。不能叫 direction：useTableData 用 query.direction 做游标翻页方向
  memberId: undefined,
  kycId: undefined,
  bankCode: undefined,
  upiId: undefined,
  phoneNumber: undefined,
  relOrderNo: undefined,
  utr: undefined,
  extChannelName: undefined,
  extChannelCode: undefined,
  linkStatus: undefined,
  // 添加时间：每条 KYC 链接都有，可筛选但不默认当天（2026-11-30 确认）
  putTimeStart: "",
  putTimeEnd: "",
  lastPullTimeStart: "",
  lastPullTimeEnd: "",
});
const query = ref<any>(initQuery());

const sceneOptions = computed(() =>
  Object.entries(queueSceneMap).map(([value, key]) => ({ value: Number(value), label: t(key) })),
);
const directionOptions = computed(() =>
  Object.entries(directionMap).map(([value, key]) => ({ value: Number(value), label: t(key) })),
);
const protocolOptions = Object.entries(protocolMap).map(([value, label]) => ({ value: Number(value), label }));
const linkStatusOptions = computed(() => [
  { value: 1, label: t("kycu_linked") },
  { value: 0, label: t("kycu_unlinked") },
]);

const col = (title: string, key: string, width = 150, extra: any = {}) => ({
  title,
  dataIndex: key,
  key,
  align: "center",
  width,
  ...extra,
});
const columns: any = [
  col(t("kycu_scene"), "queueScene", 110, { fixed: "left" }),
  col(t("kycu_direction"), "tradeDirection", 90),
  col(t("kycu_protocol"), "flowProtocol", 90),
  col(t("c9"), "memberId", 160),
  col(t("m207"), "merchantMemberIds", 160),
  col(t("n1276"), "extChannelName", 150),
  col(t("n1278"), "extChannelCode", 150),
  col("KYC ID", "kycId", 170),
  col(t("m582"), "bankCode", 130),
  col("UPI ID", "upiId", 190),
  col(t("m591"), "phoneNumber", 140),
  col(t("kycu_relOrderNo"), "relOrderNo", 190),
  col("UTR", "utr", 160),
  col(t("n727"), "linkStatus", 110),
  col(t("n1120"), "progressOrder", 100),
  col(t("m810"), "pullTimes", 100),
  col(t("n413"), "successPullTimes", 110),
  col(t("n1539"), "waterCount", 100),
  col(t("publicStartTime"), "startTime", 170),
  col(t("m224"), "putTime", 170),
  col(t("m809"), "lastPullTime", 170),
  col(t("m950"), "unLinkTime", 170),
  col("Token", "token", 240),
];

const { dataSource, pagination, loading, handleTableChange, getList } = useTableData({
  query,
  api: kycPendingQueueListPage,
  defaultPageSize: 20,
  fetchType: 2, // 普通分页：待拉取队列数据量小，需要总条数
});

const show = (v: any) => (v === undefined || v === null || v === "" ? "-" : v);
const search = () => getList(1);
const reset = () => {
  query.value = initQuery();
  getList(1);
};

// 会员详情
const detailModel = ref(false);
const detailId = ref<any>({ id: 0, memberId: 0 });
const showMember = (id: any) => {
  detailModel.value = true;
  detailId.value.id = id;
};

// UPI 关联订单（沿用现有弹框组件）
const upiModel = ref(false);
const upiInfo = ref<any>({ upiId: undefined });
const showUpi = (record: any) => {
  upiModel.value = true;
  upiInfo.value.upiId = record.upiId;
};

// 关联订单号 → 撮合页
//   买入订单号：query.recharge（沿用 waitRecBuy.vue）
//   撮合订单号：query.platformOrder（撮合页按撮合单号查询）
const goAssemble = (record: any) => {
  const query = relOrderKind(record) === "match" ? { platformOrder: record.relOrderNo } : { recharge: record.relOrderNo };
  router.push({ path: "/order/assemble/index", query });
};

const groupList = ref<any[]>([]);
const getGroupList = async () => {
  const res: any = await getKycBankCodeList();
  if (res && res.code === "1") {
    groupList.value = res.data.map((item: any) => ({ value: item, label: item }));
  }
};

onMounted(() => {
  getGroupList();
  getList(1);
  getTabH.value = useTabHeight(3, 90).getTabH.value;
});
</script>

<style lang="less" scoped>
:deep(.ant-picker-range-separator) {
  display: none;
}
</style>
