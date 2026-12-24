import type { z } from "zod";
import type * as schema from "./schema";

export type PracticeInput = z.infer<typeof schema.practiceSchema>;
export type PersonInput = z.infer<typeof schema.personSchema>;
export type ColumnInput = z.infer<typeof schema.columnSchema>;
export type Firm = z.infer<typeof schema.firmSchema>;

export type Practice = PracticeInput & { id: string };
export type Person = PersonInput & { id: string };
/** 저장된 글 + 화면에 바로 쓰는 날짜 글자. */
export type Column = ColumnInput & { id: string; dateLabel: string };

/** 업무분야와 구성원 전체. 서로 이어 보여 주므로 한 번에 읽는다. */
export type Directory = { practices: Practice[]; people: Person[] };

export type ConsultInput = z.infer<typeof schema.consultSchema>;
export type ConsultStatus = z.infer<typeof schema.consultStatus>;
