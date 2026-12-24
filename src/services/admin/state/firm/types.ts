import type { Query } from '@comwit/state'
import type { Firm } from '@/lib/firm'

export type AdminFirmState = { info: Query<Firm | null>; saving: boolean }
export type AdminFirmActions = { save(firm: Firm): Promise<void> }
