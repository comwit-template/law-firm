import brand from "@/lib/brand.json";

/** 검색 결과와 공유 카드에 쓰는 기본값. 이름은 `src/lib/brand.json` 에서 읽는다. 화면마다 다른 값은 buildMetadata({ ... }) 로 바꾼다. */
export const siteConfig = {
  name: brand.name,
  title: `${brand.name} | 무슨 일로 오셨나요?`,
  description: "보증금, 이혼, 상속, 월급, 사고. 지금 겪는 일을 고르면 맡을 변호사와 준비할 자료를 알려 드려요.",
  /** 1200×630, public/og.png */
  ogImage: "/og.png",
  locale: "ko_KR",
  lang: "ko",
  /** X(트위터) 계정. @ 를 포함해 적는다. */
  twitterHandle: "",
} as const;

export type SiteConfig = typeof siteConfig;
