// 「连接收款账户」OTP 弹层的说明（12-16 统一）：连接和重连共用一句，001 / 003 / 003-1 / 005 / 012 都从这里取
// 不写金额、协议和后续动作；kind：sent 短信已发 / unsent 先点「发送验证码」/ pass MoneyView、Slice 多填 4 位
import { t } from './i18n'
export const otpText = (upi: string, phone: string, kind: 'sent' | 'unsent' | 'pass' = 'sent') =>
  kind === 'unsent' ? t('{upi} 已断连。点「发送验证码」，短信会发到 {phone}，填满 {n} 位自动连接。', upi, phone, 6)
  : kind === 'pass' ? t('{upi} 已断连。验证码已发到 {phone}，填完下面两项自动连接。', upi, phone)
  : t('{upi} 已断连。验证码已发到 {phone}，填满 {n} 位自动连接。', upi, phone, 6)
// 示例账户里带手机号的（98****1234@paytm），验证码就发到这个号
export const otpPhone = (upi = '', def = '98****1234') => upi.match(/^\d+\*+\d+/)?.[0] || def
