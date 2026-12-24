import { existsSync, readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { sampleFiles } from "../scripts/seed/firm";
import {
  adWords, columnSchema, consultSchema, findPeople, findPractices, firmSchema, homeSituations, matches, peopleFor, personSchema, practiceSchema,
} from "@/lib/firm";
import { sampleConsult, sampleData } from "@/lib/sample-firm";
import { SETUP_PROMPT } from "@/lib/setup-prompt";

const { firm, practices, people, columns } = sampleData;
const consult = {
  practiceId: "lease", story: "계약이 끝났는데 보증금을 받지 못했어요.", name: "홍길동", method: "전화" as const,
  contact: "010-0000-0000", times: ["평일 오전" as const], privacyConsent: true as const,
};
const reason = (input: unknown) => consultSchema.safeParse(input).error?.issues[0].message;

describe("견본", () => {
  it("관리자 입력 한도 안에 있다", () => {
    expect(firmSchema.safeParse(firm).error).toBeUndefined();
    for (const [schema, items] of [[practiceSchema, practices], [personSchema, people], [columnSchema, columns]] as const)
      for (const item of items) expect(schema.safeParse(item).error, item.id).toBeUndefined();
  });
  it("쓰는 파일이 모두 있고, 쓰지 않는 파일이 없다", () => {
    const used = sampleFiles();
    expect(used.filter((file) => !existsSync(`public${file}`))).toEqual([]);
    expect(readdirSync("public/firm").filter((file) => !used.includes(`/firm/${file}`))).toEqual([]);
  });
  it("업무분야, 구성원, 칼럼이 서로 이어진다", () => {
    const ids = { practices: practices.map(({ id }) => id), people: people.map(({ id }) => id) };
    expect(new Set([...ids.practices, ...ids.people, ...columns.map(({ id }) => id)]).size).toBe(practices.length + people.length + columns.length);
    for (const person of people) expect(person.practiceIds.filter((id) => !ids.practices.includes(id)), person.name).toEqual([]);
    for (const practice of practices) {
      expect(peopleFor(people, practice.id).length, practice.title).toBeGreaterThan(0);
      expect(columns.some(({ practiceId }) => practiceId === practice.id), practice.title).toBe(true);
    }
    for (const person of people) expect(columns.some(({ authorId }) => authorId === person.id), person.name).toBe(true);
    for (const column of columns.filter(({ category }) => category === "법률 칼럼")) {
      expect(ids.practices).toContain(column.practiceId);
      expect(ids.people).toContain(column.authorId);
    }
  });
  it("첫 화면의 상황마다 다른 얼굴이 나온다", () => {
    const faces = homeSituations({ practices, people }).map(({ person }) => person.id);
    expect(faces.length).toBeGreaterThanOrEqual(7);
    expect(new Set(faces).size).toBeGreaterThanOrEqual(7);
  });
  it("광고 규정에서 문제가 되기 쉬운 말과 전문 표시가 없다", () => {
    expect(adWords(sampleData)).toEqual([]);
    expect(people.every(({ specialtyOn }) => !specialtyOn)).toBe(true);
  });
  it("법 조문과 판례 번호, 실제 연락처가 없다", () => {
    const all = JSON.stringify(sampleData);
    expect(all).not.toMatch(/제\s?\d+\s?조|\d{4}\s?(다|도|므|두|헌[가-힣])\s?\d+|대법원/);
    expect([firm.contact.phone, firm.contact.registration]).toEqual(["010-0000-0000", "000-00-00000"]);
  });
  it("브라우저 저장이 막혀도 신청이 끝난다", async () => {
    await expect(sampleConsult.create(consult)).resolves.toBeUndefined();
  });
  it("세팅 글이 README와 AGENTS에 똑같이 있다", () => {
    const flat = (file: string) => readFileSync(file, "utf8").replaceAll(/\n\s*>?\s*/g, " ");
    for (const file of ["README.md", "AGENTS.md"]) expect(flat(file), file).toContain(SETUP_PROMPT);
  });
});

describe("찾기", () => {
  it("초성과 치는 중인 글자로 찾는다", () => {
    for (const word of ["서이든", "ㅅㅇㄷ", "이ㄷ", "서이드", "서 이든", ""]) expect(matches("서이든", word), word).toBe(true);
    for (const word of ["ㅅㄷ", "서이돈", "서이든이", "드이"]) expect(matches("서이든", word), word).toBe(false);
  });
  it("이름, 분야로 사람을 찾는다", () => {
    const names = (word: string, practiceId = "") => findPeople({ practices, people }, word, practiceId).map(({ name }) => name);
    expect(names("ㅎㅇㅇ")).toEqual(["한여울"]);
    expect(names("상속")).toEqual(["한여울", "차은솔"]);
    expect(names("", "labor")).toEqual(["남기준", "오세람"]);
  });
  it("방문자의 말로 분야를 찾고, 맞은 상황을 돌려준다", () => {
    expect(findPractices({ practices, people }, "보증금")[0]).toMatchObject({ practice: { id: "lease" }, situation: "전세 보증금을 돌려받지 못했어요" });
    expect(findPractices({ practices, people }, "없는말")).toEqual([]);
  });
});

describe("상담 신청", () => {
  it("주민등록번호처럼 보이는 숫자를 받지 않는다", () => {
    for (const number of ["900101-1234567", "9001011234567", "900101 - 2234567"]) expect(reason({ ...consult, story: `제 번호는 ${number} 입니다.` })).toContain("주민등록번호");
    expect(reason({ ...consult, story: "보증금 200000000원을 못 받았어요." })).toBeUndefined();
  });
  it("고른 방법에 맞는 연락처와 동의가 있어야 한다", () => {
    expect(reason({ ...consult, method: "이메일" })).toContain("이메일");
    expect(reason({ ...consult, contact: "연락처" })).toContain("전화번호");
    expect(reason({ ...consult, method: "이메일", contact: "a@example.com" })).toBeUndefined();
    expect(reason({ ...consult, privacyConsent: false })).toContain("동의");
    expect(reason({ ...consult, times: [] })).toContain("때를");
    expect(reason({ ...consult, practiceId: "" })).toBeUndefined();
  });
});

it("광고에서 다시 볼 말을 찾고, 사진 주소와 법학전문대학원은 지나친다", () => {
  expect(adWords({ a: ["형사 전문 변호사", { b: "최고의 결과를 보장" }], url: "/최고.webp" })).toEqual(["전문", "최고", "보장"]);
  expect(adWords("○○대학교 법학전문대학원, 등록 전문분야")).toEqual([]);
});
