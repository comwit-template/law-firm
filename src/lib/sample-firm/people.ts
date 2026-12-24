import type { Person } from "@/lib/firm";
import { tall } from "./images";

const person = (value: Omit<Person, "portrait" | "scene" | "specialtyOn" | "specialty">): Person => ({
  ...value,
  specialtyOn: false,
  specialty: "",
  portrait: tall(value.id),
  scene: tall(`${value.id}-table`),
});

/** 견본 구성원. 모두 가상의 사람이고 학교와 기관은 자리표시로 적었다. */
export const people: Person[] = [
  person({
    id: "han-yeoul",
    name: "한여울",
    role: "대표변호사",
    line: "가족 이야기부터 들을게요. 재산은 그다음이에요.",
    intro: "상속과 유언을 주로 맡습니다. 다툼이 있는 자리에서도 모두가 같은 목록을 보고 이야기하도록 돕습니다.\n서류보다 사람의 사정을 먼저 듣고, 급히 정하지 않아도 되는 일은 천천히 정하시도록 기다립니다.",
    practiceIds: ["inheritance", "family"],
    career: ["○○대학교 법학과 졸업", "○○시 마을변호사", "○○구 가족센터 상담위원"],
  }),
  person({
    id: "moon-dogyeong",
    name: "문도경",
    role: "대표변호사",
    line: "도장 찍기 전에 한 줄씩 같이 읽어 봅시다.",
    intro: "계약서와 받을 돈에 관한 일을 맡습니다. 작은 회사와 가게의 계약서를 읽고, 어려운 문장을 쉬운 말로 풀어 드립니다.\n다툼이 되기 전에 고칠 수 있는 곳을 찾는 일을 좋아합니다.",
    practiceIds: ["business", "money", "lease"],
    career: ["○○대학교 경영학과 졸업", "○○대학교 법학전문대학원 졸업", "○○시 소상공인 상담 변호사"],
  }),
  person({
    id: "seo-ideun",
    name: "서이든",
    role: "변호사",
    line: "계약서 한 장이면 시작할 수 있어요.",
    intro: "집과 가게를 둘러싼 일을 맡습니다. 보증금이 걸린 분께는 오늘 할 일과 하지 말아야 할 일을 먼저 적어 드립니다.\n등기부 읽는 법을 알려 드리는 시간을 따로 둡니다.",
    practiceIds: ["lease", "money"],
    career: ["○○대학교 도시공학과 졸업", "○○대학교 법학전문대학원 졸업", "○○구 주거 상담 창구 자원 활동"],
  }),
  person({
    id: "cha-eunsol",
    name: "차은솔",
    role: "변호사",
    line: "결정은 천천히 하셔도 돼요. 순서만 같이 정리해요.",
    intro: "이혼과 아이의 돌봄에 관한 일을 맡습니다. 당장 정할 것과 나중에 정해도 되는 것을 나누는 일부터 합니다.\n아이가 있는 집이라면 아이의 하루가 덜 흔들리는 길을 먼저 찾습니다.",
    practiceIds: ["family", "inheritance"],
    career: ["○○대학교 심리학과 졸업", "○○대학교 법학전문대학원 졸업", "○○지역 가정폭력 피해 지원 변호사"],
  }),
  person({
    id: "nam-gijun",
    name: "남기준",
    role: "변호사",
    line: "받을 돈이 얼마인지 종이에 같이 적어 봅시다.",
    intro: "월급과 해고, 산업재해를 맡습니다. 법률 말보다 숫자와 날짜로 이야기합니다.\n일을 마치고 오시는 분을 위해 저녁 상담 시간을 둡니다.",
    practiceIds: ["labor", "injury"],
    career: ["○○대학교 법학과 졸업", "○○노동상담소 상담위원", "○○시 청소년 일터 지킴이 강사"],
  }),
  person({
    id: "oh-seram",
    name: "오세람",
    role: "변호사",
    line: "서명하기 전에 한 번만 보여 주세요.",
    intro: "교통사고와 다친 일을 맡습니다. 진료기록을 읽고 보험사가 낸 금액이 어떻게 나왔는지 항목별로 설명해 드립니다.\n거동이 불편하시면 계신 곳으로 찾아갑니다.",
    practiceIds: ["injury", "labor"],
    career: ["○○대학교 간호학과 졸업", "○○대학교 법학전문대학원 졸업", "○○병원 근무"],
  }),
  person({
    id: "baek-dohyeon",
    name: "백도현",
    role: "변호사",
    line: "조사 날짜가 잡혔다면 그날까지 같이 준비해요.",
    intro: "형사 사건을 맡습니다. 조사를 받는 분과 피해를 입은 분을 모두 돕습니다.\n언제 무엇을 하게 되는지 미리 알려 드려 모르는 채 기다리는 시간을 줄입니다.",
    practiceIds: ["criminal", "online"],
    career: ["○○대학교 법학과 졸업", "○○지방법원 국선변호인", "○○중학교 학교폭력 예방 강사"],
  }),
  person({
    id: "yu-hajin",
    name: "유하진",
    role: "변호사",
    line: "지우기 전에 화면부터 남겨 두세요.",
    intro: "온라인에서 생긴 일과 저작권을 맡습니다. 글을 쓰고 그림을 그리고 사진을 찍는 분들을 자주 만납니다.\n빠르게 퍼지는 일일수록 순서를 지키도록 돕습니다.",
    practiceIds: ["online", "business", "criminal"],
    career: ["○○대학교 시각디자인과 졸업", "○○대학교 법학전문대학원 졸업", "○○창작자 모임 자문"],
  }),
];
