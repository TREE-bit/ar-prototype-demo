// 交互流程图：数据在 flows.json（和 Figma「000-1 交互流程图」页同一份），这里只做两件事：
// 1. 每个节点按 Figma 画框编号找到原型里的状态，点节点右侧手机直接切过去；
// 2. 告诉评审页哪一页该显示哪几张图。
import data from './flows.json'
import { PAGES } from './registry'

export type NodeKind = 'c' | 'n' | 'w' | 's' | 'd'
export type FlowNode = [id: string, lane: string, col: number, row: number, kind: NodeKind, title: string, ref: string, figma: string]
export type FlowEdge = [from: string, to: string, label?: string, style?: string]
export interface Flow { id: string; figma: string; pages: string[]; name: string; sub: string; lanes: [string, string][]; nodes: FlowNode[]; edges: FlowEdge[]; foot?: string }
export interface PopupTable { id: string; figma: string; pages: string[]; name: string; sub: string; cols: string[]; rows: string[][] }

export const FLOWS = data.flows as unknown as Flow[]
export const POPUPS = data.popups as unknown as PopupTable

/** 画框编号 → 原型里用到这个画框的状态。figma 可以写多个（用 | 隔开，第一个是 Figma 链接用的）；先找当前页，再找本图涉及的页面 */
export const idsOf = (figma: string) => (figma ? figma.split('|').map((x) => x.replace(':', '-')) : [])
export function targetOf(flow: Flow, figma: string, cur = ''): { page: string; key: string } | null {
  const ids = idsOf(figma); if (!ids.length) return null
  const find = (ok: (no: string) => boolean) => { for (const p of PAGES) if (ok(p.no)) for (const s of p.states || []) if (s.figma && ids.includes(s.figma)) return { page: p.no, key: s.key }; return null }
  return find((no) => no === cur) || find((no) => flow.pages.includes(no)) || find(() => true)
}
/** 右侧正在显示的画面用的是哪个画框 */
export const figmaOf = (page: string, key: string) => PAGES.find((p) => p.no === page)?.states?.find((s) => s.key === key)?.figma || ''

const near = (pages: string[], no: string) => pages.includes(no) || pages.includes(no.slice(0, 3))
export const flowsOf = (no: string) => FLOWS.filter((f) => near(f.pages, no))
export const hasPopups = (no: string) => near(POPUPS.pages, no)
