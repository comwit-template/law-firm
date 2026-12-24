import { adminFirm } from './api/admin-firm'
import { adminContent } from './api/admin-content'
import { adminConsult, resetConsults } from './api/admin-consult'
import type { MockInstance } from 'storybook/test'

/** 이야기마다 부른 기록과 바뀐 견본을 되돌린다. 기본 응답은 그대로 둔다. */
export function resetAdminMocks() {
  resetConsults()
  for (const api of [adminFirm, adminContent, adminConsult])
    for (const method of Object.values(api)) (method as unknown as MockInstance).mockClear()
}
