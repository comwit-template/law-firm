import { fn } from 'storybook/test'
import { sampleData } from '../../../src/lib/sample-firm'
import type { AdminFirmAPI } from '../../../src/services/admin/api/firm'

export const adminFirm = {
  find: fn<AdminFirmAPI['find']>(async () => structuredClone(sampleData.firm)),
  save: fn<AdminFirmAPI['save']>(async () => undefined),
} satisfies AdminFirmAPI
