import { MetadataRoute } from "next";
import { getAllPages, getAllPostsForSitemap } from "@/lib/wordpress";
import { siteConfig } from "@/site.config";
import { products } from "@/lib/catalogue-data";
import { productTopics } from "@/lib/product-topics";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, pages] = await Promise.all([getAllPostsForSitemap(), getAllPages()]);

  const staticUrls: MetadataRoute.Sitemap = [
    {
      url: `${siteConfig.site_domain}`,
      changeFrequency: "yearly",
      priority: 1,
    },
    {
      url: `${siteConfig.site_domain}/posts`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.site_domain}/products`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteConfig.site_domain}/about`,
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${siteConfig.site_domain}/contact`,
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${siteConfig.site_domain}/quality-and-certifications`,
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${siteConfig.site_domain}/editorial-policy`,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${siteConfig.site_domain}/tools/service-cart-selector`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.site_domain}/authors/sf6-relations-technical-team`,
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];

  const postUrls: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${siteConfig.site_domain}/posts/${post.slug}`,
    lastModified: new Date(post.modified),
    changeFrequency: "weekly",
    priority: 0.5,
  }));

  const pageUrls: MetadataRoute.Sitemap = pages.map((page) => ({
    url: `${siteConfig.site_domain}/pages/${page.slug}`,
    lastModified: new Date(page.modified),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const productUrls: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${siteConfig.site_domain}/products/${product.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const topicUrls: MetadataRoute.Sitemap = productTopics.map((topic) => ({
    url: `${siteConfig.site_domain}/solutions/${topic.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticUrls, ...topicUrls, ...productUrls, ...pageUrls, ...postUrls];
}
