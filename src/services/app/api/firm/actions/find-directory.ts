'use server'

import { createAction } from '@/lib/utils'
import { firmAction, presentDirectory } from '@/server/firm'
import { entryRepository } from '@/server/repository'
import type { FirmAPI } from '../types'

const _findDirectory: FirmAPI['findDirectory'] = () =>
  firmAction(async () => presentDirectory(await entryRepository.findEvery()))

export const findDirectory = createAction(_findDirectory)
