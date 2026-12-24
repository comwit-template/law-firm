import { action } from '@comwit/state'
import { toast } from '@/lib/components/ui/toast'
import { popup } from '@/lib/popup'
import { adminContent } from '@/services/admin/api/content'
import { content } from '../model'
import type { AdminContentActions, ContentKind, ContentMap, OrderedKind } from '../types'

const reason = (error: unknown) => (error instanceof Error ? error.message : '문제가 생겼어요. 다시 시도해 주세요.')

export const manageActions = action<AdminContentActions>(({ state }) => {
  class ManageActions {
    private model = state(content)

    find(kind: ContentKind, change: Parameters<AdminContentActions['find']>[1]) {
      this.model.args = { ...this.model.args, [kind]: { ...this.model.args[kind], page: 1, ...change } }
    }

    async save<K extends ContentKind>(kind: K, id: string | null, input: ContentMap[K]['input']) {
      if (this.model.saving) return false
      this.model.saving = true
      try {
        await adminContent.save(kind, id, input)
        await this.model[kind].refetch()
        toast.success('저장했어요. 사이트에 바로 보여요.')
        return true
      } catch (error) {
        toast.error(reason(error))
        return false
      } finally {
        this.model.saving = false
      }
    }

    async move(kind: OrderedKind, id: string, step: -1 | 1) {
      try {
        await adminContent.move(kind, id, step)
        await this.model[kind].refetch()
      } catch (error) {
        toast.error(reason(error))
      }
    }

    async remove(kind: ContentKind, id: string, title: string) {
      const ok = await popup.confirm({ title: '지울까요?', description: `‘${title}’이(가) 사이트에서 사라져요.`, confirmText: '지우기', destructive: true })
      if (!ok) return
      try {
        await adminContent.remove(kind, id)
        await this.model[kind].refetch()
      } catch (error) {
        toast.error(reason(error))
      }
    }
  }
  return new ManageActions()
})
