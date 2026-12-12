import type { Metadata } from "next";
import { portfolioConfig } from "@/config/portfolio";

// Next.js replaces the whole openGraph and twitter objects when a page sets them,
// so every page builds them here to keep the share image, URL, and its own title.
export const shareImage = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: `${portfolioConfig.name} - ${portfolioConfig.headline}`,
};

const siteName = `${portfolioConfig.shortName} Portfolio`;

export function pageMetadata({
  title,
  description,
  path,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
}): Metadata {
  const shareTitle = `${title} - ${portfolioConfig.shortName}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type, locale: "en_US", siteName, url: path, title: shareTitle, description, images: [shareImage] },
    twitter: { card: "summary_large_image", title: shareTitle, description, images: [shareImage.url] },
  };
}
