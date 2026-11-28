/* 登录接口参数类型：password 为明文，login 接口内部会自动 RSA 加密；refresh_token 刷新时只带 grant_type 与 refresh_token */
export interface LoginData {
    username: string
    password: string
    totpCode?: string
    remember?: boolean
    grant_type: string
    refresh_token?: string
}
export interface LoginHeader{
    headers: {
        authorization: string;
        'Content-Type': string;
    };
}

export interface LoginRes {
[x: string]: string
    access_token: string
    expires_in: number
    jti: string
    refresh_token: string
    scope: string
    token_type: string
    userId: number
    username: string
    googlesecret: string
    accessToken: any
}


export interface IResponse {
    code: number | string;
    data: any;
    msg: string;
}
  
/** 用户权限数据类型 */
export interface AuthInfo {
    buttons: string[]
    roles: string[]
    routes: string[]
}
  
/* 
用户信息接口返回值类型

*/

export interface UserInfoRes {
    account:string
    allCollectionAmount:string
    allTransferAmount:string
    balance:number
    code:string
    country:string
    createTime:string
    currency:string
    deleted:string
    email:string
    frozenAmount:string
    googlesecret:string
    logins:string
    md5Key:string
    mobile:string
    nickname:string
    notifyUrl:string
    payRate:string
    privateKey:string
    status:string
    transferAmount:string
    transferCount:string
    transferRate:string
    usdtAddress:string
    username:string
    website:string
    userId?: string
    avatar: string

}
  