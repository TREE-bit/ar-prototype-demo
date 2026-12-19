// 内联样式里的 px 不会被 postcss-pxtorem 转换，统一用这个换成 rem（1rem = 39px，设计稿 390 宽）
export const rem = (n: number) => `${n / 39}rem`
