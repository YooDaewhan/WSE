import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
export const metadata = { title: "라이브 멀티뷰", description: "WSE 버추얼 스트리머의 방송을 한 화면에서 함께 볼 수 있는 멀티뷰입니다." };
export default function Multiview() {
  return (
    <div className="wse-site">
      <Header />
      <main id="main" className="section-shell brand-page">
        <span className="eyebrow">LIVE / MULTIVIEW</span>
        <h1 className="brand-title">
          MULTI
          <br />
          <em>VIEW.</em>
        </h1>
        <p className="mb-8">멀티뷰는 준비 중입니다.</p>
        <Link className="pill-button" href="/live">
          라이브로 돌아가기<span>←</span>
        </Link>
      </main>
      <Footer />
    </div>
  );
}
