import type { Metadata } from "next";
import SubmitPage from "@/views/SubmitPage";

export const metadata: Metadata = {
  alternates: {
    canonical: "/submitPage",
  },
};

export default function SubmitRoute() {
  return <SubmitPage />;
}
