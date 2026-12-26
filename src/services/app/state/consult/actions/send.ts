import { action } from '@comwit/state'
import { clearConsults, sampleConsult } from '@/lib/sample-firm'
import { sampleSite } from '@/lib/site-mode'
import { consult as liveConsult } from '@/services/app/api/consult'
import { consult } from '../model'
import type { ConsultActions } from '../types'

const api = sampleSite ? sampleConsult : liveConsult

export const sendActions = action<ConsultActions>(({ state }) => {
  class SendActions {
    private model = state(consult)

    async send(input: Parameters<ConsultActions['send']>[0]) {
      if (this.model.sending) return
      this.model.sending = true
      this.model.error = null
      try {
        await api.create(input)
        this.model.sent = true
      } catch (error) {
        this.model.error = error instanceof Error ? error.message : '신청서를 전송하지 못했습니다. 입력한 내용은 그대로 두고 잠시 후 다시 시도해 주세요.'
      } finally {
        this.model.sending = false
      }
    }
    reset() {
      if (sampleSite) clearConsults()
      this.model.sent = false
      this.model.error = null
    }
  }
  return new SendActions()
})
