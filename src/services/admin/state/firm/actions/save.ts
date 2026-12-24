import { action } from '@comwit/state'
import { toast } from '@/lib/components/ui/toast'
import { adminFirm } from '@/services/admin/api/firm'
import { firm } from '../model'
import type { AdminFirmActions } from '../types'

export const saveActions = action<AdminFirmActions>(({ state }) => {
  class SaveActions {
    private model = state(firm)

    async save(input: Parameters<AdminFirmActions['save']>[0]) {
      if (this.model.saving) return
      this.model.saving = true
      try {
        await adminFirm.save(input)
        this.model.info.set(input)
        toast.success('저장했어요. 사이트에 바로 보여요.')
      } catch (error) {
        toast.error(error instanceof Error ? error.message : '저장하지 못했어요. 다시 시도해 주세요.')
      } finally {
        this.model.saving = false
      }
    }
  }
  return new SaveActions()
})
