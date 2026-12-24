import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import PersonDetail from '../../../src/services/app/page/person-detail'
import { sampleData } from '../../../src/lib/sample-firm'

const { id } = sampleData.people[0]

const meta = {
  id: 'app-person-detail',
  title: '사용자/구성원 상세',
  component: PersonDetail,
  parameters: { nextjs: { navigation: { pathname: `/people/${id}`, segments: [['id', id]] } } },
} satisfies Meta<typeof PersonDetail>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
