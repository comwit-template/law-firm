import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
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
/** 상황을 차례로 모두 눌러 얼굴, 첫마디, 분야 링크가 함께 바뀌는지 본다. */
export const Chosen: Story = {
  name: '상황 고르기',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    for (const { text, answer, person, practice } of situations) {
      const situation = await canvas.findByRole('button', { name: text })
      await userEvent.click(situation)
      await expect(situation).toHaveAttribute('aria-pressed', 'true')
      await expect(await canvas.findByAltText(`${person.name} ${person.role}`)).toBeInTheDocument()
      // 넓은 화면은 사진 아래, 좁은 화면은 목록 안에 같은 답이 있다.
      await expect(canvas.getAllByText(answer).length).toBeGreaterThan(0)
      await expect(canvas.getAllByRole('link', { name: practice.title })[0]).toHaveAttribute('href', `/practice/${practice.id}`)
    }
  },
}
