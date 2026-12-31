import type { MetadataRoute } from "next";
import { SITE_URL } from "./data/site";

/* 시크릿 페이지 등은 next.config.js 의 X-Robots-Tag 로 검색 제외 (여기서 막으면 noindex 를 못 읽음) */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE_URL}/sitemap.xml` };
}
