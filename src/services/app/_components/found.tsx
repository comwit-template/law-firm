/** 찾은 글자에 햇살색 표시를 긋는다. 초성으로 찾았을 때는 긋지 않는다. */
export function Found({ text, word }: { text: string; word: string }) {
  const typed = word.trim()
  const at = typed ? text.toLowerCase().indexOf(typed.toLowerCase()) : -1
  if (at < 0) return text
  return (
    <>
      {text.slice(0, at)}
      <mark>{text.slice(at, at + typed.length)}</mark>
      {text.slice(at + typed.length)}
    </>
  )
}
