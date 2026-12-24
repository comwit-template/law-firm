import "server-only";
import { sampleFirm } from "@/lib/sample-firm";
import { sampleSite } from "@/lib/site-mode";
import { firm } from "@/services/app/api/firm";

/** 공유 카드, 검색 정보, 사이트맵을 만들 때만 쓰는 서버 조회. */
export const firmForMetadata = () => (sampleSite ? sampleFirm : firm);
