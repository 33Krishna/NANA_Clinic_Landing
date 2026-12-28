import { Suspense } from "react";
import Branches from "@/views/Branches";

export default function BranchesRoute() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-clinic-secondary" />}>
      <Branches />
    </Suspense>
  );
}
