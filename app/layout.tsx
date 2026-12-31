import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "./wse.css";
import "./dark.css";
import Experience from "./components/Experience";
import { EMAIL, JOB_LINE, KEYWORDS, SITE_URL } from "./data/site";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "WSE — 버튜버 모집 · 버추얼 스트리머 스튜디오 | We Start Evening", template: "%s | WSE" },
  description: `서로 다른 세계에서 만나, 당신의 저녁을 함께하는 버추얼 크리에이터 WSE. 함께할 신인 버튜버를 모집합니다. ${JOB_LINE}`,
  keywords: KEYWORDS,
  verification: { google: "TPxgwnldz7AxLDbeiS8XFTKPWUw7ih4emVMIIPnKdXs" },
  alternates: { canonical: "./" },
  openGraph: { type: "website", siteName: "WSE", locale: "ko_KR", url: "./" },
  twitter: { card: "summary_large_image" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${SITE_URL}/#org`, name: "WSE", alternateName: "We Start Evening", url: SITE_URL, email: EMAIL },
    { "@type": "WebSite", name: "WSE", alternateName: "We Start Evening", url: SITE_URL, inLanguage: "ko", publisher: { "@id": `${SITE_URL}/#org` } },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        {/* 첫 페인트 전에 저장된 테마를 걸어 깜빡임 방지. 기본은 원래 베이지(light). */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("wse-theme")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}`,
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className={inter.className}>
        <Experience>{children}</Experience>
      </body>
    </html>
  );
}
