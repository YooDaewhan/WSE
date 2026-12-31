import { generationMeta } from "../../data/seo";
import HeroesChapter from '../../components/HeroesChapter';
export const metadata = generationMeta(3);
export default function Page() { return <HeroesChapter />; }
