import type { Metadata } from "next"
import { connection } from "next/server"
import { Suspense } from "react"
import { firmForMetadata } from "@/lib/firm-metadata"
import { buildMetadata } from "@/lib/seo"
import { PageBones } from "@/services/app/_components"
import PracticeDetail from "@/services/app/page/practice-detail"

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const { practices } = await firmForMetadata().findDirectory()
  const item = practices.find((practice) => practice.id === id)
  if (!item) return { title: "업무분야", robots: { index: false, follow: false } }
  return buildMetadata({
    title: item.title,
    description: item.summary,
    ogImage: item.image.url,
    path: `/practice/${id}`,
  })
}

// 본문은 정적이다. 화면 데이터는 상세 컴포넌트가 주소의 id 로 읽는다(src/app/.ai.md → Data routes).
export default function Page() {
  return (
    <>
      <Suspense fallback={<PageBones />}>
        <PracticeDetail />
      </Suspense>
      <Suspense>
        <Connection />
      </Suspense>
    </>
  )
}

async function Connection() {
  await connection()
  return null
}
