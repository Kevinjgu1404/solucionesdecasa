import { getCollection } from "astro:content";
import { articleHref, categoryKeys } from "../data";

const staticPages = [
  "",
  "/sobre-nosotros",
  "/contacto",
  "/aviso-legal",
  "/privacidad",
  "/cookies",
];

export async function GET({ site }: { site: URL | undefined }) {
  const base = site ?? new URL(import.meta.env.SITE_URL || "https://solucionesdecasa.vercel.app");
  const articles = await getCollection("articles");
  const urls = [
    ...staticPages,
    ...categoryKeys.map((category) => `/${category}`),
    ...articles.map((article) => articleHref(article.id, article.data.category)),
  ];
  const latestDate = articles.reduce(
    (latest, article) => article.data.date > latest ? article.data.date : latest,
    new Date("2026-01-01"),
  );
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((path) => `  <url>
    <loc>${new URL(path || "/", base).href}</loc>
    <lastmod>${latestDate.toISOString().slice(0, 10)}</lastmod>
  </url>`).join("\n")}
</urlset>
`;
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
