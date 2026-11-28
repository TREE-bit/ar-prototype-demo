/* 登录接口参数类型 */
export interface LoginData {
    username: string
    password: string
    grant_type:string
}
  
// export interface UserRes {
//     userId?: string
//     name: string
//     avatar: string
//     buttons: string[]
//     roles: string[]
//     routes: string[]
// }
  
/** 用户权限数据类型 */
export interface AuthInfo {
    buttons: string[]
    roles: string[]
    routes: string[]
}
  
/* 用户信息接口返回值类型 */
// export interface UserInfo {
//     userId?: string
//     username: string
//     avatar: string
//     mobile:string
// }
  