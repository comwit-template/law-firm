import { keepPreviousData, model, query } from '@comwit/state'
import { emptyPage } from '@/lib/firm'
import { adminConsult, type ConsultView } from '@/services/admin/api/consult'
import type { AdminConsultState, ConsultArg } from './types'

export const consult = model<AdminConsultState>({
  list: query<AdminConsultState['list']['data'], ConsultArg>({
    initialData: { ...emptyPage(), counts: { new: 0, contacted: 0, done: 0 } },
    queryFn: ({ status, page }) => adminConsult.findAll(status, { page, limit: 20 }),
    placeholderData: keepPreviousData,
  }),
  arg: { status: null, page: 1 },
  detail: query<ConsultView | null, string>({ initialData: null, queryFn: (id) => adminConsult.find(id) }),
  openId: null,
  sheetOpen: false,
  saving: false,
})
