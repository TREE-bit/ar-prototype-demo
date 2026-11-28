<template>
  <div class="Temp_C">
     <h2>{{ $t('m188') }}</h2>
    <a-row class="mb5">
      <a-col :span="3">
        <a-input v-trim
          :style="searchStyle"
          v-model:value="query.exportName"
          :placeholder="$t('m30') +$t('m193')"
        />
      </a-col>
      <a-col :span="3">
        <a-select
          ref="select"
          :placeholder="$t('m31') +$t('m14')"
          v-model:value="query.exportStatus"
          :style="searchStyle"
          :options="Object.entries(exportStatusMap).map(([key, value]) => ({ label: value, value: Number(key) }))"
          ></a-select>
      </a-col>
      <a-col >
        <timeRange v-model:startTime="query.exportTimeStart" v-model:endTime="query.exportTimeEnd" :title="$t('m192')" :type="1"/>
      </a-col>
      <a-col>
        <a-button
          type="primary"
          :icon="h(SearchOutlined)"
          style="margin-left: 10px"
          @click="getList(1)"
          >{{ $t("publicSearch") }}</a-button
        >
        <a-button type="primary" @click="reset" style="margin-left: 10px">{{
          $t("publicReset")
        }}</a-button>
      </a-col>
    </a-row>
  </div>
  <a-table
    size="middle"
    :dataSource="dataSource"
    :columns="columns"
    :pagination="paginationConfig"
    :scroll="{ x: '100%'}"
    @change="getChange"
    bordered
  >
    <template #bodyCell="{ column, record }">
      <template v-if="column.key === 'exportUser'">
        <a-tooltip v-if="record.exportUser">
          <template #title>
            {{ record.exportUser }}
          </template>
          <div class="toopTipStyle">{{ record.exportUser }}</div>
        </a-tooltip>
        <div v-else>-</div>
      </template>
      <template v-if="column.key === 'exportType'">
        {{ exportTypeMap[record.exportType] }}
      </template>
      <template v-if="column.key === 'exportStatus'">
        {{ exportStatusMap[record.exportStatus] }}
      </template>

      <template v-if="column.key === 'exportTime'">
        {{ record.exportTime || '-' }}
      </template>
      <template v-if="column.key === 'exportFinishTime'">
        {{ record.exportFinishTime || '-' }}
      </template>
      <template v-if="column.key === 'exportName'">
        <a-tooltip v-if="record.exportName">
          <template #title>
            <div class="linkTextType">
              {{ record.exportName }}.xlsx
            </div>
          </template>
          <div class="toopTipStyle2 linkTextType">{{ record.exportName }}.xlsx</div>
        </a-tooltip>
        <div v-else>-</div>
      </template>
      <template v-if="column.key === 'operate'">
        <a-button  size="small" v-permission="'adminExport:m189'" v-if="record.exportStatus == 1" type="primary" @click="downloadExport(record)">
          {{ $t("m189") }}
        </a-button>
        <span v-else>-</span>
      </template>
    </template>
  </a-table>
</template>

<script lang="ts" setup>
import { ref, h, onActivated, onDeactivated, onMounted, onUnmounted, reactive } from "vue";
import {
  timeType,
  todayStart,
  todayEnd,
  searchStyle,
  usePagination,
  indiaTimes,
} from "@/plugins/dataMap";
import { SearchOutlined, LoadingOutlined } from "@ant-design/icons-vue";
import { useI18n } from "vue-i18n";
import { exportListPage,getExportUrl } from "@/api/admin/export.api";
import { useRoute } from "vue-router";
import { message } from "ant-design-vue";
const route = useRoute();
const resultData = ref({});
const router = useRoute();
const { t } = useI18n();
const query = ref<any>({
  column: '',
  asc: true,
  pageNo: 1,
  pageSize: 20,
  exportName: route.query.exportName || undefined,
  exportStatus: undefined,
  exportTimeStart: route.query.exportName ? '' : indiaTimes.sStart,
  exportTimeEnd: route.query.exportName ? '' : indiaTimes.sEnd,
});

const exportTypeMap:any = {
    28:t('m194'),//代付订单导出
    29:t('m195'),//代收订单导出
    30:t('m196'),//账变记录导出
}
const exportStatusMap:any = {
    0:t('m118'),//处理中
    1:t('userS1'),//成功
    2:t('m119'),//失败
}
const columns:any = [
    {
      title: t("m190"),
      dataIndex: "index",
      key: "index",
      align: "center",
      width: 90,
      customRender: ({ index }:{index:any}) => index + 1,
    },
    {
      title: t('m191'),
      dataIndex: "exportType",
      key: "exportType",
      align:"center",
      width: 100,
    },
    {
      title: t('m193'),
      dataIndex: "exportName",
      key: "exportName",
      align:"center",
      width: 160,
    },
    {
      title: t('m14'),
      dataIndex: "exportStatus",
      key: "exportStatus",
      align:"center",
      width: 100,
    },
    {
      title: t('m113'),
      dataIndex: "exportUser",
      key: "exportUser",
      align:"center",
      width: 100,
    },
    {
      title: t('m192'),
      dataIndex: "exportTime",
      key: "exportTime",
      align:"center",
      width: 120,
    },
    {
      title: t('orderColumns8'),
      dataIndex: "exportFinishTime",
      key: "exportFinishTime",
      align:"center",
      width: 120,
    },
    {
      title: t('orderColumns12'),
      dataIndex: "operate",
      key: "operate",
      align:"center",
      width: 60,
    },
  ];
const loading = ref(false);
const dataSource = ref([]);
let refreshTimer: ReturnType<typeof setInterval> | null = null;
const hasProcessingExport = () => dataSource.value.some((item: any) => item.exportStatus == 0);
const paginationConfig = reactive({
  total: 0,
  current: 1,
  pageSize: 20,
  showSizeChanger: false,
  showTotal: (total: any) => t("total", [total]),
})
const getList = async (isFirst:any = null) => {
  if (isFirst) {
    query.value.pageNo = 1;
    paginationConfig.current = 1;
  }
  loading.value = true;
  paginationConfig.current = query.value.pageNo;
  paginationConfig.pageSize = query.value.pageSize;
  const res:any = await exportListPage(query.value).finally(()=>loading.value=false);
  if (res && res.code === "1") {
    resultData.value = res;
    dataSource.value = res.data || [];
    paginationConfig.total = res.total || 0;
    updateRefreshTimer();
  }
};
const reset = () => {
  query.value = {
    column: '',
    asc: true,
    pageNo: 1,
    pageSize: 20,
    exportName: undefined,
    exportStatus: undefined,
    exportTimeStart: '',
    exportTimeEnd: '',
  };
  paginationConfig.current = 1;
  getList();
};
const getChange = (value: any,filters:any,sorter: any) => {
  const { current, pageSize } = value;
  query.value.pageNo = current;
  query.value.pageSize = pageSize;
  paginationConfig.pageSize = pageSize;
  paginationConfig.current = current;
  getList();
};


const downloadExport = async (val:any) => {
  loading.value = true;
  const res:any = await getExportUrl({id: val.id}).finally(() => loading.value = false);
  if(res.code == '1') {
    const a = document.createElement('a');
    a.href = res.data;
    a.download = val.exportName;
    a.target = '_blank'; // 避免阻止
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  // const isIE = window.navigator && window.navigator.msSaveOrOpenBlob;
  // const exportName = val.exportName.endsWith('.xlsx') ? val.exportName : `${val.exportName}.xlsx`;

  // fetch(val.downloadUrl, {
  //   method: 'GET',
  // })
  //   .then((response) => {
  //     if (!response.ok) throw new Error(t('m618'));
  //     return response.blob();
  //   })
  //   .then((blob) => {
  //     if (isIE) {
  //       window.navigator.msSaveOrOpenBlob(blob, exportName);
  //     } else {
  //       const link = document.createElement('a');
  //       const url = URL.createObjectURL(blob);
  //       link.href = url;
  //       link.download = exportName;
  //       document.body.appendChild(link);
  //       link.click();
  //       document.body.removeChild(link);
  //       URL.revokeObjectURL(url);
  //     }
  //   })
  //   .catch((err) => {
  //     console.error(t('m618'), err);
  //   });
};

const stopRefreshTimer = () => {
  if (refreshTimer) {
    clearInterval(refreshTimer);
    refreshTimer = null;
  }
};

const startRefreshTimer = () => {
  if (refreshTimer || !hasProcessingExport()) return;
  refreshTimer = setInterval(() => {
    if (!hasProcessingExport()) {
      stopRefreshTimer();
      return;
    }
    if (!loading.value) {
      getList();
    }
  }, 5000);
};

const updateRefreshTimer = () => {
  if (hasProcessingExport()) {
    startRefreshTimer();
  } else {
    stopRefreshTimer();
  }
};

onMounted(() => {
    getList();
});

onActivated(startRefreshTimer);
onDeactivated(stopRefreshTimer);
onUnmounted(stopRefreshTimer);
</script>

<style lang="less" scoped>
</style>
