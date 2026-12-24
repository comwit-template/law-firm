import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { adminRoutes } from '../../../src/lib/admin-routes'
import AdminFirm from '../../../src/services/admin/page/firm'

const meta = {
  id: 'admin-firm',
  title: '어드민/사무소 정보',
  component: AdminFirm,
  parameters: { nextjs: { navigation: { pathname: adminRoutes.firm } } },
} satisfies Meta<typeof AdminFirm>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
