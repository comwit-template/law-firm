import { practicesOf } from "./format";
import type { Directory, Person, Practice } from "./types";

const INITIALS = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ";
const syllable = (char: string) => {
  const code = char.charCodeAt(0) - 0xac00;
  return code >= 0 && code < 11172 ? { initial: INITIALS[Math.floor(code / 588)], open: code - (code % 28), final: code % 28 } : null;
};
const plain = (value: string) => value.toLowerCase().replaceAll(/\s+/g, "");

/** 글자 하나를 견준다. `ㅅ` 은 서·심과 맞고, 치는 중인 `드` 는 든과 맞는다. */
function sameChar(char: string, typed: string, last: boolean): boolean {
  if (char === typed) return true;
  const target = syllable(char);
  if (!target) return false;
  if (INITIALS.includes(typed)) return target.initial === typed;
  const half = syllable(typed);
  return last && half !== null && half.final === 0 && half.open === target.open;
}

/** 띄어쓰기를 무시하고 찾는다. 초성(ㅅㅇㄷ)과 아직 다 치지 않은 글자도 찾는다. 빈 말은 모두와 맞는다. */
export function matches(value: string, word: string): boolean {
  const text = [...plain(value)];
  const typed = [...plain(word)];
  if (!typed.length) return true;
  return text.some(
    (_, start) =>
      start + typed.length <= text.length &&
      typed.every((char, index) => sameChar(text[start + index], char, index === typed.length - 1)),
  );
}

export const findPeople = ({ practices, people }: Directory, word: string, practiceId = ""): Person[] =>
  people.filter(
    (person) =>
      (!practiceId || person.practiceIds.includes(practiceId)) &&
      [person.name, person.role, ...practicesOf(practices, person).map(({ title }) => title)].some((value) => matches(value, word)),
  );

/** 분야 이름, 상황, 다루는 일에서 찾는다. 맞은 상황이 있으면 함께 돌려준다. */
export const findPractices = ({ practices }: Directory, word: string): { practice: Practice; situation?: string }[] =>
  practices.flatMap((practice) => {
    const situation = practice.situations.find(({ text }) => matches(text, word))?.text;
    const found = situation ?? [practice.title, practice.summary, ...practice.works].find((value) => matches(value, word));
    return found === undefined ? [] : [{ practice, situation }];
  });
