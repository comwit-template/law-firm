/**
 * 변호사 광고에서 문제가 되기 쉬운 말. 막지 않고, 관리자에서 저장하기 전에 다시 보게 한다.
 * 대한변호사협회 「변호사 광고에 관한 규정」(2026. 11. 9. 개정, 2026. 11. 17. 공포)을 보고 골랐다.
 * - 제4조: 결과 예측, 비교, 보수의 견적·최저·후불·환불·할인·무료·염가
 * - 제7조: 전관, 출신
 * - 제9조: 최고·유일과 비슷한 말. 전문·전담·특화는 변호사 개인만 쓰고, 법무법인은 쓰지 못한다
 * - 규칙 제4조: 승소율, 석방률
 * 뜻이 다른 말(최고장, 전문의, 전문가 의견, 최저임금)은 지나친다.
 */
const WORDS = new RegExp(
  [
    "최고(?!액|장|서)", "유일", "최상(?!급심)", "최다", "최강", "최초", "1\\s?[위등]", "압도적", "독보적", "100\\s?%",
    "승소율", "성공률", "승률", "무죄율", "석방률", "(?:승소|성공)\\s?사례", "(?<!사회|생활)보장",
    "(?<!판결 |판결문 |계약서 |조문 )전문(?!분야|대학원|의|용어|\\s용어|직|심리|가\\s?(?:의견|감정|증인|진술))", "전담", "특화", "전관", "출신",
    "후기", "무료", "염가", "할인", "환불", "후불", "최저(?!임금)", "견적(?!서)",
  ].join("|"),
  "g",
);

/** 내용 안의 모든 글자에서 다시 볼 말을 찾는다. 사진 주소는 보지 않는다. */
export function adWords(value: unknown): string[] {
  const found = new Set<string>();
  const walk = (child: unknown, key = "") => {
    if (typeof child === "string") {
      if (key !== "url" && key !== "thumb") for (const [word] of child.matchAll(WORDS)) found.add(word);
    } else if (Array.isArray(child)) child.forEach((item) => walk(item));
    else if (child && typeof child === "object") for (const [name, item] of Object.entries(child)) walk(item, name);
  };
  walk(value);
  return [...found];
}
