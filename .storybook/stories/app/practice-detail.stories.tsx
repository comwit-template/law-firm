import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import PracticeDetail from '../../../src/services/app/page/practice-detail'
import { sampleData } from '../../../src/lib/sample-firm'

const { id } = sampleData.practices[0]

const meta = {
  id: 'app-practice-detail',
  title: '사용자/업무분야 상세',
  component: PracticeDetail,
  parameters: { nextjs: { navigation: { pathname: `/practice/${id}`, segments: [['id', id]] } } },
} satisfies Meta<typeof PracticeDetail>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
