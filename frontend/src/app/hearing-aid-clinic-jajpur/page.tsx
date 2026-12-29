import type { Metadata } from "next";
import JajpurBranch from "@/views/JajpurBranch";

export const metadata: Metadata = {
  alternates: {
    canonical: "/hearing-aid-clinic-jajpur",
  },
};

export default function JajpurBranchRoute() {
  return <JajpurBranch />;
}
