'use client'

export * from './types'

import { create } from '@comwit/state'
import { saveActions } from './actions/save'
import { firm } from './model'
import type { AdminFirmActions, AdminFirmState } from './types'

export const useAdminFirm = create<AdminFirmState, AdminFirmActions>(firm, { actions: [saveActions] })
