import { fn } from 'storybook/test'
import type { ConsultAPI } from '../../../src/services/app/api/consult'

export const consult = { create: fn<ConsultAPI['create']>(async () => undefined) } satisfies ConsultAPI
