"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Header from "../../../components/Header";
import ConceptGate from "../../../components/ConceptGate";
import "../../../secret-noir.css";
import { content, type RequestLevel } from "./content";

type GenerationSecretPageData = {
  id: number;
  label: string;
  teamName: string;
  emoji: string;
  gradient: string;
  href: string;
  directorName: string;
  noteDate: string;
  unlockDate: string;
  note: { opening: string; origin: string; direction: string; closing: string };
  classified: { label: string; content: string }[];
  operations: { text: string; level: RequestLevel }[];
  teamNote: string;
};

/* ──────────────────────────────────────────
   0기 새벽조 — 기수 시크릿

   이 페이지는 완전히 독립적입니다.
   여기 있는 데이터·레이아웃·연출을 마음대로 고쳐도
   다른 페이지에는 아무 영향이 없습니다.
────────────────────────────────────────── */

const gen: GenerationSecretPageData = {
  id: 1,
  label: "0기",
  teamName: "새벽조",
  emoji: "🌅",
  gradient: "from-indigo-600 via-violet-600 to-purple-700",
  href: "/services/generation1",

  directorName: "김선우",
  noteDate: "2024년 3월 1일",
  unlockDate: "2028년 3월 1일",

  ...content,
};

/* 히어로 사진 — 예: "/images/secret/xxx.jpg". 비워두면 PHOTO 자리만 보입니다. */
const heroPhoto = "";
const teamPhoto = "";

/* ════════════════════════════════════════
   느와르 — 흑백 · 그리드 · 빨강 한 점
   스타일: app/secret-noir.css
════════════════════════════════════════ */

const LEVELS: { level: RequestLevel; sub: string }[] = [
  { level: "필수", sub: "중요도 50% 이상" },
  { level: "요청", sub: "중요도 30% 이하" },
  { level: "권고", sub: "중요도 15% 이하" },
  { level: "인식", sub: "중요도 5% 이하" },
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

function Shot({ src, className = "" }: { src?: string; className?: string }) {
  return (
    <figure className={`shot ${className}`}>
      {src ? <img src={src} alt="" /> : null}
    </figure>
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
  const [year, day] = splitDate(gen.unlockDate);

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
          {gen.label} / {gen.teamName}
        </span>
        <span>기수 전원 열람</span>
        <Link href={gen.href}>← 기수 페이지로</Link>
      </div>

      <header className="hero">
        <div className="hl">
          <small className="mono">
            MCM → {gen.label} {gen.teamName}
          </small>
          <h1>
            <em>secret,</em>
            {gen.teamName}
          </h1>
          <p className="lead">{gen.note.opening}</p>
        </div>
        <Shot src={heroPhoto} className="photo" />
      </header>

      <div className="ph">
        <div>
          <small className="mono">공개일 · {year}</small>
          <b>{day}</b>
        </div>
        <div>
          <small className="mono">기수의 비밀</small>
          <b>{String(gen.classified.length).padStart(2, "0")}</b>
        </div>
        <div>
          <small className="mono">운영 원칙</small>
          <b>{String(gen.operations.length).padStart(2, "0")}</b>
        </div>
      </div>

      <div className="row">
        <div className="mono">
          <u>01</u>
          <b>기수</b>
        </div>
        <div className="cell two">
          <div>
            <h3 className="mono">ORIGIN — 이 기수가 생긴 이유</h3>
            <Fold text={gen.note.origin} />
          </div>
          <div>
            <h3 className="mono">HOW — 팀 디렉션</h3>
            <Fold text={gen.note.direction} />
          </div>
        </div>
      </div>

      <div className="row">
        <div className="mono">
          <u>02</u>
          <b>
            아직 아무도
            <br />
            모르는 이야기
          </b>
        </div>
        <div className="cell">
          {gen.classified.length === 0 ? (
            <p className="empty">없음</p>
          ) : (
            gen.classified.map((c, i) => (
              <details className="ch" key={i}>
                <summary>
                  <span className="no">{String(i + 1).padStart(2, "0")}</span>
                  <span className="tt">{c.label}</span>
                  <i className="ld" />
                  <span className="pg">열기</span>
                </summary>
                <div className="pages">
                  <h4>{c.label}</h4>
                  <Txt text={c.content} />
                </div>
              </details>
            ))
          )}
        </div>
      </div>

      <div className="row">
        <div className="mono">
          <u>03</u>
          <b>운영 원칙</b>
        </div>
        <div className="cell">
          <div className="req">
            {LEVELS.map(({ level, sub }) => {
              const items = gen.operations.filter((r) => r.level === level);
              return (
                <div key={level}>
                  <b>{level}</b>
                  <small>{sub}</small>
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
          <u>04</u>
          <b>팀으로서 당신들은</b>
        </div>
        <div className="cell two">
          <Txt text={gen.teamNote} />
          <Shot src={teamPhoto} className="fanp" />
        </div>
      </div>

      <div className="bye">
        <p>{gen.note.closing.replace(/\.$/, "")}</p>
      </div>

      <div className="foot mono">
        <Link href={gen.href}>
          ← {gen.label} {gen.teamName} 페이지로
        </Link>
        <Link href="/services">크리에이터 목록</Link>
        <span>
          {gen.directorName} 디렉터 · {gen.noteDate}
        </span>
      </div>
    </main>
  );
}
