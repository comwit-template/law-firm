/**
 * 견본 사무소 정보. 이름, 연락처, 주소는 모두 가상이고 사진은 AI 로 만들었다(docs/images.md).
 * DB 를 연결하기 전에는 이 파일을 고치면 화면이 바뀌고, `pnpm seed:firm` 이 이 내용을 DB 로 옮긴다.
 */
import type { Firm } from "@/lib/firm";
import { map, wide } from "./images";

export const firm: Firm = {
  name: "법무법인 글월",
  welcome: { question: "무슨 일로 오셨나요?", image: wide("room") },
  visit: {
    title: "처음 상담 오시는 날",
    image: wide("talk"),
    steps: [
      { title: "신청", text: "어떤 일인지 두세 문장만 남겨 주세요. 사건 번호나 상대방 이름은 적지 않으셔도 돼요." },
      { title: "전화", text: "맡을 변호사가 직접 전화드려 만날 시간과 가져오실 자료를 정해요." },
      { title: "이야기", text: "회의실에서 자료를 함께 펴 놓고 순서대로 들어요. 기억나는 만큼만 말씀하세요." },
      { title: "정리", text: "할 수 있는 일과 비용을 글로 적어 드려요. 맡길지는 집에 가서 정하셔도 돼요." },
    ],
  },
  location: {
    address: "○○시 ○○구 은행나무길 00, 2층",
    map,
    image: wide("street"),
    mapUrl: "",
    guides: [
      { title: "지하철", text: "은행나무역 3번 출구에서 걸어서 5분이에요." },
      { title: "버스", text: "은행나무길 정류장에서 내리면 길 건너 붉은 벽돌 건물이에요." },
      { title: "주차", text: "건물 뒤에 네 대까지 세울 수 있어요. 오시기 전에 말씀해 주시면 비워 둘게요." },
      { title: "계단이 불편하시면", text: "1층 옆문으로 들어오시면 승강기가 있어요. 전화 주시면 내려갈게요." },
    ],
  },
  contact: {
    phone: "010-0000-0000",
    hours: "평일 오전 9시 30분 – 오후 6시 30분",
    email: "hello@example.com",
    registration: "000-00-00000",
    adLawyer: "한여울 변호사",
  },
  notice: "저희는 전화나 문자로 먼저 돈을 보내 달라고 하지 않아요. 그런 연락을 받으셨다면 대표 번호로 확인해 주세요.",
};
