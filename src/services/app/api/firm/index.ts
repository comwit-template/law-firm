import { resolveActions } from '@/lib/utils'

export * from './types'

import { find } from './actions/find'
import { findDirectory } from './actions/find-directory'
import { findColumn, findColumns } from './actions/columns'

export const firm = resolveActions({ find, findDirectory, findColumns, findColumn })
