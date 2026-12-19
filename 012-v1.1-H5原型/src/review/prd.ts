// PRD 原文：本地打包读 UIUX/003 v1.1 PRD/A版-7段（和 001 原型文件夹同级）；
// 仓库副本读本目录 prd/。改了 PRD 重新 npm run build 就更新。
// 键是模块编号（000 总纲、001–025、900 附录）
const files = {
  ...import.meta.glob('../../../003 v1.1 PRD/A版-7段/*.md', { query: '?raw', import: 'default', eager: true }),
  ...import.meta.glob('../../prd/*.md', { query: '?raw', import: 'default', eager: true }),
} as Record<string, string>
export const PRD: Record<string, { name: string; md: string }> = {}
for (const [path, md] of Object.entries(files)) { const f = path.split('/').pop()!.replace(/\.md$/, ''); PRD[f.slice(0, 3)] = { name: f, md } }
/** 原型页面编号 → PRD 模块（子页面跟着父模块，如 003-1 → 003） */
export const prdOf = (no: string) => PRD[no.slice(0, 3)]
