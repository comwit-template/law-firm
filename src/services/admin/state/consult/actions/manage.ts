import { action, OnError } from '@comwit/state'
import type { ConsultStatus } from '@/lib/firm'
import { toast } from '@/lib/components/ui/toast'
import { popup } from '@/lib/popup'
import { adminConsult } from '@/services/admin/api/consult'
import { consult } from '../model'
import type { AdminConsultActions } from '../types'

const toastError = (error: unknown) => {
  toast.error(error instanceof Error ? error.message : '문제가 생겼어요. 다시 시도해 주세요.')
}

export const manageActions = action<AdminConsultActions>(({ state }) => {
  class ManageActions {
    private model = state(consult)

    show(change: Parameters<AdminConsultActions['show']>[0]) {
      this.model.arg = { ...this.model.arg, page: 1, ...change }
    }
    open(id: string) {
      this.model.openId = id
      this.model.sheetOpen = true
    }
    close() {
      this.model.sheetOpen = false
    }

    @OnError(toastError)
    async setStatus(id: string, status: ConsultStatus) {
      if (this.model.saving) return
      this.model.saving = true
      try {
        await adminConsult.setStatus(id, status)
        await Promise.all([this.model.detail.refetch(), this.model.list.refetch()])
      } finally {
        this.model.saving = false
      }
    }

    @OnError(toastError)
    async remove(id: string) {
      const ok = await popup.confirm({ title: '완전히 지울까요?', description: '개인정보라 되돌릴 수 없게 지워요.', confirmText: '지우기', destructive: true })
      if (!ok) return
      await adminConsult.remove(id)
      this.model.sheetOpen = false
      await this.model.list.refetch()
    }
  }
  return new ManageActions()
})
