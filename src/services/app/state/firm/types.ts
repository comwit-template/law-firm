import type { Query } from '@comwit/state'
import type { Column, Directory, Firm } from '@/lib/firm'
import type { ColumnFilter } from '@/services/app/api/firm'
import type { Pageable } from '@/server/repository/types'

export type ColumnArg = { category: string; practiceId: string; page: number }
export type RelatedArg = ColumnFilter & { limit: number }

export type FirmState = {
  info: Query<Firm | null>
  directory: Query<Directory>
  columns: Query<Pageable<Column>, ColumnArg>
  column: Query<Column | null, string, Column>
  /** 홈, 업무분야, 구성원, 전체 검색에 붙는 짧은 목록 */
  related: Query<Pageable<Column>, RelatedArg>
  /** 업무분야를 상황으로 볼지, 분야로 볼지 */
  practiceView: 'situation' | 'field'
  peopleArg: { word: string; practiceId: string }
}

export type FirmActions = {
  setPracticeView(view: FirmState['practiceView']): void
  findPeople(change: Partial<FirmState['peopleArg']>): void
}
