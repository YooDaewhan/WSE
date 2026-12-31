import Header from "../components/Header";
import Footer from "../components/Footer";
import NewsBoard from "../components/NewsBoard";
export const metadata = { title: "소식 · 버튜버 모집 공고", description: "버튜버 모집, 영상 편집자, 썸네일러, 일러스트레이터 모집 공고와 WSE의 공지, 굿즈 소식을 확인하세요." };
export default function NewsPage() {
  return <div className="wse-site"><Header /><main id="main" className="updates-page section-shell"><span className="eyebrow">WSE / NEWS & NOTICE</span><h1>우리의 <em>다음 소식.</em></h1><p className="updates-intro">놓치지 않았으면 하는 이야기들을 이곳에 모았습니다.</p><NewsBoard /></main><Footer /></div>;
}
