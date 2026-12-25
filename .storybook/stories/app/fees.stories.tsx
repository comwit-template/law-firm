import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import Fees from '../../../src/services/app/page/fees'

const meta = {
  id: 'app-fees',
  title: '사용자/수임 안내',
  component: Fees,
  parameters: { nextjs: { navigation: { pathname: '/fees' } } },
} satisfies Meta<typeof Fees>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
