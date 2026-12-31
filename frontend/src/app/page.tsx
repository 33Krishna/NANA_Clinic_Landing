import type { Metadata } from "next";
import Index from "@/views/Index";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
  verification: {
    other: {
      "msvalidate.01": "0EA76F08B596C36B2B73E5ECA5B03F8F",
    },
  },
};

export default function HomePage() {
  return <Index />;
}
