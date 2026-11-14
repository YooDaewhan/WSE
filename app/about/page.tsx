import Image from "next/image";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Link from "next/link";
export default function About() {
  return (
    <div className="wse-site">
      <Header />
      <main id="main" className="section-shell brand-page">
        <span className="eyebrow">ABOUT WSE / WE START EVENING</span>
        <h1 className="brand-title">
          THE DAY ENDS.
          <br />
          <em>OUR STORY BEGINS.</em>
        </h1>
        <p className="brand-lead">
          누군가에게는 하루의 끝.
          <br />
          우리에게는 새로운 이야기의 시작.
          <br />
          WSE는 누군가의 별을 보며 걸어온 버추얼 크리에이터들이, 이제 다음
          사람의 별이 되어 더 나은 세상을 만들어 가는 곳입니다.
        </p>
        <Image
          width={1672}
          height={941}
          sizes="90vw"
          className="brand-image"
          src="/images/home-hero.webp"
          alt="따뜻한 햇살이 비치는 WSE의 방"
        />
        <div className="about-values">
          {[
            [
              "01 / NIGHT",
              "먼저, 어두웠던 밤.",
              "WSE의 모두에게는 힘들었던 때가 있었습니다. 어디로 가야 할지 몰라 멈춰 서 있던 밤. 그리고 지금 이 순간에도, 그런 밤을 지나고 있는 사람이 많다는 걸 압니다.",
            ],
            [
              "02 / STAR",
              "다음은, 올려다본 별.",
              "그 밤에 우리는 고개를 들었습니다. 밤하늘의 별처럼 빛나던 누군가가 있었고, 그 빛을 길잡이 삼아 한 걸음씩 나아갔습니다. 그렇게 걸어서, 꿈꾸던 자리에 닿았습니다.",
            ],
            [
              "03 / GUIDE",
              "그리고, 이제는 우리가.",
              "꿈을 이룬 지금, 이번에는 우리가 별이 되려 합니다. 다음에 올 누군가가 길을 잃지 않도록. WSE의 스트리머들은 그렇게 더 나은 세상을 만들겠다는 하나의 뜻으로 모였습니다.",
            ],
          ].map(([n, t, p]) => (
            <article key={n}>
              <span className="eyebrow">{n}</span>
              <h2>{t}</h2>
              <p>{p}</p>
            </article>
          ))}
        </div>
        <div className="about-links">
          <Link className="pill-button" href="/services">
            우리의 CAST 만나기<span>↗</span>
          </Link>
          <Link className="pill-button" href="/about/org">
            조직도 보기<span>↗</span>
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
