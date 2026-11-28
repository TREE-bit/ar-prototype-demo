<template>
  <div class="Comp_Con">
    <a-row :gutter="[20]">
      <a-col :span="12">
        <div class="Comp_Con-item">
          <h3>{{ $t('homePageC1') }}</h3>
          <div class="c-row c-row-between">
            <div>
              <p>{{ $t('homePageC2')+ currency(homeData?.todayPayAmount) }}</p>
              <p>{{$t('homePageC3') + currency(homeData?.todayPayCommission) }}</p>
              <p>{{$t('homePageC4') + homeData?.todayPayFinishNum }}</p>
            </div>
            <div>
              <p>{{  $t('homePageC5')+currency(homeData?.payFinishTotalAmount) }}</p>
              <p>{{  $t('homePageC6')+currency(homeData?.payTotalCommission) }}</p>
              <p>{{  $t('homePageC7')+homeData?.payFinishTotalNum }}</p>
            </div>
          </div>
          <div class="c-row c-row-between c-tc line">
            <div class="flex-cover">
              <p>{{ $t('homePageC8') }}</p>
              <span>{{ homeData?.payTotalNum }}</span>
            </div>
            <div class="flex-cover">
              <p>{{ $t('homePageC9') }}</p>
              <span>{{ homeData?.payFinishTotalNum }}</span>
            </div>
            <div class="flex-cover">
              <p>{{ $t('homePageC10') }}</p>
              <span>{{ calculatePercentage( homeData?.payFinishTotalNum,homeData?.payTotalNum) }}</span>
            </div>
          </div>
        </div>
      </a-col>
      <a-col :span="12">
        <div class="Comp_Con-item">
          <h3>{{ $t('homePageC11') }}</h3>
          <div class="c-row c-row-between">
            <div>
              <p>{{ $t('homePageC12') + currency(homeData?.todayWithdrawAmount) }}</p>
              <p>{{ $t('homePageC3') + currency(homeData?.todayWithdrawCommission) }}</p>
              <p>{{ $t('homePageC13') +homeData?.todayWithdrawFinishNum }}</p>
            </div>
            <div>
              <p>{{ $t('homePageC14') + currency(homeData?.withdrawFinishTotalAmount) }}</p>
              <p>{{  $t('homePageC6')+currency(homeData?.withdrawTotalCommission) }}</p>
              <p>{{$t('homePageC15') + homeData?.withdrawFinishTotalNum }}</p>
            </div>
          </div>
          <div class="c-row c-row-between c-tc line">
            <div class="flex-cover">
              <p>{{ $t('homePageC8') }}</p>
              <span>{{ homeData?.withdrawTotalNum }}</span>
            </div>
            <div class="flex-cover">
              <p>{{ $t('homePageC9') }}</p>
              <span>{{ homeData?.withdrawFinishTotalNum }}</span>
            </div>
            <div class="flex-cover">
              <p>{{ $t('homePageC10') }}</p>
              <span>{{ calculatePercentage( homeData?.withdrawFinishTotalNum,homeData?.withdrawTotalNum) }}</span>
            </div>
          </div>
        </div>
      </a-col>
    </a-row>
  </div>
</template>

<script setup lang="ts">
import { currency, calculatePercentage } from "@/utils";

defineProps({
  homeData: {
    type: Object,
    default: () => ({}),
  },
});
</script>

<style scoped lang="scss">
.Comp_Con {
  &-item {
    background-color: #fff;
    border: 1px solid #ddd;
    border-radius: 12px;
    padding: 20px;
    h3 {
      font-size: 20px;
      color: #1677ff;
      position: relative;
      padding-left: 20px;
      &::after {
        content: "";
        display: block;
        width: 4px;
        height: 100%;
        background-color: #1677ff;
        position: absolute;
        top: 0;
        left: 0;
      }
    }
  }
  .line {
    border-top: 1px solid #eee;
    padding-top: 15px;
  }
}
</style>
