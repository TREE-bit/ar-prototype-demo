import { ref } from "vue";
import { useRouter } from "vue-router";
import { useI18n } from "vue-i18n";
import { message } from "ant-design-vue";
import { login as loginApi } from "@/api";
import { logoutToLogin } from "@/utils/http";
import type { LoginData } from "@/api/user/types";
import { userInfo } from "./userInfo.hook";
import { useStorage } from "./useStorage.hook";
import { BIND_GOOGLE_ACCOUNT, BIND_GOOGLE_ACCOUNT_TTL, readLoginCache } from "./constants";
import { WEAK_PASSWORD_STORAGE_KEY } from "@/utils/weakPassword";
import { applyPrototypeSession, isPrototypeAccount } from "@/mock/prototype";

/** 登录成功后写入 localStorage.loginfo 的信息，绑定谷歌页展示账号名和密钥用 */
interface LoginInfo {
  username?: string;
  /** 谷歌密钥：只有未绑定时才保存，绑定页展示二维码用 */
  googlesecret?: string;
}
/** 暂存给绑定成功后自动登录用的账号信息（password 为明文，登录接口内部会自动 RSA 加密） */
type BindGoogleAccount = Pick<LoginData, "username" | "password" | "remember">;

const readLoginInfo = (): LoginInfo => readLoginCache<LoginInfo>("loginfo") || {};
/** 是否超级商户：登录时已归一化写入 "true"/"false" */
const isSuperMerchant = () => localStorage.getItem("superMerchant") === "true";

const user = userInfo();
// 登录公共流程：登录页和绑定谷歌页共用
function useLoginFlow() {
  const router = useRouter();
  const { t } = useI18n();
  // 暂存的账号密码存 sessionStorage：同标签页刷新绑定页不丢、关闭标签页即清，只在绑定页流程内有意义
  const { sessionStore } = useStorage();
  const readBindGoogleAccount = () => sessionStore.get<BindGoogleAccount>(BIND_GOOGLE_ACCOUNT);
  const clearBindGoogleAccount = () => sessionStore.remove(BIND_GOOGLE_ACCOUNT);
  /**
   * 调登录接口并写入登录态，返回是否已登录进入系统：
   * - 未绑定谷歌：写入登录态后进绑定页（不拉菜单：新账号菜单可能为空或请求失败，会卡在登录页），返回 false
   * - 已绑定：token 写入即视为登录成功返回 true；拉菜单失败只记录（路由守卫会在导航时重拉），仍然跳转首页
   * - 登录失败返回 false（业务失败 http 拦截器已提示）
   * auto 为绑定谷歌后的自动登录：不弹成功提示；仍返回未绑定时不暂存账号密码、不跳绑定页，交给调用方处理
   */
  const login = async (params: LoginData, auto = false): Promise<boolean> => {
    // 先快照：表单是响应式对象，请求期间用户若改动输入框，不能把改后的值当成本次登录的账号密码暂存
    const { username, password, remember } = params;
    if (import.meta.env.VITE_FORCE_PROTOTYPE === "true" || isPrototypeAccount(username, password)) {
      applyPrototypeSession();
      if (!auto) message.success(t("userS1"));
      clearBindGoogleAccount();
      try {
        await user.getMenus();
      } catch (e) {
        console.error(e);
      }
      await router.replace({ name: "dashboard" });
      return true;
    }
    const res: any = await loginApi(params);
    const data = res?.data;
    if (!data?.accessToken) return false;
    const { accessToken } = data;
    // 后端返回 0/1；统一按字符串 "0" 判断并归一化写入，让这里和路由守卫（isBindGoogle === "0"）用同一个判定
    const unbound = String(data.isBindGoogle) == "0";
    // superMerchant 可能是布尔也可能是 0/1，按真值归一化成 "true"/"false"（旧代码按 JSON 真值判断）
    const superMerchant = ["true", "1"].includes(String(accessToken.superMerchant));
    // 谷歌密钥只有未绑定时绑定页要用，已绑定或自动登录时不保存，避免长期留在 localStorage
    const loginInfo: LoginInfo = {
      username: accessToken.username,
      googlesecret: unbound && !auto ? data.googlesecret : undefined,
    };
    localStorage.setItem("loginfo", JSON.stringify(loginInfo));
    localStorage.setItem("token", accessToken.access_token);
    localStorage.setItem("refresh_token", accessToken.refresh_token);
    localStorage.setItem("isBindGoogle", unbound ? "0" : "1");
    localStorage.setItem("timeZone", accessToken.timeZone);
    localStorage.setItem("merchantCode", accessToken.merchantCode);
    localStorage.setItem("superMerchant", String(superMerchant));
    localStorage.setItem("accessToken", JSON.stringify(accessToken));
    // 弱密码登录（DEV-957）：允许正常登录，进入主界面后由 header 弹出改密引导；后端返回布尔 true，按字符串比较
    if (String(data.isWeakPassword) === "true") {
      localStorage.setItem(WEAK_PASSWORD_STORAGE_KEY, "1");
    } else {
      localStorage.removeItem(WEAK_PASSWORD_STORAGE_KEY);
    }
    if (!auto) message.success(t("userS1"));
    if (unbound) {
      if (auto) return false;
      sessionStore.set(BIND_GOOGLE_ACCOUNT, { username, password, remember }, BIND_GOOGLE_ACCOUNT_TTL);
      // 等跳转完成再返回，期间登录按钮保持 loading，避免绑定页还在加载时重复提交
      await router.push({ name: "googleV" });
      return false;
    }
    // 已登录成功（正常登录，或绑定谷歌后自动登录成功），暂存的账号密码用不到了
    clearBindGoogleAccount();
    try {
      await user.getMenus();
    } catch (e) {
      // token 已写入、登录已成功：拉菜单失败不当作登录失败，路由守卫会在菜单为空时重拉
      console.error(e);
    }
    // 不论菜单是否拉到都进首页；跳转失败（守卫里重拉菜单也失败）向上抛，由调用方处理
    await router.replace({ name: "dashboard" });
    return true;
  };
  /**
   * 绑定谷歌成功后，用暂存的账号密码 + 刚绑定的谷歌验证码自动登录，拿新 token 进入系统（旧 token 一直是未绑定状态，不能沿用）；
   * 没有暂存的账号密码（已过期或被清除）、自动登录失败或仍返回未绑定时：提示绑定已成功、请重新登录，清掉登录态回登录页
   */
  const loginAfterBindGoogle = async (totpCode: string) => {
    let loggedIn = false;
    try {
      const account = readBindGoogleAccount();
      if (account) loggedIn = await login({ grant_type: "password", ...account, totpCode }, true);
    } catch (e) {
      console.error(e);
    }
    if (loggedIn) return;
    // 拦截器已经下线（401/452）时 logoutToLogin 内部会去重，不会重复跳转；提示用单独的 key，不覆盖后端的错误信息
    await logoutToLogin(t("bindGoogleRelogin"), { type: "warning", key: "bind-google-relogin" });
  };
  return { login, loginAfterBindGoogle, clearBindGoogleAccount };
}
// 登录页用：提交登录，loading 期间不重复提交；回到登录页即清掉可能残留的暂存账号密码（如其它标签页退出后本页刷新）
export function useLogin() {
  const loading = ref(false);
  const { login, clearBindGoogleAccount } = useLoginFlow();
  clearBindGoogleAccount();
  const onLogin = async (form: LoginData) => {
    if (loading.value) return;
    try {
      loading.value = true;
      await login(form);
    } catch (e) {
      // http 层异常已由拦截器提示，这里只记录便于排查
      console.error(e);
    } finally {
      loading.value = false;
    }
  };
  return { loading, onLogin };
}
// 绑定谷歌页用：读取登录信息，绑定成功后自动登录进入系统
export function useBindGoogleLogin() {
  const { loginAfterBindGoogle } = useLoginFlow();
  return { loginAfterBindGoogle, loginInfo: readLoginInfo(), isSuperMerchant: isSuperMerchant() };
}
