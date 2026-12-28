import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogPost from "@/views/BlogPost";
import { blogs } from "@/data/blogs";

function findBlog(slug: string) {
  return blogs.find((b) => b.id === slug || b.aliases?.includes(slug));
}

export async function generateStaticParams() {
  const params: { id: string }[] = [];
  for (const blog of blogs) {
    params.push({ id: blog.id });
    if (blog.aliases) {
      for (const alias of blog.aliases) {
        params.push({ id: alias });
      }
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const blog = findBlog(id);
  if (!blog) {
    return { title: "Article Not Found | NANA Speech & Hearing Clinic" };
  }
  return {
    title: blog.seoTitle || blog.title,
    description: blog.metaDescription || blog.excerpt,
    ...(blog.keywords ? { keywords: blog.keywords } : {}),
  };
}

export default async function BlogPostRoute({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const blog = findBlog(id);
  if (!blog) {
    notFound();
  }
  return <BlogPost forcedId={id} />;
}
