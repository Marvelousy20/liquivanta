import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";

const paths = [
  "",
  "/features",
  "/how-it-works",
  "/pricing",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
  "/get-started",
  "/request-access",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  return paths.map((path) => ({
    url: `${base}${path || "/"}`,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
