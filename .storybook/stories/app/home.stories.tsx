import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, within } from 'storybook/test'
import { homeSituations } from '../../../src/lib/firm'
import { sampleData } from '../../../src/lib/sample-firm'
import Home from '../../../src/services/app/page/home'

const situations = homeSituations(sampleData)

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
  name: '업무분야별 변호사',
  parameters: { nextjs: { navigation: { pathname: '/', query: { practice: situations[0].practice.id } } } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const { practice, person } = situations[0]
    await expect(await canvas.findByRole('button', { name: practice.title })).toHaveAttribute('aria-pressed', 'true')
    await expect(canvas.getByRole('link', { name: '진행 절차와 준비 자료' })).toHaveAttribute('href', '/practice/' + practice.id)
    await expect(canvasElement.querySelector('a[href="/people/' + person.id + '?practice=' + practice.id + '"]')).toBeInTheDocument()
  },
}
