import type { Metadata } from "next";
import HearingAidTrial from "@/views/HearingAidTrial";

export const metadata: Metadata = {
  alternates: {
    canonical: "/hearingAidTrial",
  },
};

export default function HearingAidTrialRoute() {
  return <HearingAidTrial />;
}
