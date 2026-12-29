import type { Metadata } from "next";
import BhubaneswarBranch from "@/views/BhubaneswarBranch";

export const metadata: Metadata = {
  alternates: {
    canonical: "/hearing-aid-clinic-bhubaneswar",
  },
};

export default function BhubaneswarBranchRoute() {
  return <BhubaneswarBranch />;
}
