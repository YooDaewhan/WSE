import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
export const metadata = { title: "라이브", description: "WSE 버추얼 스트리머의 라이브 방송을 만나보세요." };
export default function Live() {
  return (
    <div className="wse-site">
      <Header />
      <main id="main" className="section-shell brand-page">
        <span className="eyebrow">LIVE / ON AIR</span>
        <h1 className="brand-title">
          WSE
          <br />
          <em>LIVE.</em>
        </h1>
        <p className="mb-8">라이브 방송 목록은 준비 중입니다.</p>
        <Link className="pill-button" href="/live/multiview">
          멀티뷰<span>↗</span>
        </Link>
      </main>
      <Footer />
    </div>
  );
}
