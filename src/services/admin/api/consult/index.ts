import { resolveActions } from '@/lib/utils'

export * from './types'

import { find } from './actions/find'
import { findAll } from './actions/find-all'
import { remove } from './actions/remove'
import { setStatus } from './actions/set-status'

export const adminConsult = resolveActions({ findAll, find, setStatus, remove })
