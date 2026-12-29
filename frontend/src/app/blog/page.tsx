import type { Metadata } from "next";
import BlogList from "@/views/BlogList";

export const metadata: Metadata = {
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogListRoute() {
  return <BlogList />;
}
