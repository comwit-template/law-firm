import type { Column, ColumnInput, Person, PersonInput, Practice, PracticeInput } from '@/lib/firm'
import type { PageRequest, Pageable } from '@/server/repository/types'

/** 관리자에서 같은 방식으로 고치는 세 가지 내용. */
export type ContentMap = {
  practice: { view: Practice; input: PracticeInput }
  person: { view: Person; input: PersonInput }
  column: { view: Column; input: ColumnInput }
}
export type ContentKind = keyof ContentMap
/** 순서를 바꿀 수 있는 내용. 칼럼은 날짜순이다. */
export type OrderedKind = 'practice' | 'person'

export interface AdminContentAPI {
  findAll: <K extends ContentKind>(
    kind: K,
    filter: { search: string },
    pageable: PageRequest,
  ) => Promise<Pageable<ContentMap[K]['view']>>
  /** id 가 null 이면 새로 만든다. */
  save: <K extends ContentKind>(kind: K, id: string | null, input: ContentMap[K]['input']) => Promise<void>
  /** 목록에서 한 칸 앞(-1)이나 뒤(1)로 옮긴다. */
  move: (kind: OrderedKind, id: string, step: -1 | 1) => Promise<void>
  remove: (kind: ContentKind, id: string) => Promise<void>
}
