import { cacheLife } from "next/cache";
import { services, works } from "@/lib/data";
import { siteUrl } from "@/lib/seo";

export default async function sitemap() {
  "use cache";
  cacheLife("max");

  const lastModified = new Date();

  const staticRoutes = [
    { path: "", priority: 1, changeFrequency: "weekly" },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" },
    { path: "/realisations", priority: 0.9, changeFrequency: "weekly" },
    { path: "/agence", priority: 0.7, changeFrequency: "monthly" },
    { path: "/tarifs", priority: 0.8, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.7, changeFrequency: "yearly" },
    { path: "/mentions-legales", priority: 0.3, changeFrequency: "yearly" },
  ];

  const serviceRoutes = services.map((service) => ({
    path: `/services/${service.slug}`,
    priority: 0.8,
    changeFrequency: "monthly",
  }));

  const workRoutes = works.map((work) => ({
    path: `/realisations/${work.slug}`,
    priority: 0.6,
    changeFrequency: "monthly",
  }));

  return [...staticRoutes, ...serviceRoutes, ...workRoutes].map((route) => ({
    url: `${siteUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
