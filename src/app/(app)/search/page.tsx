import type { Metadata } from "next"
import { Suspense } from "react"
import { buildMetadata } from "@/lib/seo"
import { PageBones } from "@/services/app/_components"
import Search from "@/services/app/page/search"

export const metadata: Metadata = buildMetadata({
  title: "전체 검색",
  description: "업무분야, 구성원, 칼럼을 한 번에 찾아보세요.",
  path: "/search",
})

export default function Page() {
  return (
    <Suspense fallback={<PageBones />}>
      <Search />
    </Suspense>
  )
}
