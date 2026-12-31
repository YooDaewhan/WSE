import Header from "../components/Header";
import Footer from "../components/Footer";
import ArenaCards from "./ArenaCards";
import ContentRequest from "../components/ContentRequest";
export const metadata = { title: "아레나 · 아침 회의", description: "이번 주에는 어떤 콘텐츠를 할까? WSE 멤버들이 모여 이야기하는 아침 회의를 만나보세요." };
export default function Arena() {
  return (
    <div className="wse-site">
      <Header />
      <main id="main" className="section-shell brand-page">
        <div className="flex items-center justify-between gap-4">
          <span className="eyebrow">ARENA / MORNING MEETING</span>
          <ContentRequest />
        </div>
        <h1 className="brand-title mb-16">
          WSE
          <br />
          <em>ARENA.</em>
        </h1>
        <ArenaCards />
      </main>
      <Footer />
    </div>
  );
}
