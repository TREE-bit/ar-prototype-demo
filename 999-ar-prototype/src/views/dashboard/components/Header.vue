<template>
  <div>
    <span>{{ $t("homePageWelcome", [merchantInfo.username]) }}; </span>
    <span>{{ $t("homePageA1") + merchantInfo.lastLoginTime }}; </span>
    <span>{{ $t("homePageA2") + merchantInfo.lastLoginIp }}</span>
  </div>
</template>

<script setup lang="ts">
import { useUser } from "@/hooks/useUser.hook";
import { readLoginCache } from "@/hooks/constants";
import headSvg from "@/assets/head.svg";
const { userInfo } = useUser();
defineProps({
  homeData: {
    type: Object,
    default: () => ({}),
  },
});
const merchantInfo = readLoginCache("accessToken") || {};
</script>

<style scoped lang="scss">
</style>
