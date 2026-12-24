import type { Metadata } from "next"
import { Suspense } from "react"
import { buildMetadata } from "@/lib/seo"
import { PageBones } from "@/services/app/_components"
import Location from "@/services/app/page/location"

export const metadata: Metadata = buildMetadata({
  title: "오시는 길",
  description: "약도와 지하철, 버스, 주차 안내.",
  path: "/location",
})

export default function Page() {
  return (
    <Suspense fallback={<PageBones />}>
      <Location />
    </Suspense>
  )
}
