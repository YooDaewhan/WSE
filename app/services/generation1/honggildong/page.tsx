import { castMeta } from "../../../data/seo";
import CharacterProfile from '../../../components/CharacterProfile';
export const metadata = castMeta("honggildong");
export default function Page() { return <CharacterProfile slug="honggildong" />; }
