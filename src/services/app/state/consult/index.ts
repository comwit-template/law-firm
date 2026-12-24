'use client'

export * from './types'

import { create } from '@comwit/state'
import { sendActions } from './actions/send'
import { consult } from './model'
import type { ConsultActions, ConsultState } from './types'

export const useConsult = create<ConsultState, ConsultActions>(consult, { actions: [sendActions] })
