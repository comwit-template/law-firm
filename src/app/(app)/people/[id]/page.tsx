import type { Metadata } from "next"
import { connection } from "next/server"
import { Suspense } from "react"
import { firmForMetadata } from "@/lib/firm-metadata"
import { buildMetadata } from "@/lib/seo"
import { PageBones } from "@/services/app/_components"
import PersonDetail from "@/services/app/page/person-detail"

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const { people } = await firmForMetadata().findDirectory()
  const item = people.find((person) => person.id === id)
  if (!item) return { title: "구성원", robots: { index: false, follow: false } }
  return buildMetadata({
    title: `${item.name} ${item.role}`,
    description: item.line,
    path: `/people/${id}`,
  })
}

// 본문은 정적이다. 화면 데이터는 상세 컴포넌트가 주소의 id 로 읽는다(src/app/.ai.md → Data routes).
export default function Page() {
  return (
    <>
      <Suspense fallback={<PageBones />}>
        <PersonDetail />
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
