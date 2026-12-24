/** 변호사 광고 규정에서 문제가 되기 쉬운 말. 막지 않고, 관리자에서 저장하기 전에 다시 보게 한다. */
const WORDS = /최고(?!액)|유일|최상|최다|최강|1위|100\s?%|승소율|성공률|승률|무죄율|보장|전문(?!분야|대학원)|후기|무료/g;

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
