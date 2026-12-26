import brand from "@/lib/brand.json";

/** 검색 결과와 공유 카드에 쓰는 기본값. 이름은 `src/lib/brand.json` 에서 읽는다. 화면마다 다른 값은 buildMetadata({ ... }) 로 바꾼다. */
export const siteConfig = {
  name: brand.name,
  title: `${brand.name} | 업무분야 및 변호사 소개`,
  description: "임대차, 이혼, 상속, 임금 체불 등 상황별로 담당 변호사와 상담 준비 자료를 안내합니다.",
  /** 1200×630, public/og.png */
  ogImage: "/og.png",
  locale: "ko_KR",
  lang: "ko",
  /** X(트위터) 계정. @ 를 포함해 적는다. */
  twitterHandle: "",
} as const;

export type SiteConfig = typeof siteConfig;
