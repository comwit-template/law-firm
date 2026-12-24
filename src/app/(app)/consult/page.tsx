import type { Metadata } from "next"
import { Suspense } from "react"
import { buildMetadata } from "@/lib/seo"
import { PageBones } from "@/services/app/_components"
import Consult from "@/services/app/page/consult"

export const metadata: Metadata = buildMetadata({
  title: "상담 신청",
  description: "어떤 일인지 두세 문장만 남겨 주시면 맡을 변호사가 연락드려요.",
  path: "/consult",
})

export default function Page() {
  return (
    <Suspense fallback={<PageBones />}>
      <Consult />
    </Suspense>
  )
}
