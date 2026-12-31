import { projects, site } from "@/lib/data";
export default function sitemap() { return [site.url, ...projects.map(p => `${site.url}/projects/${p.slug}`)].map(url => ({ url })); }
