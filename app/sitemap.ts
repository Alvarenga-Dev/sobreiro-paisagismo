import type { MetadataRoute } from "next";
import { publishedPortfolioProjects } from "./_content/portfolioCatalog";
import { getSiteOrigin } from "./_seo/siteOrigin";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = await getSiteOrigin();
  const paths = [
    "/",
    "/sobre",
    "/projetos",
    ...publishedPortfolioProjects.map((project) => `/projetos/${encodeURIComponent(project.id)}`),
  ];

  return paths.map((pathname) => ({
    url: new URL(pathname, origin).toString(),
  }));
}
