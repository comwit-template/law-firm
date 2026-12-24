import { dayLabel, matches, type Column } from "@/lib/firm";
import type { ConsultAPI } from "@/services/app/api/consult";
import type { FirmAPI } from "@/services/app/api/firm";
import type { PageRequest, Pageable } from "@/server/repository/types";
import { columns as items } from "./columns";
import { keepConsult } from "./consults";
import { firm } from "./firm";
import { people } from "./people";
import { practices } from "./practices";

const columns: Column[] = items
  .map((item) => ({ ...item, dateLabel: dayLabel(item.postedOn) }))
  .sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.postedOn.localeCompare(a.postedOn));

/** 테스트, 스토리, `pnpm seed:firm` 이 함께 쓰는 견본 내용. */
export const sampleData = { firm, practices, people, columns };

const paged = <T>(list: T[], { page, limit }: PageRequest): Pageable<T> => ({
  items: structuredClone(list.slice((page - 1) * limit, page * limit)),
  total: list.length,
  page,
  limit,
  totalPages: Math.ceil(list.length / limit),
});

/** 실제 API 와 같은 모양의 견본 API. DB 없이 브라우저와 서버 양쪽에서 돈다. */
export const sampleFirm: FirmAPI = {
  find: async () => structuredClone(firm),
  findDirectory: async () => structuredClone({ practices, people }),
  async findColumns({ search = "", category = "", practiceId = "", authorId = "" }, pageable) {
    return paged(
      columns.filter(
        (item) =>
          (!category || item.category === category) &&
          (!practiceId || item.practiceId === practiceId) &&
          (!authorId || item.authorId === authorId) &&
          (matches(item.title, search) || matches(item.summary, search)),
      ),
      pageable,
    );
  },
  findColumn: async (id) => structuredClone(columns.find((item) => item.id === id) ?? null),
};

/** 견본에서는 아무 데도 보내지 않고 이 브라우저에만 남긴다. */
export const sampleConsult: ConsultAPI = { create: async (input) => keepConsult(input) };

export { clearConsults } from "./consults";
