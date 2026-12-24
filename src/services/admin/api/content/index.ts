import { resolveActions } from '@/lib/utils'

export * from './types'

import { findAll } from './actions/find-all'
import { move } from './actions/move'
import { remove } from './actions/remove'
import { save } from './actions/save'

export const adminContent = resolveActions({ findAll, save, move, remove })
