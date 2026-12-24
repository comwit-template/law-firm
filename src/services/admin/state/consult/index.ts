'use client'

export * from './types'

import { create } from '@comwit/state'
import { manageActions } from './actions/manage'
import { consult } from './model'
import type { AdminConsultActions, AdminConsultState } from './types'

export const useAdminConsult = create<AdminConsultState, AdminConsultActions>(consult, { actions: [manageActions] })
