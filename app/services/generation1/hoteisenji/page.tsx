import { castMeta } from "../../../data/seo";
import CharacterProfile from '../../../components/CharacterProfile';
export const metadata = castMeta("hoteisenji");
export default function Page() { return <CharacterProfile slug="hoteisenji" />; }
