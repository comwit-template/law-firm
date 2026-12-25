import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import About from '../../../src/services/app/page/about'

const meta = {
  id: 'app-about',
  title: '사용자/사무소',
  component: About,
  parameters: { nextjs: { navigation: { pathname: '/about' } } },
} satisfies Meta<typeof About>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
