import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import Practices from '../../../src/services/app/page/practices'

const meta = {
  id: 'app-practices',
  title: '사용자/업무분야',
  component: Practices,
  parameters: { nextjs: { navigation: { pathname: '/practice' } } },
} satisfies Meta<typeof Practices>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
