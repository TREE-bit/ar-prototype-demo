import http from "@/utils/http";
import type { LoginData, LoginRes } from "./types";
import { withEncryptedPwd } from "@/utils/rsa";

/**
 * 登录：password 组装 pwd=&nonce= 后 RSA 加密传输，字段名不变（refresh_token 刷新不带密码，原样透传）
 */
export function login(data: LoginData) {
  const config = {
    headers: {
      authorization: "Basic bWVyY2hhbnQ6bWVyY2hhbnQ=",
      "Content-Type": "application/x-www-form-urlencoded",
    },
  }
  return http.post<LoginRes>("/ar-auth/oauth/token", withEncryptedPwd(data, ["password"]), config);
}

/**
 * 获取登录用户信息
 */
export function getUserInfo() {
  return http.post("/ar-merchant/merchantInfo/merchantInfo");
}

/**
 * 获取登录用户信息
 */
// export function getUserInfo() {
//   return http.post("/ar-merchant/merchantInfoAdmin/current");
// }

/**
 * 手动下发
 */
export function merchantWithdrawApi(data: any) {
  return http.post("/ar-merchant/merchantInfo/merchantWithdraw", data);
}

/**
 * 修改ustd地址
 */
export function updateUsdtAddressApi(data: any) {
  const config = {
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
  };
  return http.post("/ar-merchant/merchantInfo/updateUsdtAddress", data, config);
}

/**
 * 修改登录密码：originalPwd / newPwd 分别组装 pwd=&nonce= 后 RSA 加密传输，字段名不变；
 * confirmNewPwd 前端已校验与 newPwd 一致，直接复用 newPwd 的密文（不明文外传，后端无论直接比对还是解密后比对都一致）
 */
export function rpwdApi(data: any) {
  const payload = withEncryptedPwd(data, ["originalPwd", "newPwd"]);
  if (typeof payload?.confirmNewPwd === "string" && payload.confirmNewPwd !== "") {
    payload.confirmNewPwd = payload.newPwd;
  }
  return http.post("/ar-merchant/merchantInfo/updateLoginPwd", payload);
}

/**
 * 退出登陆
 */
export function logout() {
  return http.post("/admin/acl/index/logout");
}

/**
 * 修改商户公钥
 */
export function setKeyApi(data: any) {
  const config = {
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
  };
  return http.post("/ar-merchant/merchantInfo/updateMerchantPublicKeyNew", data, config);
}

// 绑定google验证器
// export function setValidGoogle(data: any) {
//   const config = {
//     headers: {
//       "Content-Type": "application/x-www-form-urlencoded",
//     },
//   };
//   return http.post('/ar-merchant/api/v1/users/validGoogle', data, config)
// }

// 重置google 
// export function resetMerchantGoogle(data: any) {
//   const config = {
//     headers: {
//       "Content-Type": "application/x-www-form-urlencoded",
//     },
//   };
//   return http.post("/ar-merchant/api/v1/merchantInfoAdmin/resetMerchantGoogle", data, config);
// }
// 绑定google验证器--超级管理员
export function setValidGoogle(data: any) {
  const config = {
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
  };
  return http.post('/ar-manager/api/v1/users/validGoogle', data, config)
}
// 绑定google验证器--普通用户管
export function setValidGoogleUser(data: any) {
  const config = {
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
  };
  return http.post('/ar-merchant/merchant/manager/validGoogle', data, config)
}

// 重置google -- 超级管理员
export function resetMerchantGoogle() {
  const config = {
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
  };
  return http.post("/ar-merchant/merchantInfo/resetGoogle", config);
}
// 重置google -- 普通用户 
export function resetMerchantGoogleUser(data: any) {
  const config = {
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
  };
  return http.post("/ar-merchant/merchant/manager/resetGoogle", data, config);
}