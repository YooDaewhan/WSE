/* 시크릿 페이지 입장 포스트잇 — 매니저끼리 남기는 메모.
   키는 캐릭터 슬러그(주소의 마지막 이름, 예: alba).
   memos에 없는 캐릭터는 defaultMemos가 붙고, noMemo에 있으면 포스트잇 없이 바로 열립니다. */

export type Memo = {
  from: string;
  text: string;
  replies?: { from: string; text: string }[];
};

/* 새벽조·스타터팩 — 메모 없음 (기수 시크릿은 generation1·2) */
export const noMemo = [
  "honggildong", "naesi", "dokkaebi", "hoteisenji", "generation1",
  "igniter", "navigator", "celebrator", "generation2",
];

export const defaultMemos: Memo[] = [
  { from: "박일", text: "AI 아직 수정 안됐습니다. 변경해주세요." },
];

export const memos: Record<string, Memo[]> = {
  // alba: [{ from: "이름", text: "메모", replies: [{ from: "이름", text: "답글" }] }],
};
