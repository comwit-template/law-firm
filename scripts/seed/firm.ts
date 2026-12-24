import "server-only";
import { sampleData } from "../../src/lib/sample-firm";
import { columnRepository, entryRepository, firmRepository } from "../../src/server/repository";

const LOCAL = "/firm/";

/** 견본이 쓰는 파일 주소(`/firm/...`)를 모두 찾는다. 사진과 작은 사진을 포함한다. */
export function sampleFiles(value: unknown = sampleData): string[] {
  const found = new Set<string>();
  const walk = (child: unknown) => {
    if (typeof child === "string" && child.startsWith(LOCAL)) found.add(child);
    else if (child && typeof child === "object") Object.values(child).forEach(walk);
  };
  walk(value);
  return [...found];
}

/** 견본 주소를 저장소 주소로 바꾼 사본을 만든다. */
function withUploads<T>(value: T, uploads: Record<string, string>): T {
  return JSON.parse(JSON.stringify(value), (_key, child: unknown) => {
    if (typeof child !== "string" || !child.startsWith(LOCAL)) return child;
    const url = uploads[child];
    if (!url) throw new Error(`아직 올리지 않은 견본 파일이 있습니다: ${child}`);
    return url;
  }) as T;
}

/**
 * 견본 내용을 DB 로 옮긴다. id 를 그대로 쓰므로 서로 이은 주소도 그대로다.
 * 다시 실행하면 없는 것만 채우고, 관리자가 고치거나 지운 것은 건드리지 않는다. 상담 신청은 옮기지 않는다.
 */
export async function seedFirm(uploads: Record<string, string>) {
  const { firm, practices, people, columns } = withUploads(sampleData, uploads);
  let added = 0;
  // 업무분야와 구성원은 넣은 순서가 화면 순서라 하나씩 넣는다.
  for (const { id, ...input } of practices)
    if (await entryRepository.create("practice", input.title, JSON.stringify(input), id)) added += 1;
  for (const { id, ...input } of people)
    if (await entryRepository.create("person", input.name, JSON.stringify(input), id)) added += 1;
  for (const { id, dateLabel: _dateLabel, ...input } of columns)
    if (await columnRepository.create(input, id)) added += 1;

  const firmKept = (await firmRepository.find()) !== null;
  if (!firmKept) await firmRepository.save(firm);
  return { added, firmKept };
}
