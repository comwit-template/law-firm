import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import PracticeDetail from '../../../src/services/app/page/practice-detail'

const meta = {
  id: 'app-practice-detail',
  title: '사용자/업무분야 상세',
  component: PracticeDetail,
  parameters: { nextjs: { navigation: { pathname: '/practice/lease', segments: [['id', 'lease']] } } },
} satisfies Meta<typeof PracticeDetail>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
