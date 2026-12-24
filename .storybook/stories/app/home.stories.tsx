import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import Home from '../../../src/services/app/page/home'

const meta = {
  id: 'app-home',
  title: '사용자/홈',
  component: Home,
  parameters: { nextjs: { navigation: { pathname: '/' } } },
} satisfies Meta<typeof Home>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
export const Chosen: Story = {
  name: '상황 고르기',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const situation = await canvas.findByRole('button', { name: '일한 돈을 받지 못했어요' })
    await userEvent.click(situation)
    await expect(situation).toHaveAttribute('aria-pressed', 'true')
    await expect(await canvas.findByAltText('남기준 변호사')).toBeInTheDocument()
  },
}
