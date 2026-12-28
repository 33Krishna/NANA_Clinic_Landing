"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Clock,
  Map as MapIcon,
  ExternalLink,
  ArrowRight,
  X,
  Stethoscope,
} from "lucide-react";
import { branchesData, type BranchData } from "@/data/branches";

const BranchLocator = () => {
  const [activeMapBranchId, setActiveMapBranchId] = useState<
    BranchData["id"] | null
  >(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);

  const activeBranch = branchesData.find((b) => b.id === activeMapBranchId);

  const handleToggleMap = (branchId: BranchData["id"]) => {
    if (activeMapBranchId === branchId) {
      setActiveMapBranchId(null);
      return;
    }

    setActiveMapBranchId(branchId);
    setTimeout(() => {
      mapContainerRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }, 80);
  };

  return (
    <section
      id="branches"
      className="py-16 sm:py-20 bg-gradient-to-b from-clinic-secondary/70 via-clinic-muted/40 to-white border-t border-clinic-muted scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-block px-4 py-1.5 bg-clinic-muted text-clinic-primary rounded-full text-sm font-semibold mb-3">
              Visit Our Clinics
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-clinic-accent">
              Our Branches Across{" "}
              <span className="text-clinic-primary">Odisha</span>
            </h2>
            <p className="text-gray-600 mt-2 max-w-2xl">
              Choose your nearest NANA Speech &amp; Hearing Clinic in
              Bhubaneswar, Kataka, or Jajpur to call directly or view the
              embedded location map.
            </p>
          </div>

          <Link
            href="/branches"
            className="inline-flex items-center gap-2 self-start md:self-auto px-5 py-2.5 rounded-full bg-white border border-clinic-primary text-clinic-accent hover:bg-clinic-primary hover:text-white font-medium text-sm transition-all duration-300 shadow-sm"
          >
            <span>Explore Full Branch Details</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 3 Branch Options */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {branchesData.map((branch) => {
            const isMapOpen = activeMapBranchId === branch.id;

            return (
              <div
                key={branch.id}
                className={`bg-white rounded-2xl p-6 border transition-all duration-300 flex flex-col justify-between card-shadow ${
                  isMapOpen
                    ? "border-clinic-primary ring-2 ring-clinic-primary/25"
                    : "border-gray-200/80 hover:border-clinic-primary/60"
                }`}
              >
                <div>
                  {/* Title & Badge */}
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <span className="inline-block text-xs font-semibold uppercase tracking-wide text-clinic-primary bg-clinic-muted px-2.5 py-1 rounded-full mb-2">
                        {branch.badge}
                      </span>
                      <h3 className="text-xl font-bold text-clinic-accent">
                        {branch.city} Branch
                      </h3>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-clinic-muted flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-clinic-primary" />
                    </div>
                  </div>

                  {/* Details */}
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">
                    {branch.shortDescription}
                  </p>

                  {/* Key Services Preview */}
                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {branch.workHighlights.slice(0, 2).map((work) => (
                      <span
                        key={work.title}
                        className="inline-flex items-center gap-1 text-xs bg-clinic-secondary text-clinic-accent px-2.5 py-1 rounded-md border border-clinic-muted"
                      >
                        <Stethoscope className="w-3 h-3 text-clinic-primary flex-shrink-0" />
                        <span className="truncate max-w-[210px]">
                          {work.title}
                        </span>
                      </span>
                    ))}
                  </div>

                  {/* Address, Phone & Hours */}
                  <div className="space-y-2.5 text-sm text-gray-600 border-t border-gray-100 pt-4 mb-5">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-clinic-primary flex-shrink-0 mt-0.5" />
                      <span className="leading-snug">{branch.address}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Phone className="w-4 h-4 text-clinic-primary flex-shrink-0" />
                      <span className="font-medium text-clinic-accent">
                        {branch.phone}
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Clock className="w-4 h-4 text-clinic-primary flex-shrink-0" />
                      <span>{branch.hours}</span>
                    </div>
                  </div>
                </div>

                {/* Actions: Call Now + Map Button */}
                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-100">
                  <a
                    href={branch.telHref}
                    className="flex items-center justify-center gap-2 bg-clinic-primary hover:bg-clinic-accent text-white font-medium py-2.5 px-3 rounded-xl shadow-sm transition-all duration-300 text-sm"
                    aria-label={`Call ${branch.city} branch`}
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call Now</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleToggleMap(branch.id)}
                    className={`flex items-center justify-center gap-2 font-medium py-2.5 px-3 rounded-xl border transition-all duration-300 text-sm ${
                      isMapOpen
                        ? "bg-clinic-accent text-white border-clinic-accent"
                        : "bg-clinic-secondary hover:bg-clinic-muted text-clinic-accent border-clinic-primary/40"
                    }`}
                    aria-expanded={isMapOpen}
                    aria-label={`${isMapOpen ? "Hide" : "Show"} map for ${
                      branch.city
                    } branch`}
                  >
                    <MapIcon className="w-4 h-4" />
                    <span>{isMapOpen ? "Hide Map" : "View Map"}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Embedded Interactive Map Panel */}
        {activeBranch && (
          <div
            ref={mapContainerRef}
            className="mt-8 bg-white rounded-2xl border border-clinic-primary/40 shadow-lg overflow-hidden animate-fade-in"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 py-4 bg-clinic-secondary border-b border-clinic-muted">
              <div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-clinic-primary" />
                  <h3 className="text-lg font-bold text-clinic-accent">
                    {activeBranch.name}
                  </h3>
                </div>
                <p className="text-sm text-gray-600 mt-0.5">
                  {activeBranch.address}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {branchesData.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setActiveMapBranchId(b.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                      b.id === activeBranch.id
                        ? "bg-clinic-primary text-white"
                        : "bg-white text-clinic-accent border border-gray-200 hover:bg-clinic-muted"
                    }`}
                  >
                    {b.city}
                  </button>
                ))}

                <a
                  href={activeBranch.mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-clinic-accent text-white hover:bg-clinic-dark transition-colors"
                >
                  <span>Directions</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  type="button"
                  onClick={() => setActiveMapBranchId(null)}
                  className="p-1.5 rounded-full text-gray-500 hover:text-clinic-accent hover:bg-white transition-colors"
                  aria-label="Close embedded map"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="w-full h-[380px] sm:h-[420px] bg-gray-100">
              <iframe
                key={activeBranch.id}
                title={`Google Map for ${activeBranch.name}`}
                src={activeBranch.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{
                  border: 0,
                  width: "100%",
                  height: "100%",
                  display: "block",
                }}
                className="w-full h-full min-h-[380px] sm:min-h-[420px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default BranchLocator;
