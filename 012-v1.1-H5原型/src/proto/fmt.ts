// 金额千分位（印度卢比也按 1,234,567 三位分组，与设计稿一致）
// 手机号打码：98765 43210 → 98****3210（12-12 O16）
export const maskPh = (s: string) => s.replace(/(\d{2})\d{3} ?\d(\d{4})/, '$1****$2')
// 卖出时长（12-16）：当前时间 − 母单创建时间；满 1 天「X天X小时」，满 1 小时「X小时X分」，不到 1 小时「X分钟」
export const durKey = (min: number): [string, ...number[]] => { const d = Math.floor(min / 1440), h = Math.floor((min % 1440) / 60), m = Math.max(1, Math.floor(min % 60)); return d ? ['{n}天{n}小时', d, h] : min >= 60 ? ['{n}小时{n}分', h, Math.floor(min % 60)] : ['{n}分钟', m] }
export const fmt = (n: number, d = 0) => n.toFixed(d).replace(/\B(?=(\d{3})+(?!\d))/g, ',').replace(/(\.\d*?),/g, '$1')
// 按天分组的日期（12-16）：只有今天写「今天 · 12-01」，其他日期写「11-30 周一」，不写「昨天」。md = 'MM-DD'，示意数据都是 2026 年
export const dayKey = (md: string, today = false): [string, string, string] => {
  const [m, d] = md.split('-')
  return [today ? '今天 · {n}-{n}' : '{n}-{n} 周' + '日一二三四五六'[new Date(2026, +m - 1, +d).getDay()], m, d]
}
