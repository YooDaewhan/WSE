"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Header from "../../../../components/Header";
import ConceptGate from "../../../../components/ConceptGate";
import "../../../../secret-noir.css";
import {
  content,
  type LorePage,
  type RequestLevel,
} from "./content";

/* ──────────────────────────────────────────
   호테이 센지 — 시크릿

   이 페이지는 완전히 독립적입니다.
   여기 있는 데이터·레이아웃·연출을 마음대로 고쳐도
   다른 페이지에는 아무 영향이 없습니다.
────────────────────────────────────────── */

const slug = "hoteisenji";
const profileHref = "/services/generation1/hoteisenji";

const creator: SecretMeta = {
  name: "호테이 센지",
  emoji: "🚂",
  role: "Double Agent",
  generation: "0기",
  teamName: "새벽조",
  gradient: "from-amber-500 via-orange-500 to-orange-700",

  managerName: "김선우",
  letterDate: "2024년 3월 1일",
  unlockDate: "2028년 3월 1일",
};

/* 히어로 사진 — 예: "/images/secret/xxx.jpg". 비워두면 PHOTO 자리만 보입니다. */
const heroPhoto = "/images/secret/hoteisenji/hero-ja.webp";
/* 마우스를 올리면 바뀌는 사진 — 비워두면 바뀌지 않습니다. */
const heroPhotoHover = "/images/secret/hoteisenji/hero-ko.webp";
const fanPhoto = "";

/* ── 시크릿 파일 타입 ── */
type SecretMeta = {
  name: string;
  emoji: string;
  role: string;
  generation: string;
  teamName: string;
  gradient: string;
  managerName: string;
  letterDate: string;
  unlockDate: string;
};

/* ════════════════════════════════════════
   느와르 — 흑백 · 그리드 · 빨강 한 점
   스타일: app/secret-noir.css
════════════════════════════════════════ */

const LEVELS: { level: RequestLevel; sub: string; desc: string }[] = [
  { level: "필수", sub: "중요도 50% 이상", desc: "설정상 필요합니다. 최대한 고려해주세요." },
  { level: "요청", sub: "중요도 30% 이하", desc: "강제는 아닙니다. 이런 상황에선 보통 이렇게 해주세요." },
  { level: "권고", sub: "중요도 15% 이하", desc: "추후 이벤트나 추가 설정이 있을 수도 있으니 이왕이면 언급해주세요." },
  { level: "인식", sub: "중요도 5% 이하", desc: "이런 설정이 있구나 정도만 알고있어주세요." },
];

function Txt({ text }: { text: string }) {
  return (
    <div className="txt">
      {text.split("\n\n").map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  );
}

/* 정해진 높이(app/secret-noir.css --fold)를 넘는 글은 접어 두고 "더 보기"로 폄 */
function Fold({ text }: { text: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [over, setOver] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (el) setOver(el.scrollHeight > el.clientHeight + 1);
  }, [text]);
  return (
    <div className={`fold${open ? " open" : ""}${over && !open ? " clipped" : ""}`}>
      <div ref={ref} className="fold-body">
        <Txt text={text} />
      </div>
      {over ? (
        <button type="button" className="fold-btn mono" onClick={() => setOpen((o) => !o)}>
          {open ? "접기 ↑" : "더 보기 ↓"}
        </button>
      ) : null}
    </div>
  );
}

function Shot({ src, hover, className = "" }: { src?: string; hover?: string; className?: string }) {
  return (
    <figure className={`shot ${className}`}>
      {src ? <img src={src} alt="" /> : null}
      {hover ? <img src={hover} alt="" className="alt" /> : null}
    </figure>
  );
}

function Chapters({
  list,
  prefix = "",
}: {
  list: { label: string; pages: LorePage[] }[];
  prefix?: string;
}) {
  if (list.length === 0) return <p className="empty">없음</p>;
  return (
    <>
      {list.map((c, i) => (
        <details className="ch" key={i}>
          <summary>
            <span className="no">
              {prefix ? `${prefix}${i + 1}` : String(i + 1).padStart(2, "0")}
            </span>
            <span className="tt">{c.label}</span>
            <i className="ld" />
            <span className="pg">{c.pages.length}쪽</span>
          </summary>
          <div className="pages">
            {c.pages.map((p, j) => (
              <div key={j} style={{ display: "contents" }}>
                {p.image ? <Shot src={p.image} /> : null}
                <h4>{p.title}</h4>
                <Txt text={p.body} />
              </div>
            ))}
          </div>
        </details>
      ))}
    </>
  );
}

/* "2025년 6월 1일" → ["2025", "06.01"] */
function splitDate(d: string) {
  const m = d.match(/(\d{4})\D+(\d{1,2})\D+(\d{1,2})/);
  if (!m) return ["", d];
  return [m[1], `${m[2].padStart(2, "0")}.${m[3].padStart(2, "0")}`];
}

/* ════════════════════════════════════════
   메인 페이지
════════════════════════════════════════ */
export default function Page() {
  const [year, day] = splitDate(creator.unlockDate);

  return (
    <main className="noir">
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=IBM+Plex+Mono:wght@400;500&display=swap"
        precedence="default"
      />
      <link
        rel="stylesheet"
        href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"
        precedence="default"
      />
      <Header />
      <ConceptGate />

      <div className="bar mono">
        <span>
          <i />
          SECRET
        </span>
        <span>
          {creator.name} / {creator.role.toUpperCase()}
        </span>
        <span>본인만 열람</span>
        <Link href={profileHref}>← 프로필로</Link>
      </div>

      <header className="hero">
        <div className="hl">
          <small className="mono">
            MCM → {creator.role.toUpperCase()} · {creator.generation} {creator.teamName}
          </small>
          <h1>
            <em>secret,</em>
            {creator.name}
          </h1>
          <p className="lead">{content.letter.opening}</p>
        </div>
        <Shot src={heroPhoto} hover={heroPhotoHover} className="photo" />
      </header>

      <div className="ph">
        <div>
          <small className="mono">공개일 · {year}</small>
          <b>{day}</b>
        </div>
        <div>
          <small className="mono">숨겨진 이야기</small>
          <b>{String(content.classified.length).padStart(2, "0")}</b>
        </div>
        <div>
          <small className="mono">파트너의 비밀</small>
          <b>+{content.partnerSecret.length}</b>
        </div>
      </div>

      <div className="row">
        <div className="mono">
          <u>01</u>
          <b>매니저가 전하는 말</b>
        </div>
        <div className="cell">
          {content.managerNote ? <Txt text={content.managerNote} /> : <p className="empty">없음</p>}
        </div>
      </div>

      <div className="row">
        <div className="mono">
          <u>02</u>
          <b>캐릭터</b>
        </div>
        <div className="cell two">
          <div>
            <h3 className="mono">모티브</h3>
            <Fold text={content.letter.background} />
          </div>
          <div>
            <h3 className="mono">연기 디렉션</h3>
            <Fold text={content.letter.direction} />
          </div>
        </div>
      </div>

      <div className="row">
        <div className="mono">
          <u>03</u>
          <b>
            아직 아무도
            <br />
            모르는 이야기
          </b>
        </div>
        <div className="cell">
          <Chapters list={content.classified} />
          <p className="sub mono">PARTNER</p>
          <Chapters list={content.partnerSecret} prefix="P" />
        </div>
      </div>

      <div className="row">
        <div className="mono">
          <u>04</u>
          <b>부탁드리는 것들</b>
        </div>
        <div className="cell">
          <div className="req">
            {LEVELS.map(({ level, sub, desc }) => {
              const items = content.requests.filter((r) => r.level === level);
              return (
                <div key={level}>
                  <b>{level}</b>
                  <small>{sub}</small>
                  <p>{desc}</p>
                  <ul>
                    {items.length === 0 ? (
                      <li>없음</li>
                    ) : (
                      items.map((r, i) => <li key={i}>{r.text}</li>)
                    )}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="row">
        <div className="mono">
          <u>05</u>
          <b>팬들에게 당신은</b>
        </div>
        <div className="cell two">
          <Txt text={content.fanNote} />
          <Shot src={fanPhoto} className="fanp" />
        </div>
      </div>

      <div className="bye">
        <p>{content.letter.closing.replace(/.$/, "")}</p>
      </div>

      <div className="foot mono">
        <Link href={profileHref}>← {creator.name} 프로필로</Link>
        <Link href="/services">크리에이터 목록</Link>
        <span>
          {creator.managerName} 매니저 · {creator.letterDate}
        </span>
      </div>
    </main>
  );
}
