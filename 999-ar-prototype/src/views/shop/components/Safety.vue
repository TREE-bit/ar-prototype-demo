<template>
  <a-col :span="24">
    <div class="Temp_C-safety">
      <h4>{{ $t("userBalance") }}</h4>
      <div class="box1">
        <div class="box1-item">
          <!-- <label class="lab">{{ $t("m66") }}： {{ userInfo?.currency }}</label> -->
          <!-- <div class="moneyIng">
            <span class="num">{{ $t('m89') }}：{{ userInfo?.currency + ':'+ userInfo?.pendingBalance }}</span>
          </div> -->
          <div class="money">
            <span class="num" :style="userInfo?.balance<0?{color: 'red'}: ''">{{ userInfo.currency }}:{{ userInfo?.balance }}</span>
            <a-button v-permission="'shopIndex.m68'" :disabled="userInfo?.balance<=0" class="ml15" type="primary" @click="onPopup(1)">{{
              $t("m68")
            }}</a-button>
          </div>
        </div>
        <!-- <div class="item">
          <label class="lab">{{ $t("m66") }}： USDT-TRC20 </label>
          <div class="money c-row c-row-middle">
            <span class="num" :style="userInfo?.usdtBalance<0?{color: 'red'}: ''">USDT:{{ userInfo?.usdtBalance }}</span>
            <a-button v-permission="'shopIndex.m155'" :disabled="userInfo?.usdtBalance<=0" class="ml15" type="primary" @click="onPopup(1,1)">{{
              $t("m68")
            }}</a-button>
          </div>
        </div> -->
        <!-- <div class="item">
          <label class="lab">{{ $t("m66") }}： TRX</label>
          <div class="money c-row c-row-middle">
            <span class="num" :style="userInfo?.trxBalance<0?{color: 'red'}: ''">TRX:{{ userInfo?.trxBalance }}</span>
            <a-button v-permission="'shopIndex.m156'" :disabled="userInfo?.trxBalance<=0" class="ml15" type="primary" @click="onPopup(1,2)">{{
              $t("m68")
            }}</a-button>
          </div>
        </div> -->
      </div>
      <h4>{{ $t("m72") }}</h4>
      <div class="box">
        <div class="item">
          <label class="info-title">{{ $t("userLabel7") }}</label>
          <div class="info-msg">
              {{ userInfo?.usdtAddress || "--" }}
          </div>
          <!-- <div class="info-btn">
            <a-button v-permission="'shopIndex.userBtn2'" type="primary" @click="onPopup(2)">{{
              $t("userBtn2")
            }}</a-button>
          </div> -->
        </div>
        <div class="item">
          <label class="info-title">{{ $t("userLabel8") }}</label>
          <div class="info-msg msg-color">
            {{ $t("userBtn3") }}
          </div>
          <div class="info-btn">
            <a-button v-permission="'shopIndex.userBtn3'" type="primary" @click="onPopup(3)">{{
              $t("userBtn3")
            }}</a-button>
          </div>
        </div>
        
        <div class="item">
          <label class="info-title">{{ $t("userLabel11") }}</label>
          <div class="info-msg msg-color">
            {{ $t("m70") }}
          </div>
          <div class="info-btn">
            <a-popconfirm
              :title="$t('t2')"
              ok-text="Yes"
              cancel-text="No"
              @confirm="resetGoogle"
            >
              <template #description>
                <span style="color: red;">{{ $t('t1') }}</span>
              </template>
              <a-button v-permission="'shopIndex.m178'" type="primary">{{ $t("m178") }}</a-button>
            </a-popconfirm>
          </div>
        </div>
        <!-- <div class="item">
          <label>{{ $t("userLabel9") }}</label>
          <div class="code">{{ userInfo?.code }}</div>
        </div> -->
      </div>
      <div class="box-b">
        <!-- <div class="item">
          <h1>{{ $t("userLabel12") }}</h1>
          <a-textarea
            v-model:value="userInfo.platformPublicKey"
            :disabled="true"
            :auto-size="{ minRows: 2, maxRows: 5 }"
          />
        </div> -->
        <!-- <div class="item">
          <h1>{{ $t("userLabel10") }}</h1>
          <a-textarea
            v-model:value="userInfo.merchantPublicKey"
            :auto-size="{ minRows: 2, maxRows: 5 }"
          />
          <a-popconfirm
            :title="$t('userT32')"
            ok-text="Yes"
            cancel-text="No"
            @confirm="savekey"
          >
            <a-button v-permission="'shopIndex.userM176'" class="mt15" type="primary">{{
              $t("userM176")
            }}</a-button>
          </a-popconfirm>
        </div> -->
      </div>
    </div>
  </a-col>
  <!--  下发额度-->
  <a-modal
    v-model:open="transferDownDialog"
    :title="$t('userBtn1')"
    :footer="null"
  >
    <a-form
      :model="transferDownForm"
      name="transferDown"
      :label-col="{ span: 6 }"
      :wrapper-col="{ span: 16 }"
      autocomplete="off"
      @finish="transferDownOk"
    >
      <a-form-item :label="$t('userForm1')" name="currency">
        {{ userInfo.currency }}
      </a-form-item>

      <a-form-item :label="$t('userForm2')" name="balance">
        <div>{{ currency(userInfo.balance) }}</div>
      </a-form-item>
      <a-form-item
        :label="$t('userForm3')"
        name="amount"
        :rules="[{ required: true, message: $t('userRule1') }]"
      >
        <a-input-number
          style="width: 100%"
          v-model:value="transferDownForm.amount"
        />
      </a-form-item>
      <a-form-item
        :label="$t('m184')"
        name="totpCode"
        :rules="[{ required: true, message: $t('m30')+ $t('m184') }]"
      >
        <a-input v-trim style="width: 100%" v-model:value="transferDownForm.totpCode" :maxLength="6" />
      </a-form-item>
      <!-- <a-form-item :label="$t('userForm4')">
        {{ currency(usdtChange, false) }}
        <span>USDT</span>
      </a-form-item> -->
      <a-form-item :label="$t('userForm5')" name="remark">
        <a-textarea v-model:value="transferDownForm.remark" />
      </a-form-item>

      <a-form-item :wrapper-col="{ offset: 8, span: 16 }">
        <a-button type="primary" :loading="loading" html-type="submit">{{
          $t("publicConfirm")
        }}</a-button>
      </a-form-item>
    </a-form>
  </a-modal>
  <!--  修改密码-->
  <a-modal
    v-model:open="rpwdDialog"
    :title="$t('userResetPwd')"
    :footer="null"
  >
    <a-form
      :model="rpwdForm"
      name="rpwdForm"
      :label-col="{ span: 6 }"
      :wrapper-col="{ span: 16 }"
      autocomplete="off"
      @finish="rpwdOk"
    >
      <a-alert v-if="weakPwdGuide" type="warning" show-icon :message="$t('m222')" style="margin-bottom: 16px" />
      <a-form-item
        :label="$t('userOldPwd')"
        name="originalPwd"
        :rules="[{ required: true, message: $t('userRule2') }]"
      >
        <a-input v-trim style="width: 100%" v-model:value="rpwdForm.originalPwd" />
      </a-form-item>
      <a-form-item
        :label="$t('userNewPwd')"
        name="newPwd"
        :rules="[
          { required: true, message: $t('userRule3') },
          { validator: passwordnewC, trigger: 'blur' },
        ]"
      >
        <a-input v-trim style="width: 100%" v-model:value="rpwdForm.newPwd" />
        <PasswordRuleTips :password="rpwdForm.newPwd" :username="loginUsername" />
      </a-form-item>
      <a-form-item
        :label="$t('userCPwd')"
        name="confirmNewPwd"
        :rules="[
          { required: true, message: $t('userRule4') },
          { validator: passwordC, trigger: 'blur' },
        ]"
      >
        <a-input v-trim style="width: 100%" v-model:value="rpwdForm.confirmNewPwd" />
      </a-form-item>
      <a-form-item
        :label="$t('m184')"
        name="totpCode"
        :rules="[{ required: true, message: $t('m30')+ $t('m184') }]"
      >
        <a-input v-trim style="width: 100%" v-model:value="rpwdForm.totpCode" :maxLength="6" />
      </a-form-item>
      <a-form-item :label="$t('userPwdTip')" name="pwdTips">
        <a-input v-trim style="width: 100%" v-model:value="rpwdForm.pwdTips" />
      </a-form-item>
      <a-form-item :wrapper-col="{ offset: 8, span: 16 }">
        <a-button type="primary" html-type="submit">{{
          $t("publicConfirm")
        }}</a-button>
      </a-form-item>
    </a-form>
  </a-modal>
  <!--  修改USDT地址-->
  <a-modal
    v-model:open="updataAddressDialog"
    :title="$t('userResetUSDT')"
    :footer="null"
  >
    <a-form
      :model="updataAddressForm"
      name="usdtAddress"
      :label-col="{ span: 4 }"
      :wrapper-col="{ span: 16 }"
      autocomplete="off"
      @finish="updataAddressOk"
    >
      <a-form-item
        :label="$t('userUSDTaddress')"
        name="usdtAddress"
        :rules="[{ required: true, message: $t('userRule5') }]"
      >
        <a-input v-trim
          style="width: 100%"
          v-model:value="updataAddressForm.usdtAddress"
        />
      </a-form-item>

      <a-form-item :wrapper-col="{ offset: 8, span: 16 }">
        <a-button type="primary" html-type="submit">{{
          $t("publicConfirm")
        }}</a-button>
      </a-form-item>
    </a-form>
  </a-modal>
</template>
<script setup lang="ts">
import {
  merchantWithdrawApi,
  resetMerchantGoogle,
  rpwdApi,
  setKeyApi,
  updateUsdtAddressApi,
} from "@/api/user";
import { useUser } from "@/hooks/useUser.hook";
import { logoutToLogin } from "@/utils/http";
import { currency } from "@/utils";
import { message } from "ant-design-vue";
import { Rule } from "ant-design-vue/es/form";
import { computed, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import { useRoute, useRouter } from "vue-router";
import PasswordRuleTips from "@/components/PasswordRuleTips.vue";
import { getWeakPasswordError } from "@/utils/weakPassword";
const { t } = useI18n();
const { userInfo, getUser } = useUser();
const transferDownDialog = ref(false);
const transferDownForm = ref({
  amount: 0,
  remark: "",
  totpCode: '',
});
const rpwdDialog = ref(false);
// 当前登录账号的完整用户名，弱密码校验用（密码不能包含完整用户名）
const loginUsername = JSON.parse(localStorage.getItem("accessToken") || "{}")?.username || "";
const route = useRoute();
const router = useRouter();
const weakPwdGuide = ref(false);
const loading = ref(false);
const rpwdForm = ref({
  originalPwd: "",
  newPwd: "",
  confirmNewPwd: "",
  pwdTips: "",
  totpCode: "",
});
const updataAddressDialog = ref(false);
const updataAddressForm = ref({
  usdtAddress: "",
});
const usdtChange = computed(() => {
  if (!transferDownForm.value.amount || !userInfo.value.usdtRate) return 0;
  return transferDownForm.value.amount / userInfo.value.usdtRate;
});
const transferDownOk = async (value: any) => {
  if(!userInfo.value.usdtAddress){
    message.warning(t('m185'));
    return;
  }
  const data = {
    merchantCode: userInfo.value.code,
    amount: value.amount,
    currency: userInfo.value.currency,
    remark: value.remark,
    totpCode: value.totpCode,
  };
  loading.value = true;
  const res = await merchantWithdrawApi(data).finally(() => {
    loading.value = false;
  });
  if (res.code === "1") {
    message.success(t("userSTip1"));
    transferDownDialog.value = false;
    getUser();
  }
};
const rpwdOk = async (value: any) => {
  if(value.totpCode.trim() == ''){
    message.error(t('m30')+ t('m184'));
    return;
  }
  const res = await rpwdApi(Object.assign(value, { id: userInfo.value.id }));
  if (res.code === "1") {
    message.success(t("userSTip2"));
    rpwdDialog.value = false;
  }
};
const updataAddressOk = async (vlaue: any) => {
  const res = await updateUsdtAddressApi(
    Object.assign(vlaue, { id: userInfo.value.id })
  );
  if (res.code === "1") {
    message.success(t("userSTip3"));
    updataAddressDialog.value = false;
    getUser();
  }
};
const onPopup = (value: number) => {
  if (value === 1) {
    transferDownForm.value = {
      amount: 0,
      remark: "",
      totpCode: '',
    };
    transferDownDialog.value = true;
    return;
  }
  if (value === 2) {
    updataAddressForm.value = {
      usdtAddress: userInfo.value.usdtAddress,
    };
    updataAddressDialog.value = true;
  }
  if (value === 3) {
    rpwdForm.value = {
      originalPwd: "",
      newPwd: "",
      confirmNewPwd: "",
      pwdTips: "",
      totpCode: "",
    };
    rpwdDialog.value = true;
  }
};
// 登录返回弱密码时，从改密引导跳转过来（query.changePwd=1）自动打开修改密码弹窗
watch(
  () => route.query.changePwd,
  (value) => {
    if (value !== "1") return;
    router.replace({ query: { ...route.query, changePwd: undefined } });
    onPopup(3);
    weakPwdGuide.value = true;
  },
  { immediate: true }
);
watch(rpwdDialog, (open) => {
  if (!open) weakPwdGuide.value = false;
});
const passwordC = async (_rule: Rule, value: string) => {
  if (rpwdForm.value.newPwd != value) return Promise.reject(t("userRule6"));
};
const passwordnewC = async (_rule: Rule, value: string) => {
  if (value === rpwdForm.value.originalPwd)
    return Promise.reject(t("userRule7"));
  const weakError = getWeakPasswordError(value, loginUsername);
  if (weakError) return Promise.reject(weakError);
};

const savekey = async () => {
  const res = await setKeyApi({
    id: userInfo.value.id,
    merchantPublicKey: userInfo.value.merchantPublicKey,
  });
  if (res.code === "1") {
    message.success(t("userS1"));
  }
};
const resetGoogle = async () => {
  const res = await resetMerchantGoogle()
  if (res.code === "1") {
    message.success(t("userS1"));
    // 重置后需要重新登录并绑定：清掉全部登录态并回登录页（留在页面内会在重新挂载时读到空的登录态）
    logoutToLogin()
  }
}
</script>

<style scoped lang="scss">
.Temp_C-safety {
  background-color: #fff;
  padding: 0 20px;
  height: 100%;
  overflow: auto;
  padding-bottom: 20px;
  h4 {
    font-size: 16px;
    height: 20px;
    line-height: 18px;
    position: relative;
    border-left: 5px solid #108ee9;
    padding-left: 10px;
    margin-top: 30px;
  }
  .box1 {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between; 
    .box1-item {
      padding: 10px 10px;
      border: 1px solid #ddd;
      flex: 0 0 100%;
      margin-bottom: 20px;
      .lab{
        font-size: 16px;
        font-weight: bold;
      }
      .money {
        font-size: 30px;
        .num {
          color: #49aa19;
          font-size: 30px;
        }
      }
    }
  }
  .box {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between; 
    .item {
      padding: 10px 10px;
      border: 1px solid #ddd;
      flex: 0 0 32.5%;
      margin-bottom: 20px;
      .lab{
        font-size: 16px;
        font-weight: bold;
        padding: 0 0 0 10px;
      }
      .moneyIng{
        font-size: 16px;
        font-weight: bold;
        padding: 0 0 0 10px;
      }
      .money {
        font-size: 30px;
        padding-top: 10px;
        .num {
          color: #49aa19;
          font-size: 30px;
          padding: 0 10px;
        }
      }
      .address {
        display: flex;
        & > div {
          border: 1px solid #eee;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0 10px;
          border-radius: 15px 15px;
        }
      }
      .code {
        font-size: 16px;
        color: #1668dc;
      }
      .info-title{
        font-size: 16px;
        font-weight: bold;
        padding-left: 10px;
        margin-bottom: 15px;
        display: block;
      }
      .info-msg{
        font-size: 14px;
        font-weight: 500;
        padding-left: 10px;
      }
      .info-btn{
        padding: 10px 0;
        padding-left: 10px;
      }
      .msg-color{
        color: rgb(236, 128, 141);
      }
    }
  }
}
</style>
