'use server'

import { consultSchema } from '@/lib/firm'
import { ActionError, createAction } from '@/lib/utils'
import { firmAction } from '@/server/firm'
import { consultRepository } from '@/server/repository'
import type { ConsultAPI } from '../types'

const HOUR = 60 * 60 * 1000
/** 한 연락처로 한 시간에 받을 신청과, 사이트 전체가 한 시간에 받을 신청. */
const PER_CONTACT = 5
const PER_SITE = 60

const _create: ConsultAPI['create'] = (input) =>
  firmAction(async () => {
    const parsed = consultSchema.parse(input)
    const since = new Date(Date.now() - HOUR)
    const [same, all] = await Promise.all([
      consultRepository.countSince(since, parsed.contact),
      consultRepository.countSince(since),
    ])
    if (same >= PER_CONTACT || all >= PER_SITE)
      throw new ActionError('현재 온라인 접수 한도를 초과했습니다. 전화로 문의해 주세요.')
    await consultRepository.create(parsed)
  })

export const create = createAction(_create)
