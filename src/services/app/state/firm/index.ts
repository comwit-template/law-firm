'use client'

export * from './types'

import { create } from '@comwit/state'
import { browseActions } from './actions/browse'
import { firm } from './model'
import type { FirmActions, FirmState } from './types'

export const useFirm = create<FirmState, FirmActions>(firm, { actions: [browseActions] })
