export function GET({ site }: { site: URL | undefined }) {
  const base = site ?? new URL(import.meta.env.SITE_URL || "https://solucionesdecasa.vercel.app");
  return new Response(`User-agent: *
Allow: /

Sitemap: ${new URL("/sitemap.xml", base)}
`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
