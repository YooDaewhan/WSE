import { castMeta } from "../../../data/seo";
import CharacterProfile from '../../../components/CharacterProfile';
export const metadata = castMeta("lucy");
export default function Page() { return <CharacterProfile slug="lucy" />; }
