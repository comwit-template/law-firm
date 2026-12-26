import { fn } from 'storybook/test'
import { sampleData } from '../../../src/lib/sample-firm'
import type { AdminConsultAPI, ConsultView } from '../../../src/services/admin/api/consult'

/** 견본 업무분야가 바뀌어도 있는 것으로 채운다. */
const practice = (index: number) => sampleData.practices[index % sampleData.practices.length].id

const PREVIEW = 24
const fixtures: ConsultView[] = [
  { id: 'c8', lawyerName: '서이든', name: '김하늘', practiceId: practice(0), status: 'new', method: '전화', contact: '010-0000-0000', times: ['평일 오전', '평일 저녁'], createdLabel: '2026.12.24 09:12', story: '전세 계약이 11월에 끝났는데 보증금을 아직 받지 못했어요.\n1월 중순에 새집으로 이사해야 해서 그 전에 무엇을 해 두어야 하는지 알고 싶어요.' },
  { id: 'c7', lawyerName: '', name: '박도윤', practiceId: practice(1), status: 'new', method: '문자', contact: '010-0000-0000', times: ['평일 저녁'], createdLabel: '2026.12.23 21:40', story: '10월과 11월 월급이 들어오지 않았어요. 근무표를 찍어 둔 사진과 입금 내역은 가지고 있어요.' },
  { id: 'c6', lawyerName: '', name: '이서윤', practiceId: '', status: 'new', method: '이메일', contact: 'name@example.com', times: ['평일 오후'], createdLabel: '2026.12.23 15:05', story: '함께 가게를 하던 분과 헤어지게 됐어요. 어느 분야인지 잘 모르겠어요.' },
  { id: 'c5', lawyerName: '', name: '정민재', practiceId: practice(2), status: 'contacted', method: '전화', contact: '010-0000-0000', times: ['평일 오후'], createdLabel: '2026.12.22 11:28', story: '횡단보도에서 다쳐 치료를 받고 있어요. 보험사에서 합의서를 보내왔는데 서명해도 되는지 여쭤보고 싶어요.' },
  { id: 'c4', lawyerName: '', name: '최유진', practiceId: practice(3), status: 'contacted', method: '문자', contact: '010-0000-0000', times: ['평일 오전'], createdLabel: '2026.12.21 10:02', story: '협의이혼을 준비하고 있어요. 아이 양육비를 어떻게 적어야 하는지 궁금해요.' },
  { id: 'c3', lawyerName: '', name: '한지우', practiceId: practice(4), status: 'done', method: '이메일', contact: 'name@example.com', times: ['평일 오후'], createdLabel: '2026.12.18 16:47', story: '제가 찍은 사진이 다른 판매 화면에 쓰였어요. 화면은 저장해 두었습니다.' },
  { id: 'c2', lawyerName: '', name: '오지훈', practiceId: practice(5), status: 'done', method: '전화', contact: '010-0000-0000', times: ['평일 오전', '평일 오후'], createdLabel: '2026.12.16 13:20', story: '용역 계약서 초안을 받았어요. 다음 주에 서명하기 전에 함께 읽어 주셨으면 해요.' },
]
let kept = structuredClone(fixtures)
export const resetConsults = () => {
  kept = structuredClone(fixtures)
}
const count = (status: ConsultView['status']) => kept.filter((item) => item.status === status).length

export const adminConsult = {
  findAll: fn<AdminConsultAPI['findAll']>(async (status, { page, limit }) => {
    const found = kept.filter((item) => !status || item.status === status)
    return {
      items: found.map(({ id, name, practiceId, lawyerName, status: state, createdLabel, story }) => ({ id, name, practiceId, lawyerName, status: state, createdLabel, preview: story.length > PREVIEW ? `${story.slice(0, PREVIEW)}…` : story })),
      total: found.length, page, limit, totalPages: 1,
      counts: { new: count('new'), contacted: count('contacted'), done: count('done') },
    }
  }),
  find: fn<AdminConsultAPI['find']>(async (id) => structuredClone(kept.find((item) => item.id === id) ?? null)),
  setStatus: fn<AdminConsultAPI['setStatus']>(async (id, status) => {
    for (const item of kept) if (item.id === id) item.status = status
  }),
  remove: fn<AdminConsultAPI['remove']>(async (id) => {
    kept = kept.filter((item) => item.id !== id)
  }),
} satisfies AdminConsultAPI
