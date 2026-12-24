import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import Search from '../../../src/services/app/page/search'

const meta = {
  id: 'app-search',
  title: '사용자/전체 검색',
  component: Search,
  parameters: { nextjs: { navigation: { pathname: '/search', query: { q: '보증금' } } } },
} satisfies Meta<typeof Search>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
