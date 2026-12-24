import { model, query } from '@comwit/state'
import type { Firm } from '@/lib/firm'
import { adminFirm } from '@/services/admin/api/firm'
import type { AdminFirmState } from './types'

export const firm = model<AdminFirmState>({
  info: query<Firm | null>({ initialData: null, queryFn: () => adminFirm.find() }),
  saving: false,
})
