"use client";

import { useEffect, useState } from "react";

/* 시크릿 페이지 입장 안내 — 들어올 때마다 뜹니다. 스타일: app/secret-noir.css (.gate) */
export default function ConceptGate() {
  const [open, setOpen] = useState(true);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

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
          합격 후 함께 설정을 다시 다듬고, 이미지도 새로 그립니다.
        </p>
        <button type="button" onClick={() => setOpen(false)} autoFocus>
          확인하고 열람 →
        </button>
      </div>
    </div>
  );
}
