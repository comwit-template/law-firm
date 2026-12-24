import { keepPreviousData, model, query } from '@comwit/state'
import { emptyPage } from '@/lib/firm'
import { adminContent } from '@/services/admin/api/content'
import type { Pageable } from '@/server/repository/types'
import type { AdminContentState, ContentKind, ContentMap, ListArg } from './types'

const list = <K extends ContentKind>(kind: K, limit: number) =>
  query<Pageable<ContentMap[K]['view']>, ListArg>({
    initialData: emptyPage(),
    queryFn: ({ search, page }) => adminContent.findAll(kind, { search }, { page, limit }),
    placeholderData: keepPreviousData,
  })

const first: ListArg = { search: '', page: 1 }

export const content = model<AdminContentState>({
  practice: list('practice', 50),
  person: list('person', 50),
  column: list('column', 10),
  args: { practice: first, person: first, column: first },
  saving: false,
})
