import { castMeta } from "../../../data/seo";
import CharacterProfile from '../../../components/CharacterProfile';
export const metadata = castMeta("anchor");
export default function Page() { return <CharacterProfile slug="anchor" />; }
