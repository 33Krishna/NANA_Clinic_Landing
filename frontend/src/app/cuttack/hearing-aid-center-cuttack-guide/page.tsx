import type { Metadata } from "next";
import BlogPost from "@/views/BlogPost";
import { blogs } from "@/data/blogs";

const FORCED_ID = "hearing-aid-center-cuttack-guide";

export function generateMetadata(): Metadata {
  const blog = blogs.find((b) => b.id === FORCED_ID);
  if (!blog) {
    return {};
  }
  return {
    title: blog.seoTitle || blog.title,
    description: blog.metaDescription || blog.excerpt,
    ...(blog.keywords ? { keywords: blog.keywords } : {}),
    alternates: {
      canonical: "/cuttack/hearing-aid-center-cuttack-guide",
    },
  };
}

export default function CuttackGuideRoute() {
  return <BlogPost forcedId={FORCED_ID} />;
}
