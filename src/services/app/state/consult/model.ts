import { model } from '@comwit/state'
import type { ConsultState } from './types'

export const consult = model<ConsultState>({ sending: false, error: null, sent: false })
