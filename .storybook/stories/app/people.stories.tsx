import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import People from '../../../src/services/app/page/people'

const meta = {
  id: 'app-people',
  title: '사용자/구성원',
  component: People,
  parameters: { nextjs: { navigation: { pathname: '/people' } } },
} satisfies Meta<typeof People>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
export const Initials: Story = {
  name: '초성으로 찾기',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.type(await canvas.findByRole('searchbox'), 'ㅅㅇㄷ')
    await expect(await canvas.findByText('서이든')).toBeVisible()
    await expect(canvas.queryByText('한여울')).toBeNull()
  },
}
