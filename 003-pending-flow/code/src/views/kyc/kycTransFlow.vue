<!-- 交易流水（统一页面，含 OTP 与 APP 两种协议）
  替代：卖出交易流水（主页签，含内部卖出与卖出快捷）、买入申诉流水、快捷提现-买入流水、
       自动交易买入流水、自动交易卖出流水、彩票工单交易流水
  需求：003 待拉取和流水页面字段优化 / 待拉取队列与交易流水-产品需求.md -->
<template>
  <div class="search">
    <h2>{{ $t("kycu_flowTitle") }}</h2>
    <a-row>
      <a-col :span="4">
        <a-select
          class="searchstyle"
          mode="multiple"
          :maxTagCount="2"
          v-model:value="query.flowScenes"
          :options="sceneOptions"
          :placeholder="$t('m563') + $t('kycu_scene')"
          :allowClear="true"
        />
      </a-col>
      <a-col :span="3">
        <a-select class="searchstyle" v-model:value="query.tradeDirection" :options="directionOptions" :placeholder="$t('m563') + $t('kycu_direction')" :allowClear="true" />
      </a-col>
      <a-col :span="3">
        <a-select class="searchstyle" v-model:value="query.flowProtocol" :options="protocolOptions" :placeholder="$t('m563') + $t('kycu_protocol')" :allowClear="true" />
      </a-col>
      <a-col :span="3"><a-input v-trim v-model:value="query.kycId" class="searchstyle" :placeholder="$t('m562') + 'KYC ID'" allow-clear /></a-col>
      <a-col :span="3"><a-input v-trim v-model:value="query.utr" class="searchstyle" :placeholder="$t('m562') + 'UTR'" allow-clear /></a-col>
      <a-col :span="3"><a-input v-trim v-model:value="query.orderNo" class="searchstyle" :placeholder="$t('m562') + $t('l90')" allow-clear /></a-col>
      <a-col :span="3">
        <a-select class="searchstyle" show-search v-model:value="query.bankCode" :options="groupList" :placeholder="$t('m563') + $t('m582')" :allowClear="true" />
      </a-col>
      <a-col :span="3">
        <a-select class="searchstyle" v-model:value="query.isMatch" :options="mapOptions(isMatchTextMap)" :placeholder="$t('m563') + $t('m695')" :allowClear="true" />
      </a-col>

      <!-- 展开后显示的其余条件 -->
      <template v-if="expand">
        <a-col :span="3" v-for="f in textFields" :key="f.key">
          <a-input v-trim v-model:value="query[f.key]" class="searchstyle" :placeholder="$t('m562') + f.label" allow-clear />
        </a-col>
        <a-col :span="3" v-for="f in selectFields" :key="f.key">
          <a-select class="searchstyle" v-model:value="query[f.key]" :options="f.options" :placeholder="$t('m563') + f.label" :allowClear="true" />
        </a-col>
      </template>

      <!-- 时间：时间类型 + 区间，默认交易时间当天（2026-11-30 确认） -->
      <a-col>
        <a-select v-model:value="query.timeType" :options="timeTypeOptions" style="width: 100px" />
      </a-col>
      <a-col>
        <timeRange v-model:startTime="query.startTime" v-model:endTime="query.endTime" :type="1" />
      </a-col>
      <a-col>
        <a-button type="primary" :icon="h(SearchOutlined)" @click="search">{{ $t("search") }}</a-button>
        <a-button type="primary" @click="reset">{{ $t("reset") }}</a-button>
        <a-button type="link" @click="expand = !expand">
          {{ expand ? $t("kycu_collapse") : $t("kycu_expand") }}
          <ArrowUpOutlined v-if="expand" />
          <ArrowDownOutlined v-else />
        </a-button>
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
      <template v-if="!flowApplies(String(column.key), record)">-</template>

      <template v-else-if="column.key === 'flowScene'">
        <a-tag :color="sceneColorMap[flowSceneMap[record.flowScene]]">{{ $t(flowSceneMap[record.flowScene] || '-') }}</a-tag>
      </template>
      <template v-else-if="column.key === 'flowProtocol'">
        <a-tag :color="flowProtocolOf(record) === 2 ? 'geekblue' : 'default'">{{ protocolMap[flowProtocolOf(record)] }}</a-tag>
      </template>
      <template v-else-if="column.key === 'tradeDirection'">
        <a-tag v-if="directionMap[record.tradeDirection]" :color="record.tradeDirection == 1 ? 'blue' : 'orange'">{{ $t(directionMap[record.tradeDirection]) }}</a-tag>
        <span v-else>-</span>
      </template>

      <!-- 会员ID：买入 / 卖出各一列；卖出会员ID 可多值，前两个 + ... -->
      <template v-else-if="['buyMemberId', 'sellMemberId'].includes(String(column.key))">
        <a-tooltip v-if="record[String(column.key)]">
          <template #title>
            <p v-for="(id, i) in String(record[String(column.key)]).split(',')" :key="i" style="margin: 0">
              <a-button type="link" class="copyContent" @click="showMember(id)">{{ id }}</a-button>
              <CopyOutlined class="copyId" @click="$copyId(id)" />
            </p>
          </template>
          <div v-for="(id, i) in String(record[String(column.key)]).split(',').slice(0, 2)" :key="i" class="toopTipStyle">
            <a-button type="link" class="copyContent" @click="showMember(id)">{{ id }}</a-button>
            <CopyOutlined class="copyId" @click="$copyId(id)" />
          </div>
          <div v-if="String(record[String(column.key)]).split(',').length > 2" class="more">...</div>
        </a-tooltip>
        <span v-else>-</span>
      </template>

      <!-- 申诉ID：带值打开申诉列表 -->
      <template v-else-if="column.key === 'appealId'">
        <template v-if="record.appealId">
          <a-button type="link" style="padding: 0" @click="goAppeal(record.appealId)">{{ record.appealId }}</a-button>
          <CopyOutlined class="copyId" @click="$copyId(record.appealId)" />
        </template>
        <span v-else>-</span>
      </template>

      <!-- 调用方编码：可多值 -->
      <template v-else-if="column.key === 'channelCode'">
        <template v-if="record.channelCode">
          <div v-for="(c, i) in String(record.channelCode).split(',')" :key="i">
            {{ c }}<CopyOutlined class="copyId" @click="$copyId(c)" />
          </div>
        </template>
        <span v-else>-</span>
      </template>

      <!-- UTR。原来下方的灰字 payeeFlag（会员收款 UPI ID）已拆成独立列 -->
      <template v-else-if="column.key === 'utr'">
        <a-tooltip v-if="record.utr">
          <template #title>
            <div>{{ record.utr }}<CopyOutlined class="copyId" @click="$copyId(record.utr)" /></div>
          </template>
          <div class="toopTipStyle">
            <span :style="String(record.utr).startsWith('UTR') ? 'color:#9d9d9d' : ''">{{ record.utr }}</span>
            <CopyOutlined class="copyId" @click="$copyId(record.utr)" />
          </div>
        </a-tooltip>
        <span v-else>-</span>
      </template>

      <!-- TID：DEFAULT 开头为默认值，区别样式、不可复制 -->
      <template v-else-if="column.key === 'tId'">
        <template v-if="record.tId">
          <span v-if="String(record.tId).startsWith('DEFAULT')" class="defaultTId">{{ record.tId }}</span>
          <span v-else>{{ record.tId }}<CopyOutlined class="copyId" @click="$copyId(record.tId)" /></span>
        </template>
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

      <!-- 其余可复制字段 -->
      <template v-else-if="copyKeys.includes(String(column.key))">
        <a-tooltip v-if="record[String(column.key)]">
          <template #title>{{ record[String(column.key)] }}</template>
          <div class="toopTipStyle">{{ record[String(column.key)] }}<CopyOutlined class="copyId" @click="$copyId(record[String(column.key)])" /></div>
        </a-tooltip>
        <span v-else>-</span>
      </template>

      <template v-else-if="column.key === 'recipientType'">
        {{ recipientTypeMap[record.recipientType] ? $t(recipientTypeMap[record.recipientType]) : '-' }}
      </template>
      <template v-else-if="column.key === 'amount'">
        {{ currency(record.amount || 0, false) }}
      </template>

      <template v-else-if="column.key === 'isMatch'">
        <a-badge v-if="isMatchTextMap[record.isMatch]" :color="[1, 2].includes(Number(record.isMatch)) ? 'green' : 'red'" :text="$t(isMatchTextMap[record.isMatch])" />
        <span v-else>-</span>
      </template>
      <template v-else-if="column.key === 'successFlag'">
        <a-badge :color="record.successFlag == 1 ? 'green' : 'red'" :text="record.successFlag == 1 ? $t('kycu_success') : $t('kycu_fail')" />
      </template>
      <!-- 是/否 类：1 绿 0 红；疑似UTR填错 反过来 1 红 -->
      <template v-else-if="['isPhonepeWakeUp', 'hasReceivedInfo'].includes(String(column.key))">
        <a-badge v-if="[0, 1].includes(Number(record[String(column.key)])) && record[String(column.key)] !== null" :color="record[String(column.key)] == 1 ? 'green' : 'red'" :text="record[String(column.key)] == 1 ? $t('yes') : $t('no')" />
        <span v-else>-</span>
      </template>
      <template v-else-if="column.key === 'misTypedUtr'">
        <span v-if="record.misTypedUtr == 1" class="tag-red">{{ $t("yes") }}</span>
        <span v-else-if="record.misTypedUtr == 0 && record.misTypedUtr !== null" class="tag-green">{{ $t("no") }}</span>
        <span v-else>-</span>
      </template>
      <template v-else-if="column.key === 'misTypedUtrCompleted'">
        <span :class="record.misTypedUtrCompleted == 1 ? 'tag-green' : 'tag-red'">{{ record.misTypedUtrCompleted == 1 ? $t("yes") : $t("no") }}</span>
      </template>
      <template v-else-if="column.key === 'misTypedUtrOrder'">
        <a-tooltip v-if="record.misTypedUtrOrder && record.misTypedUtrOrder.length">
          <template #title>
            <a-tag color="red" v-for="(o, i) in record.misTypedUtrOrder" :key="i" style="margin: 0 4px 4px 0">{{ o }}<CopyOutlined class="copyId" @click="$copyId(o)" /></a-tag>
          </template>
          <div class="toopTipStyle2">
            <a-tag color="red" v-for="(o, i) in record.misTypedUtrOrder" :key="i" style="margin: 0 4px 4px 0">{{ o }}<CopyOutlined class="copyId" @click="$copyId(o)" /></a-tag>
          </div>
        </a-tooltip>
        <span v-else>-</span>
      </template>
      <template v-else-if="column.key === 'replenishmentFlag'">
        <a-badge v-if="record.replenishmentFlag == 1" color="green" :text="$t('kycu_replenished')" />
        <span v-else>-</span>
      </template>

      <template v-else-if="column.key === 'operate'">
        <a-tag
          v-if="record.isMatch == 0"
          color="red"
          style="cursor: pointer"
          @click="openManualModal(record)"
          v-permission="'admin:matchingOrderAdmin:orderReplenishmentByWater1'"
          >{{ $t("m700") }}</a-tag
        >
      </template>

      <template v-else>{{ show(record[String(column.dataIndex)]) }}</template>
    </template>

    <template #summary>
      <SummaryBottom :summaryRows="summaryRows" :dynamicColumns="columns" :firstColumnLabel="'flowScene'" />
    </template>
  </a-table>

  <!-- 会员详情 -->
  <a-modal v-model:open="detailModel" :footer="null" wrap-class-name="full-modal" width="100%">
    <memberDetail v-if="detailModel" :memberID="detailId.memberId" :id="detailId.id" />
  </a-modal>

  <!-- 补单：内部卖出、卖出快捷、买入申诉、买入快捷的未匹配行 -->
  <a-modal v-model:open="manualModal" :title="$t('m700')" width="700px" @ok="submitManual" @cancel="closeManualModal">
    <a-form :model="manualForm" :label-col="{ span: 8 }" :wrapper-col="{ span: 16 }">
      <a-form-item :label="$t('l34')" required>
        <span>{{ manualForm.amount }}</span>
      </a-form-item>
      <a-form-item :label="manualOrderLabel" required>
        <a-input v-trim v-model:value="manualForm.orderNo" />
        <div class="config-tipMsg">{{ $t("n1335") }}</div>
      </a-form-item>
      <a-form-item :label="$t('n1396')">
        <a-radio-group v-model:value="manualForm.delayFinish">
          <a-radio :value="1">{{ $t("yes") }}</a-radio>
          <a-radio :value="0">{{ $t("no") }}</a-radio>
        </a-radio-group>
        <a-select
          v-if="manualForm.delayFinish == 1"
          v-model:value="manualForm.delayType"
          style="margin-top: 10px"
          :placeholder="$t('m563') + $t('n1397')"
          :options="Object.entries(delayTypeMap).map(([value, label]: [any, any]) => ({ value, label }))"
        />
      </a-form-item>
      <a-form-item :label="$t('n1399')">
        <a-radio-group v-model:value="manualForm.disableBuy">
          <a-radio :value="1">{{ $t("yes") }}</a-radio>
          <a-radio :value="0">{{ $t("no") }}</a-radio>
        </a-radio-group>
        <a-select
          v-if="manualForm.disableBuy == 1"
          v-model:value="manualForm.disableLimitType"
          style="margin-top: 10px"
          :placeholder="$t('m563') + $t('n1398')"
          :options="Object.entries(disableLimitTypeMap).map(([value, label]: [any, any]) => ({ value, label }))"
        />
      </a-form-item>
    </a-form>
  </a-modal>
</template>

<script lang="ts" setup>
import { onMounted, ref, h, computed } from "vue";
import { SearchOutlined, ArrowDownOutlined, ArrowUpOutlined } from "@ant-design/icons-vue";
import { useI18n } from "vue-i18n";
import { message } from "ant-design-vue";
import router from "@/router";
import { useRoute } from "vue-router";
import { getKycBankCodeList, matchingOrderAdminOrderReplenishmentByWater } from "@/api";
import { kycTransFlowListPage } from "@/api/kycUnified.api";
import { currency } from "@/utils/index";
import { delayTypeMap, disableLimitTypeMap } from "@/utils/publicData";
import { getStartAndEndOfDay } from "@/plugins/dataMap";
import memberDetail from "@/components/Member/memberDetail.vue";
import SummaryBottom from "@/components/Other/SummaryBottom.vue";
import { useTabHeight } from "@/hooks/useTabHeight.hooks";
import { useTableData } from "@/hooks/useTableData.hook";
import {
  flowSceneMap,
  directionMap,
  sceneColorMap,
  isMatchTextMap,
  recipientTypeMap,
  flowApplies,
  replenishWaterType,
  kycIdOf,
  isNewKycId,
  protocolMap,
  flowProtocolOf,
} from "./kycUnified.data";

const { t } = useI18n();
const { getTabH } = useTabHeight();
const [startIndiaTime, endIndiaTime] = getStartAndEndOfDay();

const initQuery = () => ({
  asc: false,
  column: "",
  pageNo: 1,
  pageSize: 20,
  flowScenes: [] as number[],
  flowProtocol: undefined, // 流水协议：1 OTP、2 APP
  tradeDirection: undefined, // 交易方向。不能叫 direction：useTableData 用 query.direction 做游标翻页方向
  buyMemberId: undefined,
  sellMemberId: undefined,
  kycId: undefined,
  appealId: undefined,
  orderNo: undefined, // 同时匹配 撮合 / 买入 / 卖出订单号
  channelCode: undefined,
  bankCode: undefined,
  phoneNumber: undefined,
  payer: undefined,
  recipient: undefined,
  bankCardNumber: undefined,
  ifscCode: undefined,
  cardOwnerName: undefined,
  utr: undefined,
  tId: undefined,
  transactionId: undefined,
  misTypedUtrOrder: undefined,
  recipientType: undefined,
  isMatch: undefined,
  successFlag: undefined,
  isPhonepeWakeUp: undefined,
  hasReceivedInfo: undefined,
  misTypedUtr: undefined,
  misTypedUtrCompleted: undefined,
  replenishmentFlag: undefined,
  timeType: "transactionTime", // transactionTime 交易时间 / pullTime 拉取时间
  startTime: startIndiaTime,
  endTime: endIndiaTime,
  // 游标分页（沿用现有流水页）
  firstPage: true,
  lastPage: false,
  direction: "", // 游标翻页方向，由 useTableData 维护
  nextColValue: "",
  nextCursorId: "",
  prevColValue: "",
  prevCursorId: "",
});
const query = ref<any>(initQuery());
const expand = ref(false);

const mapOptions = (map: Record<number, string>) =>
  Object.entries(map).map(([value, key]) => ({ value: Number(value), label: t(key) }));
const sceneOptions = computed(() => mapOptions(flowSceneMap));
const directionOptions = computed(() => mapOptions(directionMap));
const protocolOptions = Object.entries(protocolMap).map(([value, label]) => ({ value: Number(value), label }));
const yesNo = computed(() => [
  { value: 1, label: t("yes") },
  { value: 0, label: t("no") },
]);
const timeTypeOptions = computed(() => [
  { value: "transactionTime", label: t("m694") },
  { value: "pullTime", label: t("m869") },
]);
const textFields = computed(() => [
  { key: "buyMemberId", label: t("m149") },
  { key: "sellMemberId", label: t("m150") },
  { key: "appealId", label: t("m959") },
  { key: "channelCode", label: t("n1278") },
  { key: "phoneNumber", label: t("m591") },
  { key: "payer", label: t("n1280") },
  { key: "recipient", label: t("n1279") },
  { key: "bankCardNumber", label: t("n649") },
  { key: "ifscCode", label: "IFSC" },
  { key: "cardOwnerName", label: t("m662") },
  { key: "tId", label: "TID" },
  { key: "transactionId", label: t("n1509") },
  { key: "misTypedUtrOrder", label: t("n1333") },
]);
const selectFields = computed(() => [
  { key: "recipientType", label: t("b27"), options: mapOptions(recipientTypeMap) },
  { key: "successFlag", label: t("n1511"), options: [{ value: 1, label: t("kycu_success") }, { value: 0, label: t("kycu_fail") }] },
  { key: "isPhonepeWakeUp", label: t("n845"), options: yesNo.value },
  { key: "hasReceivedInfo", label: t("n848"), options: yesNo.value },
  { key: "misTypedUtr", label: t("n1332"), options: yesNo.value },
  { key: "misTypedUtrCompleted", label: t("n1412"), options: yesNo.value },
  { key: "replenishmentFlag", label: t("n316"), options: [{ value: 1, label: t("kycu_replenished") }] },
]);

const copyKeys = ["payeeFlag", "chOrderNo", "buyerOrderId", "sellerOrderId", "bankCode", "phoneNumber", "recipient", "ifscCode", "transactionId"];

const col = (title: string, key: string, width = 150, extra: any = {}) => ({ title, dataIndex: key, key, align: "center", width, ...extra });
const columns: any = [
  col(t("kycu_scene"), "flowScene", 110, { fixed: "left" }),
  col(t("kycu_direction"), "tradeDirection", 90),
  col(t("kycu_protocol"), "flowProtocol", 90),
  col(t("m149"), "buyMemberId", 160),
  col(t("m150"), "sellMemberId", 160),
  col("KYC ID", "kycId", 170),
  col(t("n1278"), "channelCode", 140),
  col(t("m959"), "appealId", 140),
  col(t("kycu_chOrderNo"), "chOrderNo", 180),
  col(t("n41"), "buyerOrderId", 190),
  col(t("n40"), "sellerOrderId", 190),
  col(t("b27"), "recipientType", 140),
  col(t("m582"), "bankCode", 130),
  col(t("m591"), "phoneNumber", 140),
  col(t("n1280"), "payer", 190),
  col(t("n1279"), "recipient", 190),
  col(t("m662"), "cardOwnerName", 150),
  col(t("n649"), "bankCardNumber", 170),
  col("IFSC", "ifscCode", 140),
  col(t("m692"), "amount", 130),
  col("UTR", "utr", 170),
  col(t("kycu_memberRecvUpi"), "payeeFlag", 190),
  col("TID", "tId", 170),
  col(t("n1509"), "transactionId", 170),
  col(t("n1510"), "originalStatus", 130),
  col(t("kycu_errorCode"), "backendErrorCode", 110),
  col(t("n1506"), "responseCode", 110),
  col(t("n1511"), "successFlag", 100),
  col(t("m695"), "isMatch", 110),
  col(t("n845"), "isPhonepeWakeUp", 130),
  col(t("n848"), "hasReceivedInfo", 120),
  col(t("n1332"), "misTypedUtr", 110),
  col(t("n1333"), "misTypedUtrOrder", 200),
  col(t("n1412"), "misTypedUtrCompleted", 110),
  col(t("n316"), "replenishmentFlag", 100),
  col(t("m694"), "transactionTime", 170),
  col(t("m869"), "pullTime", 170),
  col(t("kycu_updateTime"), "transactionUpdateTime", 170),
  col(t("operation"), "operate", 100, { fixed: "right" }),
];

const { dataSource, extendData, pagination, loading, handleTableChange, getList } = useTableData({
  query,
  api: kycTransFlowListPage,
  defaultPageSize: 20,
  // fetchType 默认 1 = 游标分页，沿用现有流水页（数据量大）
  afterFetch: (data) => data,
});

// 本页合计 / 总计（全部场景显示，2026-11-30 确认）
const summaryRows = computed(() => [
  { label: t("m54"), fields: { amount: Number(extendData.value?.pageAmountSum || 0) } },
  { label: t("m55"), fields: { amount: Number(extendData.value?.totalAmountSum || 0) } },
]);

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
// 申诉ID → 申诉订单列表
const goAppeal = (appealId: any) => {
  if (!router.hasRoute("_order_appeal_index")) return; // 无申诉订单菜单权限时不跳（沿用 kycRecords.vue）
  router.push({ name: "_order_appeal_index", query: { appealId } });
};

// 补单
const manualModal = ref(false);
const manualRecord = ref<any>({});
const initManual = () => ({
  amount: undefined as any,
  orderNo: undefined as any,
  utr: undefined as any,
  waterType: 1,
  orderReplenishmentSource: 2,
  delayConsumer: 0,
  delayFinish: 0,
  delayType: undefined,
  delayTime: undefined,
  disableBuy: 0,
  disableLimitType: undefined,
  disableLimitTime: undefined,
});
const manualForm = ref<any>(initManual());
// 买入方向记到买入订单号，卖出方向记到卖出订单号；标签与报错文案一致（修正现有卖出页报错写成「买入订单号」）
const manualOrderLabel = computed(() => (Number(manualRecord.value.tradeDirection) === 1 ? t("n41") : t("n40")));
const openManualModal = (record: any) => {
  manualRecord.value = record;
  manualForm.value = {
    ...initManual(),
    amount: record.amount,
    utr: record.utr,
    orderNo: Number(record.tradeDirection) === 1 ? record.buyerOrderId : record.sellerOrderId,
    waterType: replenishWaterType(record),
  };
  manualModal.value = true;
};
const closeManualModal = () => {
  manualModal.value = false;
  manualForm.value = initManual();
};
const submitManual = async () => {
  if (!manualForm.value.orderNo) return message.error(t("m562") + manualOrderLabel.value);
  if (manualForm.value.delayFinish && !manualForm.value.delayType) return message.error(t("m563") + t("n1397"));
  if (manualForm.value.disableBuy && !manualForm.value.disableLimitType) return message.error(t("m563") + t("n1398"));
  loading.value = true;
  const res: any = await matchingOrderAdminOrderReplenishmentByWater(manualForm.value).finally(() => (loading.value = false));
  if (res && res.code === "1") {
    message.success(t("s10"));
    closeManualModal();
    getList();
  } else if (res && res.code == "9007") {
    message.error(t("n1474"));
    closeManualModal();
  }
};

const groupList = ref<any[]>([]);
const getGroupList = async () => {
  const res: any = await getKycBankCodeList();
  if (res && res.code === "1") {
    groupList.value = res.data.map((item: any) => ({ value: item, label: item }));
  }
};

// 外部跳入（沿用现有入口参数，避免申诉订单列表等页面的跳转失效）
//   buyAutoAppealPhone：申诉订单列表 → 原「买入申诉流水」，带手机号、不限时间
//   sellKycId：原「卖出交易流水」入口，带 KYC ID、不限时间
const route = useRoute();
const applyRouteQuery = () => {
  const { buyAutoAppealPhone, sellKycId } = route.query as Record<string, string | undefined>;
  if (buyAutoAppealPhone) {
    Object.assign(query.value, { flowScenes: [2], phoneNumber: buyAutoAppealPhone, startTime: "", endTime: "" });
  }
  if (sellKycId) {
    Object.assign(query.value, { flowScenes: [5, 6], kycId: sellKycId, startTime: "", endTime: "" });
  }
};

onMounted(() => {
  applyRouteQuery();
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
