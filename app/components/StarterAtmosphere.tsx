import type { CSSProperties } from "react";
import styles from "./StarterAtmosphere.module.css";

function Motif({ slug, index }: { slug: string; index: number }) {
  if (slug === "igniter") return <i className={styles.ember} />;
  if (slug === "navigator") {
    return index % 3 === 0 ? (
      <svg className={styles.wind} viewBox="0 0 180 36" fill="none" stroke="currentColor" strokeLinecap="round">
        <path d="M1 29C58 31 82 3 118 5S151 30 131 24C113 17 151 9 179 14" />
        <path d="M38 35Q73 31 96 19" strokeDasharray="12 5 2 5" />
      </svg>
    ) : (
      <svg className={styles.leaf} viewBox="0 0 24 16" fill="currentColor">
        <path d="M1 14Q3 1 14 3L23 1Q19 17 3 14L16 6Z" />
      </svg>
    );
  }
  if (index % 5 === 0) return (
    <svg className={styles.note} viewBox="0 0 20 22" fill="currentColor">
      <path d="M5 5L18 1V15H16V6L7 9V18H5Z" />
      <ellipse cx="3.6" cy="18" rx="3.5" ry="2.7" />
      <ellipse cx="14.6" cy="15" rx="3.5" ry="2.7" />
    </svg>
  );
  return <i className={index % 2 ? styles.dust : styles.glint} />;
}

// Deterministic offsets keep server and browser renders identical.
function particles(slug: string, burst: boolean) {
  const windy = slug === "navigator";
  const count = burst ? 9 : windy ? 12 : 24;
  return Array.from({ length: count }, (_, i) => {
    const x = (i * 37 + 4) % 100;
    const y = (i * 61 + 15) % 100;
    const style = {
      left: burst ? `${4 + x * .49}%` : `${x}%`,
      top: burst ? `${35 + y * .42}%` : `${y}%`,
      "--delay": burst ? `${(i % 4) * 65}ms` : `-${(i * 1.73) % 9}s`,
      "--time": burst ? "1.25s" : `${6 + i % 6}s`,
      "--dx": windy ? "clamp(130px, 24vw, 360px)" : `${x - 50}px`,
      "--dy": windy ? `${y - 65}px` : `-${85 + y}px`,
      "--tilt": `${x - 50}deg`,
      "--size": .72 + (i % 5) * .13,
    } as CSSProperties;
    return <span key={i} style={style}><Motif slug={slug} index={i} /></span>;
  });
}

export default function StarterAtmosphere({ slug, moment }: { slug: string; moment: number }) {
  return (
    <div className={styles.field} aria-hidden="true">
      {particles(slug, false)}
      {moment > 0 && <div key={moment} className={styles.burst}>{particles(slug, true)}</div>}
    </div>
  );
}
