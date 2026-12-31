import { generationMeta } from "../../data/seo";
import CastDirectory from '../../components/CastDirectory';
export const metadata = generationMeta(8);
export default function Page() { return <CastDirectory group={8} />; }
