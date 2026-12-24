/** 오늘 날짜(한국). 새로 올릴 때 날짜 칸의 처음 값. */
export const today = () => new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10)
