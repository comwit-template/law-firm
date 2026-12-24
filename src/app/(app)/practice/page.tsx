import type { Metadata } from "next"
import { Suspense } from "react"
import { buildMetadata } from "@/lib/seo"
import { PageBones } from "@/services/app/_components"
import Practices from "@/services/app/page/practices"

export const metadata: Metadata = buildMetadata({
  title: "업무분야",
  description: "겪고 있는 일이나 분야 이름으로 찾아보세요. 진행 순서와 준비할 자료를 알려 드려요.",
  path: "/practice",
})

export default function Page() {
  return (
    <Suspense fallback={<PageBones />}>
      <Practices />
    </Suspense>
  )
}
