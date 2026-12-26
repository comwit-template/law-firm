import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { Database } from "@/server/db";
import { temporaryDb } from "./helpers";

const context = vi.hoisted(() => ({
  db: null as Database | null,
  session: null as { user: { id: string; role: string; banned: boolean } } | null,
}));
vi.mock("@/server/db", () => ({ getDb: async () => context.db! }));
vi.mock("@/server/auth/admin", () => ({ getAdminServerSession: async () => context.session }));

import { homeSituations } from "@/lib/firm";
import { sampleData } from "@/lib/sample-firm";
import { adminConsult } from "@/services/admin/api/consult";
import { adminContent } from "@/services/admin/api/content";
import { adminFirm } from "@/services/admin/api/firm";
import { adminMedia } from "@/services/admin/api/media";
import { consult } from "@/services/app/api/consult";
import { firm } from "@/services/app/api/firm";
import { consults } from "@/server/db/schema";

const BASE = "https://assets.invalid";
const all = { page: 1, limit: 20 };
const ID = "0190d0f0-0000-7000-8000-000000000000";
const image = { url: `${BASE}/firm/a.webp`, width: 1024, height: 1536, thumb: `${BASE}/firm/a-s.webp` };
const { id: _practice, ...samplePractice } = sampleData.practices[0];
const { id: _person, ...samplePerson } = sampleData.people[0];
const practice = { ...samplePractice, image };
const person = { ...samplePerson, portrait: image, scene: image };
const asked = {
  practiceId: "lease", story: "계약이 두 달 전에 끝났는데 보증금을 아직 받지 못했어요. 어떻게 해야 하나요?", name: "홍길동",
  method: "전화" as const, contact: "010-0000-0000", times: ["평일 오전" as const, "평일 저녁" as const], privacyConsent: true as const,
};

let close: () => void;
beforeEach(async () => {
  const temporary = await temporaryDb();
  context.db = temporary.db;
  context.session = { user: { id: "admin", role: "admin", banned: false } };
  close = temporary.close;
  vi.stubEnv("COMWIT_STORAGE_PUBLIC_BASE_URL", BASE);
});
afterEach(() => {
  close();
  vi.unstubAllEnvs();
});

it("관리자가 아니면 읽지도 쓰지도 못한다", async () => {
  await consult.create(asked);
  for (const session of [null, { user: { id: "x", role: "user", banned: false } }, { user: { id: "x", role: "admin", banned: true } }]) {
    context.session = session;
    for (const work of [
      () => adminConsult.findAll(null, all),
      () => adminConsult.find(ID),
      () => adminConsult.setStatus(ID, "done"),
      () => adminConsult.remove(ID),
      () => adminContent.findAll("person", { search: "" }, all),
      () => adminContent.save("practice", null, practice),
      () => adminContent.move("practice", ID, 1),
      () => adminContent.remove("column", ID),
      () => adminFirm.find(),
      () => adminFirm.save(sampleData.firm),
      () => adminMedia.prepare("image/webp"),
    ])
      await expect(work()).rejects.toThrow("관리자 로그인이 필요해요.");
  }
});

it("업무분야와 구성원을 더하고, 고치고, 순서를 바꾸고, 지운다", async () => {
  await adminContent.save("practice", null, practice);
  await adminContent.save("practice", null, { ...practice, title: "세금" });
  const [first, second] = (await adminContent.findAll("practice", { search: "" }, all)).items;
  expect([first.title, second.title]).toEqual([practice.title, "세금"]);
  await adminContent.save("person", null, { ...person, practiceIds: [second.id, first.id] });
  await adminContent.move("practice", second.id, -1);
  await adminContent.save("practice", first.id, { ...practice, title: "부동산" });
  const directory = await firm.findDirectory();
  expect(directory.practices.map(({ title }) => title)).toEqual(["세금", "부동산"]);
  expect(directory.people[0].practiceIds).toEqual([second.id, first.id]);
  await adminContent.remove("practice", first.id);
  expect((await adminContent.findAll("practice", { search: "" }, all)).total).toBe(1);
  await expect(adminContent.save("practice", first.id, practice)).rejects.toThrow("이미 지워진");
});

it("맡는 변호사를 바꾸면 첫 화면의 사람도 바뀐다", async () => {
  await adminContent.save("practice", null, practice);
  const [area] = (await adminContent.findAll("practice", { search: "" }, all)).items;
  await adminContent.save("person", null, { ...person, name: "가나다", practiceIds: [area.id] });
  await adminContent.save("person", null, { ...person, name: "라마바", practiceIds: [ID, area.id] });
  expect(homeSituations(await firm.findDirectory())[0]).toMatchObject({ text: practice.situations[0].text, person: { name: "가나다" } });
  const [first, second] = (await adminContent.findAll("person", { search: "" }, all)).items;
  await adminContent.save("person", first.id, { ...person, name: "가나다", practiceIds: [ID, area.id] });
  await adminContent.save("person", second.id, { ...person, name: "라마바", practiceIds: [area.id] });
  expect(homeSituations(await firm.findDirectory())[0].person.name).toBe("라마바");
});

it("수임 안내와 사무소 화면의 내용을 고친다", async () => {
  const about = { ...sampleData.firm.about, photos: [{ image, alt: "회의실" }] };
  const mine = { ...sampleData.firm, welcome: { ...sampleData.firm.welcome, image }, visit: { ...sampleData.firm.visit, image }, location: { ...sampleData.firm.location, map: image, image }, about };
  const [fee, ...fees] = mine.fees.items;
  await adminFirm.save({ ...mine, fees: { ...mine.fees, items: [{ ...fee, amount: "한 시간에 얼마" }, ...fees] } });
  const saved = await firm.find();
  expect(saved.fees.items[0].amount).toBe("한 시간에 얼마");
  expect(saved.about.photos).toEqual([{ image, alt: "회의실" }]);
  await expect(adminFirm.save({ ...mine, about: { ...about, photos: Array(4).fill(about.photos[0]) } })).rejects.toThrow("3장까지");
  await expect(adminFirm.save({ ...mine, about: { ...about, photos: [{ image: { ...image, url: "https://other.invalid/a.webp" }, alt: "" }] } })).rejects.toThrow("올린 파일만");
});

it("올리지 않은 사진과 등록 분야가 빈 전문 표시는 받지 않는다", async () => {
  await expect(adminContent.save("practice", null, { ...practice, image: { ...image, url: "https://other.invalid/a.webp" } })).rejects.toThrow("올린 파일만");
  await expect(adminContent.save("person", null, { ...person, specialtyOn: true })).rejects.toThrow("등록한 분야");
});

it("목록에는 상황의 앞부분만 싣고, 하나씩 열 때 전체를 읽는다", async () => {
  await consult.create(asked);
  const { items, counts } = await adminConsult.findAll(null, all);
  expect(counts).toEqual({ new: 1, contacted: 0, done: 0 });
  expect(items[0].preview.length).toBeLessThan(asked.story.length);
  expect(JSON.stringify(items)).not.toContain(asked.contact);
  expect(await adminConsult.find(items[0].id)).toMatchObject({ story: asked.story, contact: asked.contact, times: asked.times, status: "new" });

  await adminConsult.setStatus(items[0].id, "contacted");
  expect((await adminConsult.findAll("new", all)).total).toBe(0);
  expect((await adminConsult.findAll("contacted", all)).items[0].status).toBe("contacted");
  await adminConsult.remove(items[0].id);
  expect(await context.db!.select().from(consults)).toHaveLength(0);
});

it("동의가 없거나 주민등록번호가 있으면 저장하지 않고, 한 연락처의 신청은 한 시간에 다섯 번까지다", async () => {
  await expect(consult.create({ ...asked, privacyConsent: false as unknown as true })).rejects.toThrow("동의");
  await expect(consult.create({ ...asked, story: "제 번호는 900101-1234567 입니다." })).rejects.toThrow("주민등록번호");
  for (let turn = 0; turn < 5; turn += 1) await consult.create(asked);
  await expect(consult.create(asked)).rejects.toThrow("전화로");
  await consult.create({ ...asked, contact: "010-0000-0001" });
  expect(await context.db!.select().from(consults)).toHaveLength(6);
});

it("신청 시점의 희망 변호사를 관리자 목록과 상세에 표시하고, 분야 불일치와 삭제된 구성원은 거절한다", async () => {
  await adminContent.save("practice", null, practice);
  const [area] = (await adminContent.findAll("practice", { search: "" }, all)).items;
  await adminContent.save("person", null, { ...person, practiceIds: [area.id] });
  const [member] = (await adminContent.findAll("person", { search: "" }, all)).items;
  const request = { ...asked, practiceId: area.id, lawyerId: member.id };
  await expect(consult.create({ ...request, practiceId: ID })).rejects.toThrow("희망 변호사");
  await consult.create(request);
  await adminContent.remove("person", member.id);
  await expect(consult.create(request)).rejects.toThrow("희망 변호사");
  const list = await adminConsult.findAll(null, all);
  expect(list.total).toBe(1);
  expect(list.items[0].lawyerName).toBe(member.name);
  expect(await adminConsult.find(list.items[0].id)).toMatchObject({ practiceId: area.id, lawyerName: member.name });
  expect(await context.db!.select().from(consults)).toMatchObject([{ lawyerId: member.id, lawyerName: member.name }]);
});

it("관리자가 등록한 프로필과 상담 자리 사진만 공개하고 삭제 시 사진 자리를 남기지 않는다", async () => {
  const { createElement } = await import("react");
  const { renderToStaticMarkup } = await import("react-dom/server");
  const { PersonTile } = await import("@/services/app/_components/person-tile");
  const directoryRow = async () => {
    const member = (await firm.findDirectory()).people[0];
    const html = renderToStaticMarkup(createElement(PersonTile, { person: member, practices: [], sizes: "90px" }));
    return { member, html };
  };
  const noPhoto = { ...person, portrait: null, scene: null };
  await adminContent.save("person", null, noPhoto);
  const first = await directoryRow();
  expect(first.html).toContain(person.name);
  expect(first.html).not.toContain("<img");
  await adminContent.save("person", first.member.id, person);
  const updated = await directoryRow();
  expect(updated.html).toContain(image.url);
  expect(updated.member.scene).toEqual(image);
  await adminContent.save("person", first.member.id, noPhoto);
  const removed = await directoryRow();
  expect(removed.html).not.toContain("<img");
  expect(removed.member.scene).toBeNull();
});
