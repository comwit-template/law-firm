import type { Metadata } from "next"
import { Suspense } from "react"
import { buildMetadata } from "@/lib/seo"
import { PageBones } from "@/services/app/_components"
import About from "@/services/app/page/about"

export const metadata: Metadata = buildMetadata({
  title: "사무소",
  description: "일하는 방식과 사무소 모습, 등록 정보.",
  path: "/about",
})

export default function Page() {
  return (
    <Suspense fallback={<PageBones />}>
      <About />
    </Suspense>
  )
}
