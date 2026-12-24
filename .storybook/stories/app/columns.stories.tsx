import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import Columns from '../../../src/services/app/page/columns'

const meta = {
  id: 'app-columns',
  title: '사용자/칼럼·소식',
  component: Columns,
  parameters: { nextjs: { navigation: { pathname: '/columns' } } },
} satisfies Meta<typeof Columns>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
