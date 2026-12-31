import type { MetadataRoute } from "next";
import { cast, generations } from "./data/cast";
import { news } from "./data/news";
import { SITE_URL } from "./data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/about", "/about/org", "/services", "/live", "/live/multiview", "/arena", "/news", "/shop", "/contact"];
  const recruiting = new Set(news.map((n) => n.group).filter(Boolean));
  const paths = new Set([
    ...pages,
    ...generations.map((g) => g.href),
    ...cast.map((m) => m.href),
    ...cast.filter((m) => recruiting.has(m.group)).map((m) => `${m.href}/recruit`),
  ]);
  return [
    ...[...paths].map((p) => ({ url: SITE_URL + p })),
    ...news.map((n) => ({
      url: `${SITE_URL}/news/${n.slug}`,
      ...(n.date && { lastModified: n.date.replaceAll(".", "-") }),
    })),
  ];
}
