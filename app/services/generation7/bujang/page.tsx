import { castMeta } from "../../../data/seo";
import CharacterProfile from '../../../components/CharacterProfile';
export const metadata = castMeta("bujang");
export default function Page() { return <CharacterProfile slug="bujang" />; }
