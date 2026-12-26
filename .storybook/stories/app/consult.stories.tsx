import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import Consult from '../../../src/services/app/page/consult'

const meta = {
  id: 'app-consult',
  title: '사용자/상담 신청',
  component: Consult,
  parameters: { nextjs: { navigation: { pathname: '/consult' } } },
} satisfies Meta<typeof Consult>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
export const Problems: Story = {
  name: '빠진 칸과 주민등록번호',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.type(await canvas.findByRole('textbox', { name: /상담 내용/ }), '제 번호는 900101-1234567 입니다.')
    await userEvent.click(canvas.getByRole('button', { name: /견본 신청 결과 보기|상담 신청서 제출/ }))
    await expect(await canvas.findByText(/주민등록번호 형식의/)).toBeVisible()
    await expect(canvas.getByText('개인정보 수집·이용에 동의해 주세요.')).toBeVisible()
  },
}
