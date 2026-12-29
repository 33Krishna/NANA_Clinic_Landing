import type { Metadata } from "next";
import Index from "@/views/Index";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return <Index />;
}
