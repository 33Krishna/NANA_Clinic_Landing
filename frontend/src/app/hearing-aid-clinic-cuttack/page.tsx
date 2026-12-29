import type { Metadata } from "next";
import CuttackBranch from "@/views/CuttackBranch";

export const metadata: Metadata = {
  alternates: {
    canonical: "/hearing-aid-clinic-cuttack",
  },
};

export default function CuttackBranchRoute() {
  return <CuttackBranch />;
}
