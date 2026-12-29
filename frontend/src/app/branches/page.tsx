import type { Metadata } from "next";
import { Suspense } from "react";
import Branches from "@/views/Branches";

export const metadata: Metadata = {
  alternates: {
    canonical: "/branches",
  },
};

export default function BranchesRoute() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-clinic-secondary" />}>
      <Branches />
    </Suspense>
  );
}
