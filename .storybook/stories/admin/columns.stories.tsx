import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { screen, userEvent, within } from 'storybook/test'
import { adminRoutes } from '../../../src/lib/admin-routes'
import { AdminColumns } from '../../../src/services/admin/page/contents'

const meta = {
  id: 'admin-columns',
  title: '어드민/칼럼·소식',
  component: AdminColumns,
  parameters: { nextjs: { navigation: { pathname: adminRoutes.columns } } },
} satisfies Meta<typeof AdminColumns>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
export const Editing: Story = {
  name: '고치기',
  play: async ({ canvasElement }) => {
    const [edit] = await within(canvasElement).findAllByRole('button', { name: /고치기$/ })
    await userEvent.click(edit)
    await screen.findByRole('dialog')
  },
}
