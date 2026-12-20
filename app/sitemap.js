import { loadPosts } from "@/utils/blog/posts";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.khoariodev.online";

export default function sitemap() {
  const pages = ["/", "/vi", "/links", "/blog"].map((path) => ({ url: `${siteUrl}${path === "/" ? "" : path}` }));
  // Drafts never go in the sitemap, even on preview deploys.
  const posts = loadPosts({ drafts: false }).map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    lastModified: post.date,
  }));
  return [...pages, ...posts];
}
