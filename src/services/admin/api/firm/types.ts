import type { Firm } from '@/lib/firm'

export interface AdminFirmAPI {
  find: () => Promise<Firm>
  save: (firm: Firm) => Promise<void>
}
