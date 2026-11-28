<template>
  <div class="Temp_C">
    <Header :homeData="homeData"></Header>
    <a-row v-permission="'dashboardIndex.homePageB1'" class="Temp_C_box">
      <a-col :span="24">
        <h4>{{ $t('homePageB1') }}</h4>
      </a-col>
      <a-col :span="6">
        <div @click="goPath(0, Boolean(homeData?.payNotNotifyTotalNum))">
        <!-- <div> -->
          {{ $t('homePageB2') }}
          <p>{{ homeData?.payNotNotifyTotalNum }}</p>
        </div>
      </a-col>
      <a-col :span="6">
        <div @click="goPath(1, Boolean(homeData?.payNotifyFailedTotalNum))">
        <!-- <div> -->
          {{ $t('homePageB3') }}
          <p>{{ homeData?.payNotifyFailedTotalNum }}</p>
        </div>
      </a-col>
      <a-col :span="6">
        <div @click="goPath(2, Boolean(homeData?.withdrawNotNotifyTotalNum))">
        <!-- <div> -->
          {{ $t('homePageB4') }}
          <p>{{ homeData?.withdrawNotNotifyTotalNum }}</p>
        </div>
      </a-col>
      <a-col :span="6">
        <div @click="goPath(3, Boolean(homeData?.withdrawNotifyFailedTotalNum))">
        <!-- <div> -->
          {{ $t('homePageB5') }}
          <p>{{ homeData?.withdrawNotifyFailedTotalNum }}</p>
        </div>
      </a-col>
    </a-row>
    <div class="middle-c">
        <div class="middle-c-item">{{ $t("homePageA3", [homeData?.payTotalNum]) }}</div>
        <div class="middle-c-item">{{ $t("homePageA4", [homeData?.withdrawTotalNum]) }}</div>
        <div class="middle-c-item">{{ $t("homePageA5", [homeData?.payFinishTotalNum]) }}</div>
        <div class="middle-c-item">{{ $t("homePageA6", [homeData?.withdrawFinishTotalNum]) }}</div>
    </div>
    <a-row v-permission="'dashboardIndex.userBalance'" :gutter="[12]" class="Temp_C_info">
      <a-col :span="12">
        <div class="item c-row c-column c-row-center">
          <h2>{{ $t('homePageB6') }}</h2>
          <div>{{ currency(homeData?.remainingBalance) }}</div>
          <span>{{ $t('homePageB7', [homeData?.payAndWithdrawSuccessTotalNum]) }}</span>
        </div>
      </a-col>
      <a-col :span="12" class="c-row c-flex-warp">
        <a-col :span="16" class="mb15">
          <div class="item c-tc">
            {{ currency(homeData?.transferDownAmount) }}
            <p>{{ $t('homePageB8') }}</p>
          </div>
        </a-col>
        <a-col :span="8" class="mb15">
          <div class="item c-tc">
            {{ homeData?.transferDownCount }}
            <p>{{ $t('homePageB9') }}</p>
          </div>
        </a-col>
        <a-col :span="16">
          <div class="item c-tc">
            {{ currency(homeData?.transferUpAmount) }}
            <p>{{ $t('homePageB10') }}</p>
          </div>
        </a-col>
        <a-col :span="8">
          <div class="item c-tc">
            {{ homeData?.transferUpCount }}
            <p>{{ $t('homePageB11') }}</p>
          </div>
        </a-col>
      </a-col>
    </a-row>
    <Statistics v-permission="'dashboardIndex.m158'" :homeData="homeData" type="1"></Statistics>
  </div>
</template>
<script lang="ts" setup>
import { onMounted } from "vue";
import Header from "./components/Header.vue";
import Statistics from "./components/Statistics.vue";
import { useHome } from "@/hooks/useHome.hook";
import { currency } from "@/utils";
import router from "@/router";
const { homeData, getHomeData } = useHome();
const goPath = (pathType: number, isGo:boolean)=>{
  if(!isGo) return;
  const goMap = [
    {name:'_order_collectOf', query: {callbackStatus: 1}},
    {name:'_order_collectOf', query: {callbackStatus: 3}},
    {name:'_order_collectPay', query: {callbackStatus: 1}},
    {name:'_order_collectPay', query: {callbackStatus: 3}},
  ];
  router.push(goMap[pathType])
}
onMounted(() => {
  getHomeData();
});
</script>
<style lang="scss" scoped>
.Temp_C {
  &_box {
    background-color: #fff;
    border: 1px solid #ddd;
    border-radius: 15px;
    padding: 20px;
    h4 {
      font-size: 22px;
      margin-bottom: 10px;
    }
    & > div {
      font-size: 16px;
      color: #666;
    }
    & > p {
      font-size: 20px;
      color: #000;
    }
  }
  &_info {
    margin-bottom: 15px;
    .item {
      padding: 15px;
      background-color: #fff;
      border: 1px solid #ddd;
      border-radius: 15px;
      height: 100%;
      p {
        margin-bottom: 0;
      }
    }
  }
}
.middle-c{
  margin: 20px 0;
  display: grid;
  // justify-content: space-between;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  &-item{
    // width: 24.5%;
    background-color: #fff;
    border: 1px solid #ddd;
    border-radius: 15px;
    padding: 20px;
    text-align: center;
  }
}
</style>
