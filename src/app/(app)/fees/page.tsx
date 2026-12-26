import type { Metadata } from "next"
import { Suspense } from "react"
import { buildMetadata } from "@/lib/seo"
import { PageBones } from "@/services/app/_components"
import Fees from "@/services/app/page/fees"

export const metadata: Metadata = buildMetadata({
  title: "수임 안내",
  description: "상담료, 착수금, 성과보수, 실비와 수임료 산정 절차를 안내합니다.",
  path: "/fees",
})

export default function Page() {
  return (
    <Suspense fallback={<PageBones />}>
      <Fees />
    </Suspense>
  )
}
