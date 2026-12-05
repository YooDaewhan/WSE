"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { memos, defaultMemos, noMemo } from "../data/memos";

/* 시크릿 페이지 입장 안내 — 들어올 때마다 뜹니다. 스타일: app/secret-noir.css (.gate)
   안내를 닫으면 매니저 메모(app/data/memos.ts)가 뜹니다. 스타일: .memo */
export default function ConceptGate() {
  const slug = usePathname().split("/").at(-2) ?? "";
  const list = noMemo.includes(slug) ? [] : (memos[slug] ?? defaultMemos);
  const [open, setOpen] = useState(true);
  const [memoOpen, setMemoOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    if (!memoOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMemoOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [memoOpen]);

  if (memoOpen)
    return (
      <div className="memo-layer" onClick={() => setMemoOpen(false)}>
        <div className="memo" role="dialog" aria-label="매니저 메모" onClick={(e) => e.stopPropagation()}>
          <div className="memo-head">
            <small className="mono">MEMO</small>
            <button type="button" onClick={() => setMemoOpen(false)} autoFocus>
              닫기
            </button>
          </div>
          <ul>
            {list.map((m, i) => (
              <li key={i}>
                <p>{m.text}</p>
                <cite>-{m.from}-</cite>
                {m.replies?.map((r, j) => (
                  <div className="reply" key={j}>
                    <p>↳ {r.text}</p>
                    <cite>-{r.from}-</cite>
                  </div>
                ))}
              </li>
            ))}
          </ul>
        </div>
      </div>
    );

  if (!open) return null;

  return (
    <div className="gate" role="dialog" aria-modal="true" aria-labelledby="gate-msg">
      <div className="gate-box">
        <small className="mono">
          <i />
          BEFORE YOU READ
        </small>
        <p id="gate-msg">
          지금 보시는 이야기와 이미지는 모두 콘셉트입니다.
          <br />
          배역이 정해지면 함께 설정을 다시 다듬고, 이미지도 새로 만듭니다.
        </p>
        <button
          type="button"
          onClick={() => {
            setOpen(false);
            setMemoOpen(list.length > 0);
          }}
          autoFocus
        >
          확인하고 열람 →
        </button>
      </div>
    </div>
  );
}
