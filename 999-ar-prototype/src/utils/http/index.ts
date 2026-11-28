import axios, {
  InternalAxiosRequestConfig,
  AxiosInstance,
  AxiosResponse,
} from "axios";
import { showMessage } from "./status";
import { message } from "ant-design-vue";
import router from "@/router";
import { login } from "@/api/user";
import i18n from "@/languages/index";
import { WEAK_PASSWORD_CODE } from "@/utils/weakPassword";
import type { LoginData } from "@/api/user/types";
import { clearLoginCache } from "@/hooks/constants";
import { isPrototypeMode, mockAxiosResponse } from "@/mock/prototype";

const TOKEN_URL = "/ar-auth/oauth/token";
const SESSION_EXPIRED_MSG = "登录已过期，请重新登录";
// 登录和刷新 token 走同一个接口，按请求体区分刷新请求（urlencoded 字符串或尚未序列化的对象）
const isRefreshRequest = (config: any) => {
  if (config?.url !== TOKEN_URL) return false;
  const data = config?.data;
  return typeof data === "string" ? data.includes("grant_type=refresh_token") : data?.grant_type === "refresh_token";
};
// 业务 code 452：后端要求强制下线（提示后端返回的信息，清除登录缓存并回到登录页）
const FORCE_LOGOUT_CODE = "452";

let isLoggingOut = false;
/**
 * 统一的「下线回登录页」：452 强制下线、401/刷新 token 失败、主动退出、绑定谷歌后自动登录失败都走这里
 * 提示带 key 去重（并发多个请求同时失败只弹一次），清除全部登录态，跳转带守卫（已在登录页或跳转进行中不重复跳）
 */
export const logoutToLogin = (
  msg?: string,
  options: { type?: "error" | "warning"; key?: string; duration?: number } = {},
) => {
  const { type = "error", key = "logout-to-login", duration = 5 } = options;
  if (msg) message[type]({ content: msg, key, duration });
  clearLoginCache();
  if (isLoggingOut || router.currentRoute.value.path === "/login") return Promise.resolve();
  isLoggingOut = true;
  return router.push("/login").finally(() => {
    isLoggingOut = false;
  });
};

let isRefreshToken = false;
// 刷新 token 期间到达的 401 请求先排队：刷新成功后重发，失败则一并 reject（否则这些请求永远不会结束）
let requests: Array<{ retry: () => void; reject: (e: unknown) => void }> = [];
const flushRequests = (error?: unknown) => {
  const pending = requests;
  requests = [];
  pending.forEach((r) => (error === undefined ? r.retry() : r.reject(error)));
};
// 用 refresh_token 换新 token 并重发当前请求；刷新失败则下线
const refreshAndRetry = (config: any, status: number) => {
  // 已经用新 token 重发过一次仍然 401：不再反复刷新，直接下线
  if (config?._retried) {
    logoutToLogin(SESSION_EXPIRED_MSG);
    return Promise.reject(new Error("request still unauthorized after token refresh"));
  }
  config._retried = true;
  if (isRefreshToken) {
    return new Promise((resolve, reject) => {
      requests.push({ retry: () => resolve(axiosInstance(config)), reject });
    });
  }
  const refresh_token = localStorage.getItem("refresh_token");
  if (!refresh_token) {
    logoutToLogin(showMessage(status));
    return Promise.reject(new Error("no refresh token"));
  }
  isRefreshToken = true;
  // 刷新只带 grant_type 与 refresh_token（LoginData 以密码登录为准，这里断言即可）
  return login({ grant_type: "refresh_token", refresh_token } as LoginData)
    .then(
      (res: any) => {
        if (res?.access_token && res?.refresh_token) {
          localStorage.setItem("token", res.access_token);
          localStorage.setItem("refresh_token", res.refresh_token);
          flushRequests();
          return axiosInstance(config);
        }
        // 刷新接口返回业务错误（拦截器已提示并下线）或非预期结构
        logoutToLogin();
        const err = new Error("refresh token failed");
        flushRequests(err);
        return Promise.reject(err);
      },
      (e: any) => {
        // 刷新请求的失败在错误拦截器里不提示（452 和断网除外），统一在这里按「登录已过期」提示一次
        const code = String(e?.response?.data?.code);
        const shown = !e?.response || code === FORCE_LOGOUT_CODE;
        logoutToLogin(shown ? undefined : SESSION_EXPIRED_MSG);
        flushRequests(e);
        return Promise.reject(e);
      },
    )
    .finally(() => {
      isRefreshToken = false;
    });
};

const axiosInstance: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_APP_BASE_API,
  timeout: 5000,
});
// 添加请求拦截器
axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // 原型账号不打线上接口，直接返回各页面的假数据
    if (isPrototypeMode()) {
      config.adapter = () => Promise.resolve(mockAxiosResponse(config));
    }
    const token = localStorage.getItem("token");
    if (token && config.url !== TOKEN_URL) {
      config.headers.authorization = "Bearer " + token;
    }
    return config;
  },
  (error: any) => {
    // 处理请求错误
    return Promise.reject(error);
  }
);
// 添加响应拦截器
axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => {
    const { data, config } = response;
    const code = data?.code;
    if (!code || code === "1") return data;
    if (String(code) === FORCE_LOGOUT_CODE) {
      logoutToLogin(data.msg);
      return data;
    }
    if (code === "401") {
      // 登录/刷新接口本身返回 401：账号密码或令牌无效，直接下线，不走刷新
      if (config.url === TOKEN_URL) {
        logoutToLogin(data.msg || (isRefreshRequest(config) ? SESSION_EXPIRED_MSG : undefined));
        return data;
      }
      // 这里 HTTP 状态是 200，提示文案按 401 处理
      return refreshAndRetry(config, 401);
    }
    // 创建账户 / 修改密码接口判定为弱密码（DEV-957），统一提示按密码规则重新设置
    if (String(code) === WEAK_PASSWORD_CODE) {
      message.error(i18n.global.t("m221"));
      return data;
    }
    message.error(data.msg);
    return data;
  },
  async (error: any) => {
    // 请求被主动取消：不提示
    if (axios.isCancel(error)) return Promise.reject(error);
    // 没有 response：断网、请求超时等。带 key 去重，轮询页面离线时不会堆叠提示
    if (!error?.response) {
      const timeout = error?.code === "ECONNABORTED" || error?.code === "ETIMEDOUT";
      message.error({ content: showMessage(timeout ? "timeout" : "network"), key: "net-error" });
      return Promise.reject(error);
    }
    const { data, status } = error.response;
    if (String(data?.code) === FORCE_LOGOUT_CODE) {
      logoutToLogin(data.msg);
      return Promise.reject(error);
    }
    // 刷新 token 的请求失败（常见 400 invalid_grant / 401）：这里不提示，由 refreshAndRetry 统一按「登录已过期」处理一次
    if (isRefreshRequest(error.config)) return Promise.reject(error);
    // 业务 code 401，或登录接口本身 HTTP 401：已判定下线，不再进入刷新流程
    // （之前会用刚清掉的 refresh_token 再发一次注定失败的刷新，刷新再 401 时请求被永久挂起）
    const isTokenUrl = error.config?.url === TOKEN_URL;
    if (String(data?.code) === "401" || (status === 401 && isTokenUrl)) {
      // 登录接口可能以 OAuth 错误体（error_description）返回，没有任何文案时按账号密码错误提示，而不是「未授权请重新登录」
      const fallback = isTokenUrl ? "账号、密码或验证码错误(401)" : showMessage(401);
      logoutToLogin(data?.msg || data?.error_description || fallback);
      return Promise.reject(error);
    }
    if (status === 401) return refreshAndRetry(error.config, status);
    message.error(showMessage(status));
    return Promise.reject(error);
  }
);

export default axiosInstance;
