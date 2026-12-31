import { recruitMeta } from "../../../../data/seo";
import CastRecruit from "../../../../components/CastRecruit";
export const metadata = recruitMeta("celebrator");
export default function Page() { return <CastRecruit slug="celebrator" />; }
