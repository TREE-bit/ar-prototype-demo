// 短信验证码校验失败的 3 种提示（12-17：后端 verifyOtp 的 1131 要拆成 3 个码，按拆开后的显示）。
// 「OTP 确认到账」没连上（999999）不走这里：弹层关掉，只 Toast「账户没连上，请重新连接」，订单照常处理（12-23）
// 重连 OTP、连接付款账户、添加收款账户、OTP 解冻、OTP 确认到账、UPI 自助解禁都从这里取，不要各写各的。
// 原型演示：000000 = 验证码错误；888888 = 验证码过期；999999 = 验证码对，但账户没连上。red = 格子变红；resend = 马上可以重新发送
export type OtpFail = { text: string; red: boolean; resend: boolean }
export const OTP_FAIL: Record<string, OtpFail> = {
  '000000': { text: '验证码错误，请重新输入', red: true, resend: false },
  '888888': { text: '验证码已过期，请重新发送', red: false, resend: true },
  '999999': { text: '验证失败，请重新发送验证码', red: true, resend: true },
}
export const otpFail = (code: string): OtpFail | null => OTP_FAIL[code] || null
