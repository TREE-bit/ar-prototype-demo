<template>
  <a-layout-header class="header">
    <div>
      <div class="logo">
        <img :src="merchantLogo" />
      </div>
    </div>
    <div class="header-user">
      {{ $t('publicLanguage') }}
      <a-select
        ref="select"
        v-model:value="Language"
        style="width: 120px;"
        @change="changeLanguage"
      >
        <a-select-option
          v-for="item in languageList"
          :key="item.value"
          :value="item.value"
          >{{ item.label }}</a-select-option
        >
      </a-select>
      <!-- <a-avatar
        class="avatar"
        size="large"
        :style="{ backgroundColor: color, verticalAlign: 'middle' }"
        :src="headSvg"
      >
        {{ avatarValue }}
      </a-avatar> -->
      <div class="name">{{ merchantInfo.username }}</div>
      <a-button type="primary" @click="logout">{{
        $t("publicLogout")
      }}</a-button>
    </div>
    <a-breadcrumb class="bread">
      <a-breadcrumb-item v-for="(item, index) in breadcrumbData" :key="index">{{
        $t(item?.meta.title)
      }}</a-breadcrumb-item>
    </a-breadcrumb>
    <a-modal
      v-model:open="open"
      :title="$t('publicTip')"
      :cancelText="$t('publicCancel')"
      :okText="$t('publicConfirm')"
      @ok="handleOk"
    >
      <p>{{ $t("publicLogoutTip") }}</p>
    </a-modal>
  </a-layout-header>
</template>

<script setup lang="ts">
import { h, onMounted, ref, watch } from "vue";
import { Modal } from "ant-design-vue";
import { useI18n } from "vue-i18n";
import { usePermission } from "@/hooks/usePermission.hook";
import { WEAK_PASSWORD_STORAGE_KEY } from "@/utils/weakPassword";
import { useRoute, useRouter } from "vue-router";
import { useUser } from "@/hooks/useUser.hook";
import headSvg from "@/assets/head.svg";
import merchantLogo from "@/assets/merchantLogo.svg";
import { useLanguage } from "@/hooks/useLanguage.hook";
import { readLoginCache } from "@/hooks/constants";
import { logoutToLogin } from "@/utils/http";
const { Language, languageList, changeLanguage } = useLanguage();
const { userInfo, getUser } = useUser();
const route = useRoute();
// 弱密码引导跳转用；退出登录走 utils/http 的 logoutToLogin
const router = useRouter();
const UserList = ["U", "Lucy", "Tom", "Edward"];
const avatarValue = ref(UserList[0]);
const colorList = ["#f56a00", "#7265e6", "#ffbf00", "#00a2ae"];
const color = ref(colorList[0]);
const open = ref<boolean>(false);
const logout = () => {
  open.value = true;
};

// 登录态被清但组件重新挂载（如切换语言）时不能崩，缺失按空对象处理
const merchantInfo = readLoginCache("accessToken") || {};
const handleOk = () => {
  open.value = false;
  logoutToLogin();
};

// 生成数组数据
const breadcrumbData = ref<any>([]);
const getBreadcrumbData = () => {
  breadcrumbData.value = route.matched.filter((item) => {
    if (item.children.length !== 1) {
      return item.meta && item.meta.title;
    }
  });
};
// 监听路由发生改变时触发
watch(
  route,
  () => {
    getBreadcrumbData();
  },
  {
    immediate: true,
  }
);
// 登录返回弱密码：进入主界面后提示一次，有修改密码权限的引导到商户详情页直接打开修改密码弹窗
const { t } = useI18n();
const { hasPermission } = usePermission();
const showWeakPasswordGuide = () => {
  if (localStorage.getItem(WEAK_PASSWORD_STORAGE_KEY) !== "1") return;
  localStorage.removeItem(WEAK_PASSWORD_STORAGE_KEY);
  const content = h("span", { style: { color: "#ff4d4f" } }, t("m222"));
  const canChange = hasPermission("shopIndex.userBtn3") && router.resolve("/shop/index").matched.length > 0;
  if (!canChange) {
    Modal.warning({ title: t("publicTip"), content, okText: t("publicConfirm") });
    return;
  }
  Modal.confirm({
    title: t("publicTip"),
    content,
    okText: t("m223"),
    cancelText: t("m224"),
    onOk: () => router.push({ path: "/shop/index", query: { changePwd: "1" } }),
  });
};
onMounted(() => {
  getUser();
  showWeakPasswordGuide();
});
</script>

<style lang="less" scoped>
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: fixed;
  width: 100%;
  z-index: 99;
  background: #fff;
  .bread {
    position: absolute;
    height: 40px;
    line-height: 40px;
    padding-left: 20px;
    background-color: #f5f5f5;
    bottom: -40px;
    left: @width-slider;
    width: calc(100vw - @width-slider);
  }
  &-user {
    display: flex;
    align-items: center;
    .name {
      margin: 0 15px;
      color: #000;
    }
  }
}
.logo {
  float: left;
  width: 125px;
  height: 31px;
  line-height: 31px;
  margin: 16px 24px 16px 0;
  color: #fff;
  font-size: 30px;
}
</style>
