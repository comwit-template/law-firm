import { consultSchema } from "@/lib/firm";

const KEY = "firm-sample-consults";

/** 견본 상담 신청을 이 브라우저에만 남긴다. 저장이 막힌 미리보기 창에서도 화면은 그대로 이어진다. */
export function keepConsult(input: unknown) {
  const parsed = consultSchema.safeParse(input);
  if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? "입력한 내용을 확인해 주세요.");
  try {
    const kept = JSON.parse(localStorage.getItem(KEY) ?? "[]") as unknown[];
    localStorage.setItem(KEY, JSON.stringify([...kept, parsed.data].slice(-20)));
  } catch {
    // 저장이 막혀 있으면 남기지 않는다.
  }
}

export function clearConsults() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // 저장이 막혀 있으면 지울 것도 없다.
  }
}
