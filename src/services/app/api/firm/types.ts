import type { Column, Directory, Firm } from '@/lib/firm'
import type { PageRequest, Pageable } from '@/server/repository/types'

export interface FirmAPI {
  /** 사무소 이름, 첫 화면, 오시는 길, 연락처 */
  find: () => Promise<Firm>
  /** 업무분야와 구성원 전체. 정해 둔 순서대로. */
  findDirectory: () => Promise<Directory>
  /** 칼럼과 소식. 비운 조건은 보지 않는다. */
  findColumns: (filter: ColumnFilter, pageable: PageRequest) => Promise<Pageable<Column>>
  /** 없는 글은 null */
  findColumn: (id: string) => Promise<Column | null>
}

export type ColumnFilter = { search?: string; category?: string; practiceId?: string; authorId?: string }
