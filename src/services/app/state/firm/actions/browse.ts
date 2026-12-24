import { action } from '@comwit/state'
import { firm } from '../model'
import type { FirmActions } from '../types'

export const browseActions = action<FirmActions>(({ state }) => {
  class BrowseActions {
    private model = state(firm)

    setPracticeView(view: Parameters<FirmActions['setPracticeView']>[0]) {
      this.model.practiceView = view
    }
    findPeople(change: Parameters<FirmActions['findPeople']>[0]) {
      this.model.peopleArg = { ...this.model.peopleArg, ...change }
    }
  }
  return new BrowseActions()
})
