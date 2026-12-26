import { existsSync, readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { sampleFiles } from "../scripts/seed/firm";
import {
  adWords, columnSchema, consultSchema, findPeople, findPractices, firmSchema, homeSituations, matches, peopleFor, personSchema, practiceSchema, readingMinutes,
} from "@/lib/firm";
import { sampleConsult, sampleData } from "@/lib/sample-firm";
import { siteConfig } from "@/lib/seo";
import { SETUP_PROMPT } from "@/lib/setup-prompt";
import brand from "@/lib/brand.json";

const { firm, practices, people, columns } = sampleData;
const consult = {
  practiceId: "lease", story: "계약이 끝났는데 보증금을 받지 못했어요.", name: "홍길동", method: "전화" as const,
  contact: "010-0000-0000", times: ["평일 오전" as const], privacyConsent: true as const,
};
const sources = (folder: string) =>
  readdirSync(folder, { recursive: true, encoding: "utf8" })
    .filter((file) => /\.(tsx?|css|json|mdx)$/.test(file))
    .map((file) => ({ file, text: readFileSync(`${folder}/${file}`, "utf8") }));
const reason = (input: unknown) => consultSchema.safeParse(input).error?.issues[0].message;

describe("견본", () => {
  it("관리자 입력 한도 안에 있다", () => {
    expect(firmSchema.safeParse(firm).error).toBeUndefined();
    for (const [schema, items] of [[practiceSchema, practices], [personSchema, people], [columnSchema, columns]] as const)
      for (const item of items) expect(schema.safeParse(item).error, item.id).toBeUndefined();
  });
  it("쓰는 파일이 모두 있다", () => {
    expect(sampleFiles().filter((file) => !existsSync(`public${file}`))).toEqual([]);
  });
  it("업무분야, 구성원, 칼럼이 서로 이어진다", () => {
    const ids = { practices: practices.map(({ id }) => id), people: people.map(({ id }) => id) };
    expect(new Set([...ids.practices, ...ids.people, ...columns.map(({ id }) => id)]).size).toBe(practices.length + people.length + columns.length);
    for (const person of people) expect(person.practiceIds.filter((id) => !ids.practices.includes(id)), person.name).toEqual([]);
    for (const practice of practices) expect(peopleFor(people, practice.id).length, practice.title).toBeGreaterThan(0);
    for (const column of columns.filter(({ category }) => category === "법률 칼럼")) {
      expect(ids.practices).toContain(column.practiceId);
      expect(ids.people).toContain(column.authorId);
    }
  });
  it("첫 화면에 상황이 하나는 나온다", () => {
    expect(homeSituations({ practices, people }).length).toBeGreaterThan(0);
  });
  it("광고 규정에서 문제가 되기 쉬운 말이 없고, 전문은 등록한 분야를 적은 사람만 켠다", () => {
    expect(adWords(sampleData)).toEqual([]);
    for (const person of people) if (person.specialtyOn) expect(person.specialty, person.name).not.toBe("");
  });
  it("손님 화면의 글에도 그런 말이 없다", () => {
    expect(adWords(siteConfig)).toEqual([]);
    for (const { file, text } of [...sources("src/services/app"), ...sources("src/app/(app)")])
      // 협회에 등록한 전문분야를 알리는 줄은 규정이 허용한다.
      expect(adWords(text), file).toEqual([]);
  });
  it("사무소 이름은 brand.json 한 곳에만 적는다", () => {
    expect(firm.name).toBe(brand.name);
    expect(siteConfig.name).toBe(brand.name);
    for (const { file, text } of [...sources("src"), ...sources(".storybook")])
      if (file !== "lib/brand.json") expect(text.includes(brand.name), file).toBe(false);
  });
  it("비용에 금액을 지어내지 않고, 광고책임변호사를 적어 둔다", () => {
    expect(JSON.stringify(firm.fees)).not.toMatch(/\d+\s?(만\s?)?원/);
    expect(firm.contact.adLawyer).not.toBe("");
  });
  it("법 조문과 판례 번호가 없다", () => {
    expect(JSON.stringify(sampleData)).not.toMatch(/제\s?\d+\s?조|\d{4}\s?(다|도|므|두|헌[가-힣])\s?\d+|대법원/);
  });
  it("브라우저 저장이 막혀도 신청이 끝난다", async () => {
    await expect(sampleConsult.create(consult)).resolves.toBeUndefined();
  });
  it("세팅 글이 README와 AGENTS에 똑같이 있고, 채울 빈칸이 줄마다 하나씩 있다", () => {
    // 인용 표시와 들여쓰기만 떼고 줄까지 비교한다.
    for (const file of ["README.md", "AGENTS.md"])
      expect(readFileSync(file, "utf8").replaceAll(/^ *> ?/gm, ""), file).toContain(SETUP_PROMPT);
    // 작업 화면의 입력칸에 그대로 들어간다.
    expect(SETUP_PROMPT.length).toBeLessThanOrEqual(1000);
    const blanks = SETUP_PROMPT.split("\n").filter((line) => line.endsWith(":")).length;
    expect(blanks).toBeGreaterThanOrEqual(5);
    expect(blanks).toBeLessThanOrEqual(8);
  });
});

describe("찾기", () => {
  // 견본 구성원과 업무분야를 바꿔도 찾기 규칙은 이 짧은 명단으로 본다.
  const area = (id: string, title: string, text: string) => ({ ...practices[0], id, title, summary: title, works: [title], situations: [{ text, answer: "같이 볼게요." }] });
  const member = (name: string, ...practiceIds: string[]) => ({ ...people[0], id: name, name, practiceIds });
  const directory = {
    practices: [area("lease", "임대차·부동산", "전세 보증금을 돌려받지 못했어요"), area("inheritance", "상속·유언", "재산을 나누다 다투게 됐어요"), area("labor", "노동·직장", "일한 돈을 받지 못했어요")],
    people: [member("한여울", "inheritance"), member("차은솔", "lease", "inheritance"), member("남기준", "labor"), member("오세람", "lease", "labor")],
  };
  it("초성과 치는 중인 글자로 찾는다", () => {
    for (const word of ["서이든", "ㅅㅇㄷ", "이ㄷ", "서이드", "서 이든", ""]) expect(matches("서이든", word), word).toBe(true);
    for (const word of ["ㅅㄷ", "서이돈", "서이든이", "드이"]) expect(matches("서이든", word), word).toBe(false);
  });
  it("이름, 분야로 사람을 찾는다", () => {
    const names = (word: string, practiceId = "") => findPeople(directory, word, practiceId).map(({ name }) => name);
    expect(names("ㅎㅇㅇ")).toEqual(["한여울"]);
    expect(names("상속")).toEqual(["한여울", "차은솔"]);
    expect(names("", "labor")).toEqual(["남기준", "오세람"]);
  });
  it("방문자의 말로 분야를 찾고, 맞은 상황을 돌려준다", () => {
    expect(findPractices(directory, "보증금")[0]).toMatchObject({ practice: { id: "lease" }, situation: "전세 보증금을 돌려받지 못했어요" });
    expect(findPractices(directory, "없는말")).toEqual([]);
  });
});

describe("상담 신청", () => {
  it("상담 내용은 앞뒤 공백을 뺀 10~500자만 받는다", () => {
    for (const n of [9, 10, 500, 501]) {
      const input = { ...consult, story: `  ${"가".repeat(n)}  ` };
      expect(consultSchema.safeParse(input).success).toBe(n >= 10 && n <= 500);
    }
  });
  it("주민등록번호처럼 보이는 숫자를 받지 않는다", () => {
    for (const number of ["900101-1234567", "9001011234567", "900101 - 2234567"]) expect(reason({ ...consult, story: `제 번호는 ${number} 입니다.` })).toContain("주민등록번호");
    expect(reason({ ...consult, story: "보증금 200000000원을 못 받았어요." })).toBeUndefined();
  });
  it("고른 방법에 맞는 연락처와 동의가 있어야 한다", () => {
    expect(reason({ ...consult, method: "이메일" })).toContain("이메일");
    expect(reason({ ...consult, contact: "연락처" })).toContain("전화번호");
    expect(reason({ ...consult, method: "이메일", contact: "a@example.com" })).toBeUndefined();
    expect(reason({ ...consult, privacyConsent: false })).toContain("동의");
    expect(reason({ ...consult, times: [] })).toContain("시간대");
    expect(reason({ ...consult, practiceId: "" })).toBeUndefined();
  });
});

it("예전에 저장한 내용에 새 칸이 없어도 읽는다", () => {
  const { fees: _fees, about: _about, ...oldFirm } = firm;
  expect(firmSchema.parse(oldFirm)).toMatchObject({ fees: { items: [] }, about: { photos: [] } });
  const { email: _email, days: _days, sceneY: _sceneY, ...oldPerson } = people[0];
  expect(personSchema.parse(oldPerson)).toMatchObject({ email: "", days: [], sceneY: 20 });
});

it("읽는 시간은 500자에 1분이고 1분보다 짧지 않다", () => {
  expect(readingMinutes("짧은 글")).toBe(1);
  expect(readingMinutes("가".repeat(500))).toBe(1);
  expect(readingMinutes("가".repeat(501))).toBe(2);
  expect(readingMinutes(`## ${"가".repeat(500)}`)).toBe(1);
});

it("광고에서 다시 볼 말을 찾는다", () => {
  for (const [text, word] of [
    ["지역 1등 사무소", "1등"], ["이혼 특화 로펌", "특화"], ["전관 변호사", "전관"], ["검사 출신", "출신"], ["높은 석방률", "석방률"], ["승소 사례 모음", "승소 사례"],
    ["성공사례", "성공사례"], ["압도적인 결과", "압도적"], ["이혼 전담팀", "전담"], ["상속 전문가", "전문"], ["전문 변호사", "전문"], ["착수금 환불", "환불"], ["수임료 할인", "할인"],
    ["첫 상담 무료", "무료"], ["최저 비용", "최저"], ["결과를 보장합니다", "보장"],
  ])
    expect(adWords(text), text).toContain(word);
});
it("뜻이 다른 말에는 뜨지 않는다", () => {
  for (const text of ["정형외과 전문의 소견서", "전문가 의견을 받아", "전문가 감정", "전문 용어를 풀어", "판결 전문을 읽고", "전문심리위원", "최고장을 받았다면", "근저당의 채권최고액", "최저임금보다 적게", "공사 견적서", "사회보장 급여"])
    expect(adWords(text), text).toEqual([]);
});

it("사진 주소와 법학전문대학원은 지나친다", () => {
  expect(adWords({ a: ["형사 전문 변호사", { b: "최고의 결과를 보장" }], url: "/최고.webp" })).toEqual(["전문", "최고", "보장"]);
  expect(adWords("법학전문대학원 졸업, 등록 전문분야")).toEqual([]);
});

it("변호사의 두 번째 분야도 신청에 유지하고 담당하지 않는 분야에서는 지정을 해제한다", async () => {
  const { inquiryContext } = await import("@/lib/firm");
  const lawyer = people.find((item) => item.practiceIds.length > 1);
  if (!lawyer) return;
  const practice = lawyer.practiceIds[1];
  const person = inquiryContext(sampleData, "/people/" + lawyer.id, new URLSearchParams({ practice }));
  expect(person.consultUrl).toBe("/consult?practice=" + practice + "&lawyer=" + lawyer.id);
  expect(person.feesUrl).toBe("/fees?practice=" + practice + "&lawyer=" + lawyer.id);
  const changed = inquiryContext(sampleData, "/consult", new URLSearchParams({ practice: "missing", lawyer: lawyer.id }));
  expect(changed.consultUrl).toBe("/consult");
});
