import type { Metadata } from "next"
import { Suspense } from "react"
import { buildMetadata } from "@/lib/seo"
import { PageBones } from "@/services/app/_components"
import Consult from "@/services/app/page/consult"

export const metadata: Metadata = buildMetadata({
  title: "상담 신청",
  description: "상담 분야와 문의 내용, 연락 방법과 희망 시간대를 작성하는 상담 신청서입니다.",
  path: "/consult",
})

export default function Page() {
  return (
    <Suspense fallback={<PageBones />}>
      <Consult />
    </Suspense>
  )
}
