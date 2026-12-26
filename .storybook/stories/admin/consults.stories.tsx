import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, screen, userEvent, within } from 'storybook/test'
import { adminRoutes } from '../../../src/lib/admin-routes'
import AdminConsults from '../../../src/services/admin/page/consults'

const meta = {
  id: 'admin-consults',
  title: '어드민/상담 신청',
  component: AdminConsults,
  parameters: { nextjs: { navigation: { pathname: adminRoutes.dashboard } } },
} satisfies Meta<typeof AdminConsults>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
export const Opened: Story = {
  name: '열어 보고 상태 바꾸기',
  play: async ({ canvasElement }) => {
    await userEvent.click(await within(canvasElement).findByRole('button', { name: /김하늘/ }))
    const sheet = within(await screen.findByRole('dialog'))
    await expect(await sheet.findByText(/1월 중순에/)).toBeVisible()
    await expect(await sheet.findByText('서이든')).toBeVisible()
    await userEvent.click(sheet.getByRole('button', { name: '연락함' }))
  },
}
