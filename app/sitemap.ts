import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/seo";
import { getAllCourses } from "@/data/courses";
import { GALLERY_PUBLISHED } from "@/data/gallery";
import { WORK_READY } from "@/data/work";

// No `lastModified`: the pages have no tracked edit date, and stamping every URL with the
// build time would tell crawlers everything changed on every deploy.
export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/courses",
    "/why-kala",
    // Listed once its first chapter of photographs exists; until then the page is noindex.
    ...(WORK_READY ? ["/the-work"] : []),
    // Only once publication permission is confirmed. A development-only preview is never
    // listed — it does not exist in the deployed build.
    ...(GALLERY_PUBLISHED ? ["/gallery"] : []),
    "/about",
    "/contact",
  ].map((path) => ({ url: `${siteUrl}${path}` }));

  const courseRoutes: MetadataRoute.Sitemap = getAllCourses().map((course) => ({
    url: `${siteUrl}/courses/${course.slug}`,
  }));

  return [...staticRoutes, ...courseRoutes];
}
