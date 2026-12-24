'use client'

export * from './types'

import { create } from '@comwit/state'
import { manageActions } from './actions/manage'
import { content } from './model'
import type { AdminContentActions, AdminContentState } from './types'

export const useAdminContent = create<AdminContentState, AdminContentActions>(content, { actions: [manageActions] })
