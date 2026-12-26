import { practicesOf } from './format'
import type { Column, Directory } from './types'

export function inquiryPath(path: string, practiceId?: string, lawyerId?: string) {
  const params = new URLSearchParams()
  if (practiceId) params.set('practice', practiceId)
  if (lawyerId) params.set('lawyer', lawyerId)
  return params.size ? path + '?' + params.toString() : path
}

/** 주소에 남은 선택은 현재도 유효한 경우에만 쓴다. 변호사를 직접 열었을 때만 첫 담당 분야를 기본으로 한다. */
export function inquiryContext(
  directory: Directory,
  pathname: string,
  params: Pick<URLSearchParams, 'get'>,
  column?: Column | null,
) {
  const [, page, id] = pathname.split('/')
  const article = page === 'columns' && column?.id === id ? column : undefined
  const requested = page === 'practice' && id ? id : article?.practiceId ?? params.get('practice')
  const selected = page === 'people' && id ? id : params.get('lawyer') ?? article?.authorId
  const person = directory.people.find((item) => item.id === selected)
  const practice = directory.practices.find((item) => item.id === requested)
    ?? (page === 'people' && person ? practicesOf(directory.practices, person)[0] : undefined)
  const lawyer = practice && person?.practiceIds.includes(practice.id) ? person : undefined
  return { practice, lawyer, consultUrl: inquiryPath('/consult', practice?.id, lawyer?.id), feesUrl: inquiryPath('/fees', practice?.id, lawyer?.id) }
}
