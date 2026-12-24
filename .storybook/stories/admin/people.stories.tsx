import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { screen, userEvent, within } from 'storybook/test'
import { adminRoutes } from '../../../src/lib/admin-routes'
import { AdminPeople } from '../../../src/services/admin/page/contents'

const meta = {
  id: 'admin-people',
  title: '어드민/구성원',
  component: AdminPeople,
  parameters: { nextjs: { navigation: { pathname: adminRoutes.people } } },
} satisfies Meta<typeof AdminPeople>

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
