import type { Metadata } from "next"
import { Suspense } from "react"
import { buildMetadata } from "@/lib/seo"
import { PageBones } from "@/services/app/_components"
import Practices from "@/services/app/page/practices"

export const metadata: Metadata = buildMetadata({
  title: "업무분야",
  description: "상황이나 업무분야별로 진행 절차와 상담에 필요한 자료를 안내합니다.",
  path: "/practice",
})

export default function Page() {
  return (
    <Suspense fallback={<PageBones />}>
      <Practices />
    </Suspense>
  )
}
