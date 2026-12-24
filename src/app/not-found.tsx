import Link from "next/link";

import { BrandMark } from "@/lib/components/brand-mark";
import { Button } from "@/lib/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      <BrandMark size={72} className="text-primary" />
      <h1 className="mt-6 font-serif text-display-lg font-medium text-balance">찾는 화면이 없어요</h1>
      <p className="mt-3 text-title-lg font-normal text-pretty text-soft-foreground">
        주소가 바뀌었거나 지워진 화면이에요.
      </p>
      <Button asChild className="mt-8 h-14 px-7 text-body">
        <Link href="/">홈으로 가기</Link>
      </Button>
    </main>
  );
}
