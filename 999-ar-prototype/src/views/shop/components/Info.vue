<template>
  <a-col :span="24" class="pr15">
    <div class="Temp_C-info">
      <h4>{{ $t('userUserInfo') }}</h4>
      <div class="Temp_C-box">
        <div class="item c-row">
          <div class="lab">{{ $t('userName') }}</div>
          <span class="data">{{ userInfo?.username }}</span>
        </div>
        <div class="item c-row">
          <div class="lab">{{ $t('userCountry') }}</div>
          <span class="data">{{ userInfo?.country }}</span>
        </div>
        <div class="item c-row">
          <div class="lab">{{ $t('userWeb') }}</div>
          <!-- <span class="data">{{ userInfo?.website }}</span> -->
          <a-tooltip>
            <template #title>
              <span>{{ userInfo?.website }}</span>
            </template>
            <!-- <div class="data toopTipStyle"> -->
              <span class="data toopTipStyle">{{ userInfo?.website }}</span>
            <!-- </div> -->
          </a-tooltip>
        </div>
        <div class="item c-row">
          <div class="lab">{{ $t('userCreatTime') }}</div>
          <span class="data">{{ userInfo?.createTime }}</span>
        </div>
        <div class="item c-row">
          <div class="lab">{{ $t('userAccount') }}</div>
          <span class="data">{{ userInfo?.code }}</span>
        </div>
        <div class="item c-row">
          <div class="lab">{{ $t('userCurrency') }}</div>
          <span class="data">{{ userInfo?.currency }}</span>
        </div>
        <div class="item c-row">
          <div class="lab">{{ $t('userStatus') }}</div>
          <span class="data">
            <!-- <a-tag :color="userInfo?.status === '1' ? 'green' : 'red'"></a-tag> -->
            {{ userInfo?.status === "1" ? $t('publicType1') : $t('publicType2') }}
          </span>
        </div>
        <div class="item iconBox">
          <div class="lab empty"></div>
          <span class="data">
            <!-- <img class="userIcon" :src="userInfo?.icon " alt="Image"/> -->
          </span>
        </div>
        <!-- <div class="item c-row">
          <div class="lab">{{ $t('userLogins') }}</div>
          <span class="data">{{ userInfo?.logins }}</span>
        </div> -->
        <!-- <div class="item c-row">
          <div class="lab">{{ $t('userLabel1') }}</div>
          <span class="data">{{ userInfo?.payRate || '0.00' }}%</span>
        </div> -->
        <!-- <div class="item c-row">
          <div class="lab">{{ $t('userLabel2') }}</div>
          <span class="data">{{ userInfo?.transferRate || '0.00' }}%</span>
        </div> -->
        <!-- <div class="item c-row">
          <div class="lab">{{ $t('userLabel3') }}</div>
          <span class="data">{{ userInfo?.totalPayAmount }}</span>
        </div> -->
        <!-- <div class="item c-row">
          <div class="lab">{{ $t('userLabel4') }}</div>
          <span class="data">{{ userInfo?.totalWithdrawAmount }}</span>
        </div> -->
        <!-- <div class="item c-row">
          <div class="lab">{{ $t('userLabel5') }}</div>
          <span class="data">{{ userInfo?.transferDownCount }}</span>
        </div> -->
        <!-- <div class="item c-row">
          <div class="lab">{{ $t('userLabel6') }}</div>
          <span class="data">{{ userInfo?.transferDownAmount }}</span>
        </div> -->
      </div>
    </div>
  </a-col>
</template>
<script setup lang="ts">
import { useUser } from "@/hooks/useUser.hook";
// import noUp from "@/assets/images/no_up.png";
const { userInfo } = useUser();
</script>

<style scoped lang="scss">
.Temp_C-info {
  background-color: #fff;
  padding: 0 20px;
  height: 100%;
  overflow: auto;
  h4 {
    font-size: 16px;
    height: 20px;
    line-height: 18px;
    position: relative;
    border-left: 5px solid #108ee9;
    padding-left: 10px;
    margin-top: 30px;
  }
  .Temp_C-box{
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between; 
    border: 1px solid #ddd;
  }
  .item {
    flex: 0 0 25%;
    box-sizing: border-box;
    height: 80px;
    min-height: 30px;
    // padding-left: 15px;
    // display: flex;
    text-align: center;
    .lab,.data {
      float: left;
      display: block;
      width: 50%;
      height: 79px;
      line-height: 80px;
      &.lab{
        background-color: #f5f5f5;
        border-right:1px solid #ddd;
      }
      &.data{
        background-color: #fff;
        border-right:1px solid #ddd;
        white-space: nowrap;
      }
    }
    &:nth-child(1),&:nth-child(2),&:nth-child(3),&:nth-child(4){
      border-bottom:1px solid #ddd;
    }
  }

  .iconBox{
    .lab::after{
      content: ":";
    }
    .empty::after{
      content: "";
    }
    .userIcon{
      width: 60px;
      height: 60px;
      border-radius: 10px;
    }
  }
}
</style>
