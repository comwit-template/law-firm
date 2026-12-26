'use server'

import { consultStatus } from '@/lib/firm'
import { kstDateTime } from '@/lib/kst'
import { createAction } from '@/lib/utils'
import { requireAdmin } from '@/server/auth'
import { firmAction, mapPage, pageRequest } from '@/server/firm'
import { consultRepository } from '@/server/repository'
import type { AdminConsultAPI } from '../types'

/** 목록에 보이는 글자 수 */
const PREVIEW = 24

const _findAll: AdminConsultAPI['findAll'] = (status, pageable) =>
  firmAction(async () => {
    await requireAdmin()
    const [rows, counts] = await Promise.all([
      consultRepository.findAll({ status: consultStatus.nullable().parse(status) }, pageRequest.parse(pageable)),
      consultRepository.countByStatus(),
    ])
    const page = mapPage(rows, ({ id, name, practiceId, lawyerName, story, status: state, createdAt }) => ({
      id,
      name,
      practiceId,
      lawyerName,
      preview: story.length > PREVIEW ? `${story.slice(0, PREVIEW)}…` : story,
      status: state,
      createdLabel: kstDateTime(createdAt),
    }))
    return { ...page, counts }
  })

export const findAll = createAction(_findAll)
