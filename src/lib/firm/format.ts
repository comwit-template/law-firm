import type { Pageable } from "@/server/repository/types";
import type { Directory, Person, Practice } from "./types";

const DAYS = ["일", "월", "화", "수", "목", "금", "토"];

/** 2026-12-20 → 2026년 12월 20일 (일) */
export function dayLabel(day: string): string {
  const [year, month, date] = day.split("-").map(Number);
  return `${year}년 ${month}월 ${date}일 (${DAYS[new Date(Date.UTC(year, month - 1, date)).getUTCDay()]})`;
}

/** 글을 읽는 데 걸리는 시간(분). 빈칸까지 세어 500자에 1분으로 셈하고, 꾸밈 기호는 뺀다. */
export const readingMinutes = (body: string): number => Math.max(1, Math.ceil(body.replaceAll(/[#*>`_]|^- /gm, "").trim().length / 500));

/** 어떤 분야를 맡는 사람들. 그 분야를 첫 번째로 맡는 사람이 앞에 온다. */
export function peopleFor(people: Person[], practiceId: string): Person[] {
  const mine = people.filter((person) => person.practiceIds.includes(practiceId));
  return [
    ...mine.filter((person) => person.practiceIds[0] === practiceId),
    ...mine.filter((person) => person.practiceIds[0] !== practiceId),
  ];
}

/** 어떤 사람이 맡는 분야. 적어 둔 순서대로. 지운 분야는 빠진다. */
export const practicesOf = (practices: Practice[], person: Person): Practice[] =>
  person.practiceIds.flatMap((id) => practices.find((practice) => practice.id === id) ?? []);

/** 첫 화면에 표시할 분야와 담당자. 맡을 사람이 없는 분야는 뺀다. */
export function homeSituations({ practices, people }: Directory) {
  return practices.flatMap((practice) => {
    const [person] = peopleFor(people, practice.id);
    return practice.onHome && person ? [{ ...practice.situations[0], practice, person }] : [];
  });
}

export const emptyPage = <T>(): Pageable<T> => ({ items: [], total: 0, page: 1, limit: 0, totalPages: 0 });
