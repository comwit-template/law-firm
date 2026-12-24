import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import { homeSituations } from '../../../src/lib/firm'
import { sampleData } from '../../../src/lib/sample-firm'
import Home from '../../../src/services/app/page/home'

const last = homeSituations(sampleData).at(-1)!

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
    const situation = await canvas.findByRole('button', { name: last.text })
    await userEvent.click(situation)
    await expect(situation).toHaveAttribute('aria-pressed', 'true')
    await expect(await canvas.findByAltText(`${last.person.name} ${last.person.role}`)).toBeInTheDocument()
  },
}
