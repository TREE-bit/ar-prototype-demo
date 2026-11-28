import { getUserInfo } from "@/api/user";
import { onLoginCacheClear, readLoginCache } from "@/hooks/constants";
import { computed, ref } from "vue";
const userinfo = ref<any>(readLoginCache("userinfo") || {});
// 登出时清掉内存里的商户信息，换账号登录后不会短暂显示上一个账号的数据
onLoginCacheClear(() => {
  userinfo.value = {};
});

export function useUser() {
  const userInfo = computed(() => {
    return userinfo.value;
  });
  const getUser = async () => {
    const res = await getUserInfo();
    if (res.code === "1") {
      userinfo.value = res.data;
      localStorage.setItem('userinfo', JSON.stringify(res.data))
    }
  };
  return {
    userInfo,
    getUser,
  };
}
