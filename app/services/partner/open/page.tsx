import { castMeta } from "../../../data/seo";
import CharacterProfile from '../../../components/CharacterProfile';
export const metadata = castMeta("partner-open");
export default function Page() { return <CharacterProfile slug="partner-open" />; }
