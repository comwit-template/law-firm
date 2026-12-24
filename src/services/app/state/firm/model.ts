import { keepPreviousData, model, query, type QuerySeedContext } from '@comwit/state'
import { emptyPage, type Column, type Directory, type Firm } from '@/lib/firm'
import { sampleFirm } from '@/lib/sample-firm'
import { sampleSite } from '@/lib/site-mode'
import type { Pageable } from '@/server/repository/types'
import { firm as liveFirm } from '@/services/app/api/firm'
import type { ColumnArg, FirmState, RelatedArg } from './types'

// 견본과 실제가 갈리는 곳은 여기 하나다. api/*/index.ts 는 빌드가 통째로 바꿔 쓰므로 조건을 넣을 수 없다.
const api = sampleSite ? sampleFirm : liveFirm

export const firm = model<FirmState>({
  info: query<Firm | null>({ initialData: null, queryFn: () => api.find() }),
  directory: query<Directory>({ initialData: { practices: [], people: [] }, queryFn: () => api.findDirectory() }),

  columns: query<Pageable<Column>, ColumnArg>({
    initialData: emptyPage(),
    queryFn: ({ category, practiceId, page }) => api.findColumns({ category, practiceId }, { page, limit: 10 }),
    placeholderData: keepPreviousData,
  }),
  column: query<Column | null, string, Column>({
    initialData: null,
    queryFn: (id) => api.findColumn(id),
    /** 목록에서 넘어온 상세는 목록에 있던 내용을 바로 그린다. */
    seed: (id, { state }: QuerySeedContext<FirmState>) =>
      [...state.columns.data.items, ...state.related.data.items].find((item) => item.id === id),
  }),
  related: query<Pageable<Column>, RelatedArg>({
    initialData: emptyPage(),
    queryFn: ({ limit, ...filter }) => api.findColumns(filter, { page: 1, limit }),
  }),

  practiceView: 'situation',
  peopleArg: { word: '', practiceId: '' },
})
