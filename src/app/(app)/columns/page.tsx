import type { Metadata } from "next"
import { Suspense } from "react"
import { buildMetadata } from "@/lib/seo"
import { PageBones } from "@/services/app/_components"
import Columns from "@/services/app/page/columns"

export const metadata: Metadata = buildMetadata({
  title: "칼럼·소식",
  description: "생활 속 법률 절차를 쉬운 말로 풀어 쓴 글과 사무소 소식.",
  path: "/columns",
})

export default function Page() {
  return (
    <Suspense fallback={<PageBones />}>
      <Columns />
    </Suspense>
  )
}
