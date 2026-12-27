import type { Metadata } from "next";
import { getSiteUrl, siteConfig } from "@/lib/site";

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = `${getSiteUrl()}${path}`;
  const fullTitle = title === siteConfig.name ? `${siteConfig.name} · AI-powered cash flow intelligence` : `${title} · ${siteConfig.name}`;

  return {
    title: title === siteConfig.name ? { absolute: fullTitle } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: siteConfig.name,
      type: "website",
      locale: "en_GB",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
