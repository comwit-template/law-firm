import type { Metadata } from "next"
import { Suspense } from "react"
import { buildMetadata } from "@/lib/seo"
import { PageBones } from "@/services/app/_components"
import People from "@/services/app/page/people"

export const metadata: Metadata = buildMetadata({
  title: "구성원",
  description: "이름, 초성, 맡는 분야로 변호사를 찾아보세요.",
  path: "/people",
})

export default function Page() {
  return (
    <Suspense fallback={<PageBones />}>
      <People />
    </Suspense>
  )
}
