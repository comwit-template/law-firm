import type { Metadata } from "next"
import { connection } from "next/server"
import { Suspense } from "react"
import { firmForMetadata } from "@/lib/firm-metadata"
import { buildMetadata } from "@/lib/seo"
import { PageBones } from "@/services/app/_components"
import ColumnDetail from "@/services/app/page/column-detail"

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const item = await firmForMetadata().findColumn(id)
  if (!item) return { title: "칼럼", robots: { index: false, follow: false } }
  return buildMetadata({
    title: item.title,
    description: item.summary,
    ogImage: item.image?.url,
    type: "article",
    path: `/columns/${id}`,
  })
}

// 본문은 정적이다. 화면 데이터는 상세 컴포넌트가 주소의 id 로 읽는다(src/app/.ai.md → Data routes).
export default function Page() {
  return (
    <>
      <Suspense fallback={<PageBones />}>
        <ColumnDetail />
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
