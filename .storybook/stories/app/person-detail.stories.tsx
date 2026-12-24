import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import PersonDetail from '../../../src/services/app/page/person-detail'

const meta = {
  id: 'app-person-detail',
  title: '사용자/구성원 상세',
  component: PersonDetail,
  parameters: { nextjs: { navigation: { pathname: '/people/han-yeoul', segments: [['id', 'han-yeoul']] } } },
} satisfies Meta<typeof PersonDetail>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
