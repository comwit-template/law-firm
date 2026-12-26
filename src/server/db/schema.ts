/**
 * Drizzle ORM Schema
 *
 * This file is loaded by both the app and drizzle-kit. Do not import
 * server-only here; repository modules remain server-only boundaries.
 */
import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export * from "./plugin/auth/admin-schema";

const id = () => text("id").primaryKey();
const timestamps = () => ({
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" }).notNull(),
});
const deletedAt = () => integer("deleted_at", { mode: "timestamp_ms" });
/** 사무소 정보, 첫 화면, 오시는 길처럼 한 벌만 있는 내용. content 는 `Firm` JSON. */
export const firmSettings = sqliteTable("firm_settings", {
  id: id(),
  content: text("content").notNull(),
  ...timestamps(),
});

/**
 * 업무분야와 구성원. content 는 `PracticeInput` 또는 `PersonInput` JSON 이라 칸을 더해도 마이그레이션이 없다.
 * 견본은 읽히는 id(`lease`)를 그대로 쓰므로 서로 이은 주소가 옮긴 뒤에도 같다.
 */
export const entries = sqliteTable(
  "entries",
  {
    id: id(),
    kind: text("kind", { enum: ["practice", "person"] }).notNull(),
    /** 관리자 목록에서 찾을 이름 */
    label: text("label").notNull(),
    content: text("content").notNull(),
    sort: integer("sort").notNull(),
    ...timestamps(),
    deletedAt: deletedAt(),
  },
  (t) => [index("entries_kind_idx").on(t.kind, t.deletedAt, t.sort, t.id)],
);

/** 법률 칼럼과 소식. practice_id 와 author_id 는 entries 를 가리키고, 가리키던 것을 지우면 화면에서만 빠진다. */
export const columns = sqliteTable(
  "columns",
  {
    id: id(),
    title: text("title").notNull(),
    category: text("category").notNull(),
    summary: text("summary").notNull(),
    body: text("body").notNull(),
    practiceId: text("practice_id"),
    authorId: text("author_id"),
    image: text("image"),
    postedOn: text("posted_on").notNull(),
    pinned: integer("pinned", { mode: "boolean" }).notNull().default(false),
    /** 법이 바뀌어 다시 읽고 고친 날 */
    reviewedOn: text("reviewed_on"),
    /** 글 끝에 붙는 안내 한 줄. 비우면 기본 문장을 쓴다. */
    note: text("note").notNull().default(""),
    ...timestamps(),
    deletedAt: deletedAt(),
  },
  (t) => [
    index("columns_day_idx").on(t.deletedAt, t.pinned, t.postedOn, t.id),
    index("columns_practice_idx").on(t.practiceId, t.deletedAt, t.pinned, t.postedOn),
    index("columns_author_idx").on(t.authorId, t.deletedAt, t.pinned, t.postedOn),
  ],
);

/**
 * 상담 신청. 남의 사정이 담긴 개인정보라 관리자만 읽는다.
 * 지울 때는 표시만 하지 않고 줄 자체를 지우므로 deleted_at 이 없다.
 */
export const consults = sqliteTable(
  "consults",
  {
    id: id(),
    practiceId: text("practice_id").notNull().default(""),
    lawyerId: text("lawyer_id").notNull().default(""),
    lawyerName: text("lawyer_name").notNull().default(""),
    story: text("story").notNull(),
    name: text("name").notNull(),
    method: text("method").notNull(),
    contact: text("contact").notNull(),
    /** 연락받기 좋은 때. 쉼표로 잇는다. */
    times: text("times").notNull(),
    status: text("status", { enum: ["new", "contacted", "done"] }).notNull().default("new"),
    consentedAt: integer("consented_at", { mode: "timestamp_ms" }).notNull(),
    ...timestamps(),
  },
  (t) => [
    index("consults_status_idx").on(t.status, t.createdAt, t.id),
    index("consults_created_idx").on(t.createdAt, t.id),
  ],
);
