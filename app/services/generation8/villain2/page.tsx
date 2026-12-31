import { castMeta } from "../../../data/seo";
import CharacterProfile from '../../../components/CharacterProfile';
export const metadata = castMeta("villain2");
export default function Page() { return <CharacterProfile slug="villain2" />; }
