"use client";

import React, { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ActionButtons from "@/components/ActionButtons";
import BranchDetailCard from "@/components/BranchDetailCard";
import { branchesData } from "@/data/branches";

const BhubaneswarBranch = () => {
  const bhubaneswarBranch = branchesData.find(
    (branch) => branch.id === "bhubaneswar"
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  if (!bhubaneswarBranch) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-clinic-secondary/50 to-clinic-secondary flex flex-col">
      <Navbar />

      {/* Dedicated Hero Section (Picture Left, H1 & Description Right) */}
      <section className="pt-28 sm:pt-36 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Side: Framed & Tilted Clinic Photo */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[420px] py-6 px-4 sm:px-6">
                {/* Colored Vertical Accent Block Behind Image */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 left-2 sm:left-4 w-[58%] bg-clinic-primary rounded-2xl shadow-md"
                />

                {/* Tilted Foreground Clinical Image */}
                <div className="relative z-10 overflow-hidden rounded-2xl shadow-2xl border-4 border-white -rotate-3 transition-transform duration-500 hover:rotate-0">
                  <img
                    src={bhubaneswarBranch.heroImage}
                    alt={bhubaneswarBranch.heroImageAlt}
                    className="w-full aspect-[4/4.2] object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Right Side: H1 & Client Description */}
            <div className="lg:col-span-7 space-y-5">
              <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-tight tracking-tight">
                <span className="text-clinic-primary">
                  NANA Speech &amp; Hearing Clinic
                </span>{" "}
                <span className="text-clinic-accent">
                  – Best Hearing Aid Clinic in Bhubaneswar
                </span>
              </h1>

              <div className="space-y-4 text-gray-600 text-base sm:text-[17px] leading-relaxed">
                <p>
                  <strong className="font-semibold text-clinic-accent">
                    NANA Speech &amp; Hearing Clinic
                  </strong>{" "}
                  is an expert{" "}
                  <strong className="font-semibold text-clinic-accent">
                    hearing aid clinic in Bhubaneswar
                  </strong>
                  , audiology center, and speech &amp; voice therapy clinic
                  located in{" "}
                  <strong className="font-semibold text-clinic-accent">
                    Saheed Nagar
                  </strong>{" "}
                  (1st Floor, 772, in front of Maharshi College, Saheed Nagar,
                  Bhubaneswar, Odisha 751007), led by{" "}
                  <strong className="font-semibold text-clinic-accent">
                    Dr. Prateek Nayak
                  </strong>{" "}
                  (Head Audiologist &amp; Speech Specialist).
                </p>

                <p>
                  Since 2018, we have offered{" "}
                  <strong className="font-semibold text-clinic-accent">
                    Pure Tone Audiometry (PTA), Tympanometry (impedance) and
                    newborn hearing screenings
                  </strong>{" "}
                  alongside{" "}
                  <strong className="font-semibold text-clinic-accent">
                    digital hearing aid, rechargeable hearing aid, Bluetooth hearing aid, and invisible (CIC/IIC,
                    RIC, BTE) hearing aid trials and fittings
                  </strong>
                  . We also provide hearing aid repair, fine-tuning, ear wax
                  removal, tinnitus management, child speech therapy,
                  adult voice therapy &amp; occupational therapy.
                </p>

                <p>
                  <strong className="font-semibold text-clinic-accent">
                    Home visits and free hearing aid trial
                  </strong>{" "}
                  are available across{" "}
                  <strong className="font-semibold text-clinic-accent">
                    Saheed Nagar, Bhubaneswar
                  </strong>
                  , proudly serving Odisha across Bhubaneswar, Cuttack, and
                  Jajpur. For appointment booking, call{" "}
                  <a
                    href={bhubaneswarBranch.telHref}
                    className="font-semibold text-clinic-primary hover:text-clinic-accent underline underline-offset-4"
                  >
                    +91 720 545 4269
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Clinic Branches Card Section (Bhubaneswar) */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-clinic-secondary/70 border-t border-clinic-muted flex-grow">
        <div className="max-w-7xl mx-auto">
          <BranchDetailCard branch={bhubaneswarBranch} />
        </div>
      </section>

      <Footer />
      <ActionButtons />
    </div>
  );
};

export default BhubaneswarBranch;
