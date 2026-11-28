<template>
  <div class="container">
    <div class="head">{{ $t("e15") }}</div>
    <div class="t1">{{ $t("e16") }}</div>
    <div class="t2">{{ $t("e17") }}</div>
    <div class="t2">{{ $t("e18") }}</div>
    <div class="t1">{{ $t("e19") }}</div>
    <div class="t2">
      {{ $t("e20") }}
    </div>
    <div class="lr">
      <div>
        <a-qrcode
          :value="`otpauth://totp/${time}?secret=${loginInfo.googlesecret}&issuer=uu-Proxy(${loginInfo.username})`"
        />
      </div>
      <div>
        <div class="bold">
          {{ loginInfo.googlesecret }}
        </div>
        <a-button type="link" @click="copyGoogle"><CopyOutlined />{{ $t("e21") }}</a-button>
        <div class="t2">
          {{ $t("e22") }}
        </div>
        <div class="t2">{{ $t("e23") }}</div>
        <div class="t2">
          {{ $t("e24") }}
          <span class="yellow">{{ loginInfo.username || "--" }}</span>
        </div>
      </div>
    </div>
    <div class="t1">{{ $t("e25") }}</div>
    <div class="t2">{{ $t("e26") }}</div>
    <div class="lr">
      <a-input v-trim v-model:value="formData.totpCode" :disabled="binding" />
      <a-button type="primary" :disabled="!formData.totpCode" :loading="binding" @click="bindGoogle">{{ $t("e27") }}</a-button>
    </div>
    <div class="t2 red">
      {{ $t("e28") }}
    </div>
    <a-button type="primary" :disabled="binding" @click="handleLogout">{{ $t("publicLogout") }}</a-button>
  </div>
</template>

<script setup lang="ts">
import { CopyOutlined } from "@ant-design/icons-vue";
import { useNow, useDateFormat, useClipboard } from "@vueuse/core";
import { message } from "ant-design-vue";
import { ref } from "vue";
import { useI18n } from "vue-i18n";
import { setValidGoogle, setValidGoogleUser } from "@/api/user";
import { useBindGoogleLogin } from "@/hooks/useLogin.hook";
import { logoutToLogin } from "@/utils/http";
const { t } = useI18n();
const { loginAfterBindGoogle, loginInfo, isSuperMerchant } = useBindGoogleLogin();
const binding = ref(false);
const { copy } = useClipboard();
const time = useDateFormat(useNow(), "YYYY-MM-DD");
const formData = ref({
  totpCode: "",
  type: 2,
});
const bindGoogle = async () => {
  if (binding.value) return;
  // 先快照：绑定请求期间输入框若被改动，自动登录仍要用绑定时的那个验证码
  const { totpCode, type } = formData.value;
  binding.value = true;
  try {
    // 子用户接口按 Bearer 令牌识别用户：此前传的 id 取自 loginfo，但 loginfo 从未写过 id，请求里一直没有这个字段
    const res: any = isSuperMerchant
      ? await setValidGoogle({ totpCode, type })
      : await setValidGoogleUser({ totpCode, type });
    if (res && res.code === '1') {
      // 绑定成功后用登录时暂存的账号密码重新登录，自动进入系统（失败则提示并回登录页）；isBindGoogle 由登录响应写入，这里不提前改
      await loginAfterBindGoogle(totpCode);
    }
  } finally {
    binding.value = false;
  }
};
const handleLogout = () => {
  // 退出走统一下线：清掉全部登录态（含 loginfo 里的谷歌密钥和暂存的账号密码）并回登录页
  logoutToLogin();
}
const copyGoogle = ()=> {
  if (!loginInfo.googlesecret) return;
  copy(loginInfo.googlesecret)
  message.success(t('userS1'))
}
</script>
<style lang="scss" scoped>
.container {
  position: fixed;
  left: 50%;
  top: 50%;
  transform: translateY(-50%) translateX(-50%);
  width: 800px;
  height: fit-content;
  padding: 24px;
  color: #000;
  .head {
    font-size: 24px;
    text-align: center;
    line-height: 26px;
    margin-bottom: 10px;
    font-weight: 900;
  }
  .lr {
    display: flex;
    gap: 10px;
  }
  .t1 {
    font-size: 16px;
    line-height: 24px;
    font-weight: 700;
    margin: 10px 0;
  }
  .t2 {
    font-size: 12px;
    line-height: 24px;
    text-indent: 24px;
  }
  .bold {
    font-size: 18px;
    font-weight: 700;
  }
  .yellow {
    color: rgb(196, 115, 9);
  }
  .red {
    color: red;
  }
}
</style>
