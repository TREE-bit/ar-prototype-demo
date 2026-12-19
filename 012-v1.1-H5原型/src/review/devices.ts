// 评审页的机型配置。以后加机型：在 DEVICES 里加一条即可，手机框按这里的尺寸画。
// width / height = 屏幕的 CSS 像素（720 宽的屏按 2 倍像素比 = 360）；radius = 屏幕圆角；color = 边框颜色
// bezel = 边框粗细 [上, 左右, 下]，按真机机身和屏幕尺寸换算；cut = 前摄样式：hole 挖孔 / drop 水滴屏
// inch / res = 屏幕尺寸和真实分辨率，只用来显示
export interface Device { key: string; name: string; width: number; height: number; radius: number; bezel: [number, number, number]; color: string; cut?: 'hole' | 'drop'; inch?: string; res?: string }
export const DEVICES: Device[] = [
  { key: 'default', name: '默认（390 × 844）', width: 390, height: 844, radius: 26, bezel: [10, 10, 10], color: '#1F262F' },
  // 12-17：印度低收入用户常用的 5 款安卓（近 3 年 Counterpoint 畅销榜上榜次数 + 首发价 ₹15,000 以内）
  { key: 'redmi13c', name: 'Redmi 13C 5G', width: 360, height: 800, radius: 24, bezel: [24, 18, 36], color: '#23272E', cut: 'drop', inch: '6.74', res: '720 × 1600' },
  { key: 'vivoy29', name: 'vivo Y29 5G', width: 360, height: 804, radius: 26, bezel: [22, 17, 34], color: '#1E2126', cut: 'hole', inch: '6.68', res: '720 × 1608' },
  { key: 'redmi14c', name: 'Redmi 14C 5G', width: 360, height: 820, radius: 24, bezel: [24, 18, 36], color: '#23272E', cut: 'drop', inch: '6.88', res: '720 × 1640' },
  { key: 'oppoa6x', name: 'OPPO A6x 5G', width: 360, height: 785, radius: 26, bezel: [21, 17, 33], color: '#202329', cut: 'hole', inch: '6.75', res: '720 × 1570' },
  { key: 'realmec53', name: 'realme C53', width: 360, height: 800, radius: 24, bezel: [22, 16, 34], color: '#1C1E22', cut: 'drop', inch: '6.74', res: '720 × 1600' },
]
