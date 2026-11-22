/* ──────────────────────────────────────────
   도깨비(미정) — 프로필 서술 텍스트

   이 파일은 이 페이지 전용입니다.
   여기 있는 글만 고치면 이 페이지의 문구만 바뀝니다.
────────────────────────────────────────── */

export type LoreItem = { emoji: string; title: string; body: string };

export type ProfileContent = {
  quote: string;
  lines: string[];
  shortBio: string;
  partnerDesc: string;
  birthplaceDesc: string;
  partnerLore: LoreItem[];
  birthplaceLore: LoreItem[];
  fullBio: string;
  hiddenStory: string;
};

export const content: ProfileContent = {
  quote: "날이 좋아서..",
  /* 히어로 대사·포즈 — 카드를 누를 때마다 다음 대사로 넘어갑니다. 조심하세요 다정함도 홀림이에요
     n번째 대사 = n번째 포즈 이미지 (/images/members/dokkaebi.png, dokkaebi-2.png, dokkaebi-3.png, dokkaebi-4.png)
     포즈 이미지가 없으면 기본 이미지가 나옵니다. */
  lines: [
    "봄이 왔다 해도 아직 너에게는 이르다.",
    "네가 웃으니 꽃이 피는 것 같구나.",
    "한 번만 더 웃어주겠느냐.",
    "네가 잠든 동안 나는 여기 있겠다.",
    "머리에 꽃잎이 앉았구나.",
    "천천히 오너라.",
    "탈을 쓴 나를 보더라도 기억해다오.",
    "꿈에서도 너를 지키마.",
  ],
  shortBio: "갓과 도포가 어울리는 다정한 도깨비. 오래된 부지깽이에서 나타나, 누군가의 곁을 지키고 있습니다.",
  partnerDesc: "오래된 부지깽이를 간직한, 그가 지키는 사람.",
  birthplaceDesc:
    "호수와 산이 어우러진 자연 속에서 자유분방한 영혼이 자라났다.",

  /* 파트너 설정 — 그림/이름 클릭 시 뜨는 팝업. 자유롭게 고치고 늘리세요 */
  partnerLore: [
    { emoji: "✨", title: "설정 1", body: "내용을 채워주세요." },
    { emoji: "✨", title: "설정 2", body: "내용을 채워주세요." },
    { emoji: "✨", title: "설정 3", body: "내용을 채워주세요." },
  ],

  /* 출생지 설정 — 그림/이름 클릭 시 뜨는 팝업. 자유롭게 고치고 늘리세요 */
  birthplaceLore: [
    { emoji: "📍", title: "설정 1", body: "내용을 채워주세요." },
    { emoji: "📍", title: "설정 2", body: "내용을 채워주세요." },
    { emoji: "📍", title: "설정 3", body: "내용을 채워주세요." },
  ],
  fullBio:
    "도깨비에게 뿔이 달려있을 거라고 생각하나요? 저도 그런 줄로만 알았어요.  갓 쓰고 도포 입은 선비가 다정하게 말을 걸어온다면 조심하세요. 친절하고 다정해서 예상치 못하게 마을을 놓죠. 또 미소는 얼마나 밝은지, 의심조차 못했어요. ",
  hiddenStory:
    "그녀는 도깨비를 하늘이 보내준 기적이라 믿습니다. 고단한 삶에 처음으로 자신을 지켜줄 사람이 생겼다며, 그에게 고맙다고 말합니다.\n\n도깨비는 그 말을 들을 때마다 잠시 대답을 잊습니다. 웃으며 곁에 있겠다고 약속하면서도, 끝내 말하지 못한 이야기가 있습니다. 오래된 부지깽이를 쥔 손에 힘이 들어갑니다.",
};
