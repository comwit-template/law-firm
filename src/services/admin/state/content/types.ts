import type { Query } from '@comwit/state'
import type { ContentKind, ContentMap, OrderedKind } from '@/services/admin/api/content'
import type { Pageable } from '@/server/repository/types'

export type { ContentKind, ContentMap, OrderedKind } from '@/services/admin/api/content'
export type ListArg = { search: string; page: number }

export type AdminContentState = {
  [K in ContentKind]: Query<Pageable<ContentMap[K]['view']>, ListArg>
} & {
  args: Record<ContentKind, ListArg>
  saving: boolean
}

export type AdminContentActions = {
  find(kind: ContentKind, change: Partial<ListArg>): void
  /** 저장하면 true. 실패하면 이유를 알리고 false. */
  save<K extends ContentKind>(kind: K, id: string | null, input: ContentMap[K]['input']): Promise<boolean>
  /** 한 칸 앞(-1)이나 뒤(1)로 옮긴다. */
  move(kind: OrderedKind, id: string, step: -1 | 1): Promise<void>
  remove(kind: ContentKind, id: string, title: string): Promise<void>
}
