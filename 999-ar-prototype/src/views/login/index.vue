<template>
  <div class="Login-logo">
    <img :src="merchantLogo" />
  </div>
  <div class="Login" :style="{ background: `url(${bg}) center center / 100% 100% no-repeat` }">
    <div class="Login-info" >
      <h1>ARB {{ $t("商户后台登录") }}</h1>
      <a-form
        :model="formState"
        name="basic"
        :label-col="{ span: 0 }"
        :wrapper-col="{ span: 24 }"
        autocomplete="off"
        @finish="onFinish"
        @finishFailed="onFinishFailed"
      >
        <a-form-item
          name="username"
          :rules="[{ required: true, message: $t('publicTypeUserTip') }]"
        >
          <a-input v-trim
            :placeholder="$t('publicUser')"
            v-model:value="formState.username"
          />
        </a-form-item>
        <a-form-item
          name="password"
          :rules="[{ required: true, message: $t('publicTypePwdTip') }]"
        >
          <a-input-password
            :placeholder="$t('publicPwd')"
            v-model:value="formState.password"
          />
        </a-form-item>
        <a-form-item name="remember" :wrapper-col="{ offset: 0, span: 16 }">
          <a-checkbox v-model:checked="formState.remember">{{
            $t("publicRememberMe")
          }}</a-checkbox>
        </a-form-item>
        <div class="language">
          <span>{{ $t("publicLanguage") }}</span>
          <a-select
            ref="select"
            v-model:value="Language"
            style="flex: 1"
            @change="changeLanguage"
          >
            <a-select-option
              v-for="item in languageList"
              :key="item.value"
              :value="item.value"
              >{{ item.label }}</a-select-option
            >
          </a-select>
        </div>
        <a-form-item :wrapper-col="{ offset: 0, span: 24 }">
          <a-button class="btn login-form-button" type="primary" :loading="loading" html-type="submit">{{
            $t("publicLogin")
          }}</a-button>
        </a-form-item>
      </a-form>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { useLanguage } from "@/hooks/useLanguage.hook";
import { useLogin } from "@/hooks/useLogin.hook";
import { reactive } from "vue";
import merchantLogo from "@/assets/merchantLogo.svg";
import bg from "@/assets/bg.png";
const { Language, languageList, changeLanguage } = useLanguage();
// 登录流程（写入登录态、未绑定谷歌跳绑定页、拉菜单进首页）统一在 useLogin 中处理
const { loading, onLogin } = useLogin();
const formState = reactive<any>({
  username: "prototype",
  password: "prototype",
  totpCode: "",
  remember: true,
  grant_type: "password",
});
const onFinish = async () => {
  await onLogin(formState);
};

const onFinishFailed = async (errorInfo: any) => {
};
</script>

<style lang="scss" scoped>
.Login {
  width: 100%;
  height: 100vh;
  min-height: 700px;
  display: flex;
  align-items: center;
  &-logo {
    width: 24vw;
    height: 6vh;
    position: absolute;
    top: 6vh;
    left: 10vw;
  }
  &-info {
    // background-color: rgba(255, 255, 255, 0.7);
    position: absolute;
    width: 380px;
    // height: 460px;
    padding: 30px 40px;
    // background-color: #fff;
    border-radius: 10px;
    right: 10vw;
    top: 27vh;
    .btn {
      height: 40px;
      width: 100%;
      border-radius: 15px;
    }
    h1 {
      text-align: center;
      font-size: 24px;
      color: #000;
      margin-bottom: 3vh;
    }
    p {
      font-size: 14px;
      line-height: 2vh;
      margin-bottom: 1vh;
    }
  }
  .language {
    margin-bottom: 24px;
    display: flex;
    &>span {
        flex: none;
        height: 30px;
        line-height: 30px;
    }
    &>div {
        flex: 1;
    }
  }
}
.login-form-button {
  background-color: #FFC107; /* 黄色 */
  border-color: #FFC107; /* 边框颜色 */
  color: #fff; /* 文字颜色 */
}
.login-form-button:not(:disabled):hover {
  background-color: #FFE082; /* 浅黄色 */
  border-color: #FFE082;
  color: #fff;
}

.login-form-button[disabled] {
  background-color: #FFD54F; /* 禁用状态浅黄 */
  border-color: #FFD54F;
  color: #cac8c8;
}
</style>
