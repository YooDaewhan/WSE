import { generationMeta } from "../../data/seo";
import CastDirectory from '../../components/CastDirectory';
export const metadata = generationMeta(10);
export default function Page() { return <CastDirectory group={10} />; }
