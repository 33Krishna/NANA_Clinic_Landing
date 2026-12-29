import type { Metadata } from "next";
import CuttackBranch from "@/views/CuttackBranch";

export const metadata: Metadata = {
  alternates: {
    canonical: "/hearing-aid-clinic-kataka",
  },
};

export default function KatakaBranchRoute() {
  return <CuttackBranch />;
}
