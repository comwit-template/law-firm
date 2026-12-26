import { z } from "zod";

/**
 * 화면, 관리자 입력, DB 저장, 견본이 함께 쓰는 내용의 모양과 입력 한도.
 * 새 칸은 여기에 먼저 더하고 관리자 입력 화면과 견본(`src/lib/sample-firm`)을 함께 고친다.
 */
const text = (max: number, name: string) =>
  z.string().trim().min(1, `${name}을(를) 입력해 주세요.`).max(max, `${name}은(는) ${max}자까지 쓸 수 있어요.`);
const optional = (max: number) => z.string().trim().max(max, `${max}자까지 쓸 수 있어요.`);
const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "날짜를 골라 주세요.");
const link = z
  .string()
  .trim()
  .max(500)
  .refine((value) => !value || /^https:\/\//.test(value), "https:// 로 시작하는 주소를 넣어 주세요.");

/** 견본은 `lease` 처럼 읽히는 이름을, 관리자에서 새로 만든 것은 uuid 를 쓴다. 옮긴 뒤에도 주소가 그대로다. */
export const recordId = z.string().regex(/^[a-z0-9-]{1,64}$/);

export const imageSchema = z.object({
  url: z.string().min(1).max(500),
  width: z.number().int().positive().max(10000),
  height: z.number().int().positive().max(10000),
  thumb: z.string().max(500).optional(),
});

/** 업무분야. 방문자가 하는 말(상황)로도 찾는다. */
export const practiceSchema = z.object({
  title: text(20, "분야 이름"),
  summary: text(80, "한 줄 소개"),
  image: imageSchema,
  /** 업무분야별 문의 유형과 검토 사항. */
  situations: z
    .array(z.object({ text: text(30, "상황"), answer: text(80, "먼저 할 일") }))
    .min(1, "상황을 하나 이상 적어 주세요.")
    .max(6, "상황은 6개까지 적을 수 있어요."),
  /** 첫 화면에 이 분야를 보일지 */
  onHome: z.boolean(),
  works: z.array(text(40, "다루는 일")).min(1, "다루는 일을 적어 주세요.").max(12),
  steps: z.array(z.object({ title: text(20, "단계"), text: text(140, "설명") })).max(8),
  materials: z.array(text(60, "준비할 자료")).max(12),
});

export const CONSULT_DAYS = ["월", "화", "수", "목", "금"] as const;

export const personSchema = z
  .object({
    name: text(20, "이름"),
    role: text(20, "직함"),
    /** 주요 담당 업무 요약 */
    line: text(60, "주요 담당 업무"),
    intro: text(600, "소개"),
    /** 첫 번째가 주로 맡는 분야다. */
    practiceIds: z.array(recordId).min(1, "맡는 분야를 골라 주세요.").max(9),
    career: z.array(text(60, "약력")).max(12),
    /** 대한변호사협회에 등록한 전문분야. 켜지 않으면 화면에 나오지 않는다. */
    specialtyOn: z.boolean(),
    specialty: optional(20),
    /** 바로 연락받을 주소. 비우면 화면에 나오지 않는다. */
    email: z.union([z.literal(""), z.email("이메일 주소를 확인해 주세요.")]).default(""),
    /** 상담하는 요일. 비우면 화면에 나오지 않는다. */
    days: z.array(z.enum(CONSULT_DAYS)).default([]),
    portrait: imageSchema.nullable().default(null),
    /** 상담 자리에 앉은 큰 사진. 구성원 상세에 쓴다. */
    scene: imageSchema.nullable().default(null),
    /** 앉은 사진을 자를 자리(0 맨 위, 100 맨 아래). 여러 사람의 눈높이를 맞출 때 쓴다. */
    sceneY: z.number().int().min(0).max(100).default(20),
  })
  .refine((value) => !value.specialtyOn || value.specialty, { path: ["specialty"], message: "등록한 분야 이름을 적어 주세요." });

/** 칼럼 끝에 늘 붙는 안내 */
export const COLUMN_NOTE = "일반적인 절차를 소개하는 글로, 개별 사건에 대한 법률 자문을 대신할 수 없습니다.";
export const COLUMN_CATEGORIES = ["법률 칼럼", "소식"] as const;
export const columnSchema = z.object({
  title: text(60, "제목"),
  category: z.enum(COLUMN_CATEGORIES),
  summary: text(120, "짧은 소개"),
  body: text(10000, "내용"),
  practiceId: recordId.nullable(),
  authorId: recordId.nullable(),
  image: imageSchema.nullable(),
  postedOn: day,
  pinned: z.boolean(),
  /** 법이 바뀌어 글을 다시 읽고 고친 날. 없으면 null. */
  reviewedOn: day.nullable().default(null),
  /** 글 끝에 붙는 안내 한 줄. 비우면 COLUMN_NOTE 를 쓴다. */
  note: optional(160).default(""),
});

export const firmSchema = z.object({
  name: text(30, "사무소 이름"),
  welcome: z.object({ question: text(30, "대표 문구"), image: imageSchema }),
  visit: z.object({
    title: text(40, "제목"),
    image: imageSchema,
    steps: z.array(z.object({ title: text(20, "제목"), text: text(120, "내용") })).max(6),
  }),
  location: z.object({
    address: text(100, "주소"),
    map: imageSchema,
    image: imageSchema,
    mapUrl: link,
    guides: z.array(z.object({ title: text(20, "제목"), text: text(200, "내용") })).max(8),
  }),
  /** 수임 안내. 금액을 비우면 '위임계약서에 명시합니다.' 로 보인다. */
  fees: z
    .object({
      lead: optional(200),
      items: z.array(z.object({ name: text(20, "비용 이름"), text: text(200, "설명"), amount: optional(60) })).max(6),
      /** 비용을 정하는 순서. 앞의 셋은 홈에도 나온다. */
      rules: z.array(z.object({ title: text(40, "제목"), text: text(200, "내용") })).max(8),
      questions: z.array(z.object({ question: text(60, "질문"), answer: text(300, "답") })).max(10),
    })
    .default({ lead: "", items: [], rules: [], questions: [] }),
  /** 사무소 소개. 설립 연도, 수상, 처리 건수는 받지 않는다. */
  about: z
    .object({
      lead: optional(200),
      ways: z.array(z.object({ title: text(30, "제목"), text: text(200, "내용") })).max(6),
      photos: z.array(z.object({ image: imageSchema, alt: optional(60) })).max(3, "사진은 3장까지 올릴 수 있어요."),
    })
    .default({ lead: "", ways: [], photos: [] }),
  contact: z.object({
    phone: text(30, "전화"),
    hours: optional(80),
    email: optional(80),
    registration: optional(40),
    /** 변호사 광고에 적는 광고책임변호사 */
    adLawyer: optional(30),
  }),
  /** 사칭 주의처럼 꼭 알릴 말. 팝업 대신 맨 아래에 한 줄로 보인다. */
  notice: optional(160),
});

export const CONTACT_METHODS = ["전화", "문자", "이메일"] as const;
export const CONTACT_TIMES = ["평일 오전", "평일 오후", "평일 저녁"] as const;
export const CONSULT_STATUSES = { new: "새 신청", contacted: "연락함", done: "마침" } as const;
export const consultStatus = z.enum(["new", "contacted", "done"]);

/** 주민등록번호처럼 보이는 숫자. 상담 신청에 적지 못하게 한다. */
export const residentNumber = /(?<!\d)\d{6}\s*[-–]?\s*[1-8]\d{6}(?!\d)/;

/** 상담 신청. 연락에 필요한 것과 짧은 상황만 받는다. */
export const consultSchema = z
  .object({
    /** 빈 글자는 '잘 모르겠어요' */
    practiceId: z.union([z.literal(""), recordId]),
    lawyerId: z.union([z.literal(""), recordId]).optional(),
    story: z
      .string()
      .trim()
      .min(10, "상담 내용을 10자 이상 입력해 주세요.")
      .max(500, "상담 내용을 500자 이내로 줄여 주세요.")
      .refine((value) => !residentNumber.test(value), "주민등록번호 형식의 숫자를 삭제해 주세요."),
    name: z.string().trim().min(1, "이름을 입력해 주세요.").max(20, "이름은 20자까지 입력할 수 있습니다."),
    method: z.enum(CONTACT_METHODS),
    contact: z.string().trim().min(1, "연락처를 입력해 주세요.").max(80, "연락처는 80자까지 입력할 수 있습니다."),
    times: z.array(z.enum(CONTACT_TIMES)).min(1, "연락 희망 시간대를 하나 이상 선택해 주세요."),
    privacyConsent: z.literal(true, "개인정보 수집·이용에 동의해 주세요."),
  })
  .superRefine((value, context) => {
    const ok =
      value.method === "이메일"
        ? z.email().safeParse(value.contact).success
        : /^[0-9+][0-9 -]{7,18}$/.test(value.contact);
    if (!ok)
      context.addIssue({
        code: "custom",
        path: ["contact"],
        message: value.method === "이메일" ? "이메일 주소를 확인해 주세요." : "전화번호를 확인해 주세요.",
      });
  });
