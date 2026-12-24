import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ColumnDetail from '../../../src/services/app/page/column-detail'

const meta = {
  id: 'app-column-detail',
  title: '사용자/칼럼 상세',
  component: ColumnDetail,
  parameters: { nextjs: { navigation: { pathname: '/columns/police-call', segments: [['id', 'police-call']] } } },
} satisfies Meta<typeof ColumnDetail>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
