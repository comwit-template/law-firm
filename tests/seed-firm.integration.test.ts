import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { Database } from "@/server/db";
import { temporaryDb } from "./helpers";

const context = vi.hoisted(() => ({ db: null as Database | null }));
vi.mock("@/server/db", () => ({ getDb: async () => context.db! }));

import { sampleFiles, seedFirm } from "../scripts/seed/firm";
import { sampleData, sampleFirm } from "@/lib/sample-firm";
import { firm as live } from "@/services/app/api/firm";
import { columnRepository, entryRepository, firmRepository } from "@/server/repository";

const BASE = "https://assets.invalid";
const uploads = Object.fromEntries(sampleFiles().map((file) => [file, BASE + file]));
const all = { page: 1, limit: 50 };
const [column] = sampleData.columns;
const TOTAL = sampleData.practices.length + sampleData.people.length + sampleData.columns.length;
/** 저장소 주소만 빼면 견본과 같아야 한다. */
const same = (value: unknown) =>
  JSON.parse(JSON.stringify(value), (_key, child) => (typeof child === "string" ? child.replace(BASE, "") : child));

let close: () => void;
beforeEach(async () => {
  const temporary = await temporaryDb();
  context.db = temporary.db;
  close = temporary.close;
});
afterEach(() => close());

it("옮긴 뒤 모든 공개 화면의 내용과 주소가 견본과 같다", async () => {
  expect(await seedFirm(uploads)).toEqual({ added: TOTAL, firmKept: false });
  const [mine, theirs] = await Promise.all(
    [live, sampleFirm].map(async (api) => ({
      firm: await api.find(),
      directory: await api.findDirectory(),
      home: await api.findColumns({}, { page: 1, limit: 5 }),
      columns: await api.findColumns({}, all),
      secondPage: await api.findColumns({}, { page: 2, limit: 10 }),
      news: await api.findColumns({ category: "소식" }, all),
      lease: await api.findColumns({ practiceId: sampleData.practices[0].id }, all),
      written: await api.findColumns({ authorId: sampleData.people[0].id }, all),
      found: await api.findColumns({ search: column.title.replaceAll(" ", "").slice(0, 5) }, all),
      one: await api.findColumn(column.id),
    })),
  );
  expect(same(mine)).toEqual(same(theirs));
  expect(mine.columns.total).toBe(sampleData.columns.length);
  expect(mine.found.total).toBeGreaterThan(0);
  expect(await live.findColumn("없는-주소")).toBeNull();
});

it("다시 실행해도 두 번 들어가지 않고, 고치거나 지운 것을 되돌리지 않는다", async () => {
  await seedFirm(uploads);
  await firmRepository.save({ ...(await live.find()), name: "우리사무소" });
  const { practices, people } = await live.findDirectory();
  const { id, ...first } = people[0];
  await entryRepository.update("person", id, "고친 이름", JSON.stringify({ ...first, name: "고친 이름" }));
  await entryRepository.move("practice", practices[1].id, -1);
  const removed = practices.at(-1)!.id;
  await entryRepository.remove("practice", removed);
  await columnRepository.remove(column.id);

  expect(await seedFirm(uploads)).toEqual({ added: 0, firmKept: true });
  expect((await live.find()).name).toBe("우리사무소");
  const after = await live.findDirectory();
  expect(after.people[0].name).toBe("고친 이름");
  const moved = [practices[1], practices[0], ...practices.slice(2)].map((practice) => practice.id);
  expect(after.practices.map((practice) => practice.id)).toEqual(moved.filter((id) => id !== removed));
  expect(await live.findColumn(column.id)).toBeNull();
});

it("사진이 빠지면 아무것도 넣지 않고, 다음 실행이 모두 채운다", async () => {
  const missing = { ...uploads };
  delete missing[sampleFiles()[0]];
  await expect(seedFirm(missing)).rejects.toThrow("아직 올리지 않은");
  expect((await seedFirm(uploads)).added).toBe(TOTAL);
});

it("구성원 사진과 약력을 비워 두고 인물 사진을 이관하지 않는다", async () => {
  await seedFirm(uploads);
  const { people } = await live.findDirectory();
  for (const member of people) {
    expect(member.portrait).toBeNull();
    expect(member.scene).toBeNull();
    expect(member.career).toEqual([]);
    expect(sampleFiles().some((file) => file.includes(member.id))).toBe(false);
  }
});
