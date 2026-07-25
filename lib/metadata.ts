import { siteConfig } from "@/site.config";
import type { Metadata } from "next";

interface ContentMetadataOptions {
  title: string;
  description: string;
  slug: string;
  basePath: "posts" | "pages";
  type?: "article" | "website";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
}

export function generateContentMetadata({
  title,
  description,
  slug,
  basePath,
  type = "article",
  publishedTime,
  modifiedTime,
  authors,
}: ContentMetadataOptions): Metadata {
  const ogUrl = new URL(`${siteConfig.site_domain}/api/og`);
  ogUrl.searchParams.append("title", title);
  ogUrl.searchParams.append("description", description);

  const canonical = `/${basePath}/${slug}`;
  const cleanDescription = description
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .slice(0, 160);

  return {
    title,
    description: cleanDescription,
    alternates: { canonical },
    openGraph: {
      title,
      description: cleanDescription,
      type,
      url: `${siteConfig.site_domain}/${basePath}/${slug}`,
      ...(type === "article" ? { publishedTime, modifiedTime, authors } : {}),
      images: [
        {
          url: ogUrl.toString(),
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: cleanDescription,
      images: [ogUrl.toString()],
    },
  };
}

export function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, "").trim();
}

export function truncateHtml(html: string, maxWords: number): string {
  const text = html.replace(/<[^>]*>/g, "").trim();
  const words = text.split(/\s+/);
  if (words.length <= maxWords) return text;
  return words.slice(0, maxWords).join(" ") + "...";
}
