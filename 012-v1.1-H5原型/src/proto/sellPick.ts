// 卖出页 → 查看全部收款账户（/main/collection?pick=1）→ 点一个账户 → 回卖出页并选中（12-17 11:28）
import type { Acc } from '@/mock/sell'
export const sellPick: { draft: { amount: number; card: boolean; noticeDone: boolean; accId: string } | null; acc: Acc | null } = { draft: null, acc: null }
