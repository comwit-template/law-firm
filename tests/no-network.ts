// 테스트가 밖으로 요청을 보내면 바로 실패한다. DB 는 임시 파일, 저장소 주소는 가짜만 쓴다.
globalThis.fetch = async (input) => {
  throw new Error(`테스트에서 외부 요청을 막았습니다: ${input instanceof Request ? input.url : input}`);
};
