import type { Metadata } from "next"
import { Suspense } from "react"
import { buildMetadata } from "@/lib/seo"
import { PageBones } from "@/services/app/_components"
import Fees from "@/services/app/page/fees"

export const metadata: Metadata = buildMetadata({
  title: "수임 안내",
  description: "상담료, 착수금, 성과보수, 실비가 무엇이고 어떻게 정하는지 알려 드려요.",
  path: "/fees",
})

export default function Page() {
  return (
    <Suspense fallback={<PageBones />}>
      <Fees />
    </Suspense>
  )
}
