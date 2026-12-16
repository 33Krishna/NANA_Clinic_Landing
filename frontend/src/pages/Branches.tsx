import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ActionButtons from "@/components/ActionButtons";
import {
  MapPin,
  Phone,
  Clock,
  Mail,
  Stethoscope,
  CheckCircle2,
  ExternalLink,
  Navigation,
  UserCheck,
  Building2,
  CalendarCheck,
  Map as MapIcon,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { branchesData, type BranchData } from "@/data/branches";

type BranchFilter = "all" | BranchData["id"];

const Branches = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialParam = searchParams.get("branch");
  const validFilter: BranchFilter =
    initialParam === "bhubaneswar" ||
    initialParam === "cuttack" ||
    initialParam === "jajpur"
      ? initialParam
      : "all";

  const [selectedFilter, setSelectedFilter] =
    useState<BranchFilter>(validFilter);
  const [visibleMaps, setVisibleMaps] = useState<Record<string, boolean>>({
    bhubaneswar: true,
    cuttack: true,
    jajpur: true,
  });

  useEffect(() => {
    const param = searchParams.get("branch");
    if (param === "bhubaneswar" || param === "cuttack" || param === "jajpur") {
      setSelectedFilter(param);
      setVisibleMaps((prev) => ({ ...prev, [param]: true }));
    } else if (!param) {
      setSelectedFilter("all");
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [searchParams]);

  const handleFilterChange = (filter: BranchFilter) => {
    setSelectedFilter(filter);
    if (filter === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ branch: filter });
      setVisibleMaps((prev) => ({ ...prev, [filter]: true }));
    }
  };

  const toggleBranchMap = (branchId: BranchData["id"]) => {
    setVisibleMaps((prev) => ({
      ...prev,
      [branchId]: !prev[branchId],
    }));
  };

  const displayedBranches =
    selectedFilter === "all"
      ? branchesData
      : branchesData.filter((b) => b.id === selectedFilter);

  return (
    <div className="min-h-screen bg-gradient-to-b from-clinic-secondary via-white to-clinic-secondary flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 bg-clinic-muted/40 border-b border-clinic-muted">
        <div className="max-w-7xl mx-auto text-center">
          <span className="inline-block px-4 py-1.5 bg-clinic-muted text-clinic-primary rounded-full text-sm font-semibold mb-4 animate-fade-in">
            Odisha Clinic Network
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-clinic-accent mb-4">
            Our Clinic <span className="text-clinic-primary">Branches</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Explore our hearing, speech, and ear healthcare centers across{" "}
            <span className="font-semibold text-clinic-accent">
              Bhubaneswar, Cuttack, and Jajpur
            </span>
            . Find exact branch locations, phone numbers, clinical work carried
            out at each facility, and interactive embedded maps.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            <button
              type="button"
              onClick={() => handleFilterChange("all")}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                selectedFilter === "all"
                  ? "bg-clinic-primary text-white shadow-md"
                  : "bg-white text-clinic-accent border border-gray-200 hover:bg-clinic-muted"
              }`}
            >
              All Branches (3)
            </button>
            {branchesData.map((branch) => (
              <button
                key={branch.id}
                type="button"
                onClick={() => handleFilterChange(branch.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 flex items-center gap-2 ${
                  selectedFilter === branch.id
                    ? "bg-clinic-primary text-white shadow-md"
                    : "bg-white text-clinic-accent border border-gray-200 hover:bg-clinic-muted"
                }`}
              >
                <MapPin className="w-4 h-4" />
                <span>{branch.city}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Location Overview Strip ("Which branch is located where") */}
      <section className="py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm p-6">
            <div className="flex items-center gap-2 mb-4">
              <Navigation className="w-5 h-5 text-clinic-primary" />
              <h2 className="text-lg font-bold text-clinic-accent">
                Quick Directory: Which Branch Is Located Where
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {branchesData.map((branch) => (
                <button
                  key={branch.id}
                  type="button"
                  onClick={() => handleFilterChange(branch.id)}
                  className={`text-left p-4 rounded-xl border transition-all duration-200 ${
                    selectedFilter === branch.id
                      ? "bg-clinic-muted/60 border-clinic-primary"
                      : "bg-clinic-secondary/60 border-gray-200/70 hover:border-clinic-primary/50"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-clinic-accent text-base">
                      {branch.city}
                    </span>
                    <span className="text-xs font-medium text-clinic-primary">
                      {branch.badge}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-gray-700 mb-1">
                    Landmark: {branch.landmark}
                  </p>
                  <p className="text-xs text-gray-500">
                    Serves: {branch.regionServed}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Branch Cards + Embedded Maps */}
      <main className="flex-grow px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-7xl mx-auto space-y-10">
          {displayedBranches.map((branch) => {
            const isMapVisible = visibleMaps[branch.id] ?? true;

            return (
              <article
                key={branch.id}
                id={branch.id}
                className="bg-white rounded-3xl border border-gray-200/80 card-shadow overflow-hidden scroll-mt-28"
              >
                {/* Top Branch Banner */}
                <div className="bg-gradient-to-r from-clinic-accent to-[#234d6d] text-white px-6 sm:px-8 py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-2">
                      <span className="px-3 py-1 rounded-full bg-clinic-primary/25 text-clinic-muted text-xs font-semibold border border-clinic-primary/40">
                        {branch.badge}
                      </span>
                      <span className="text-xs text-gray-200 flex items-center gap-1">
                        <Building2 className="w-3.5 h-3.5 text-clinic-primary" />
                        Covers {branch.regionServed}
                      </span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-white">
                      {branch.name}
                    </h2>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={branch.telHref}
                      className="inline-flex items-center gap-2 bg-clinic-primary hover:bg-white hover:text-clinic-accent text-white font-semibold px-5 py-2.5 rounded-xl transition-all duration-300 text-sm shadow-sm"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Call Now ({branch.phone})</span>
                    </a>
                    <a
                      href={branch.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white font-semibold px-4 py-2.5 rounded-xl transition-all duration-300 text-sm shadow-sm"
                    >
                      <FaWhatsapp className="w-4 h-4" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>

                {/* Body Grid */}
                <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
                  {/* Left: Location, Contact & Work Done */}
                  <div className="lg:col-span-7 space-y-6">
                    {/* Address & Contact Info Box */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-clinic-secondary rounded-2xl p-5 border border-clinic-muted">
                      <div className="space-y-3">
                        <div className="flex items-start gap-3">
                          <MapPin className="w-5 h-5 text-clinic-primary flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                              Branch Address
                            </p>
                            <p className="text-sm font-medium text-clinic-accent mt-0.5 leading-relaxed">
                              {branch.address}
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                              Landmark: {branch.landmark}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <UserCheck className="w-5 h-5 text-clinic-primary flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                              Clinical Lead
                            </p>
                            <p className="text-sm font-medium text-clinic-accent mt-0.5">
                              {branch.leadSpecialist}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="flex items-start gap-3">
                          <Phone className="w-5 h-5 text-clinic-primary flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                              Phone Number
                            </p>
                            <a
                              href={branch.telHref}
                              className="text-sm font-semibold text-clinic-primary hover:text-clinic-accent mt-0.5 inline-block"
                            >
                              {branch.phone}
                            </a>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <Mail className="w-5 h-5 text-clinic-primary flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                              Email
                            </p>
                            <a
                              href={`mailto:${branch.email}`}
                              className="text-sm text-clinic-accent hover:text-clinic-primary break-all"
                            >
                              {branch.email}
                            </a>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <Clock className="w-5 h-5 text-clinic-primary flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                              Clinic Hours
                            </p>
                            <p className="text-sm text-gray-700">
                              {branch.hours}
                            </p>
                            <p className="text-xs text-gray-500">
                              {branch.weekendHours}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Work Done at This Location */}
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Stethoscope className="w-5 h-5 text-clinic-primary" />
                        <h3 className="text-xl font-bold text-clinic-accent">
                          Work &amp; Clinical Care Done at {branch.city}
                        </h3>
                      </div>
                      <p className="text-gray-600 text-sm leading-relaxed mb-4">
                        {branch.workSummary}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        {branch.workHighlights.map((work) => (
                          <div
                            key={work.title}
                            className="p-4 rounded-xl bg-white border border-gray-200/90 hover:border-clinic-primary/50 transition-colors"
                          >
                            <h4 className="text-sm font-bold text-clinic-accent mb-1 flex items-center gap-1.5">
                              <CheckCircle2 className="w-4 h-4 text-clinic-primary flex-shrink-0" />
                              <span>{work.title}</span>
                            </h4>
                            <p className="text-xs text-gray-600 leading-relaxed pl-6">
                              {work.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Facilities & CTA */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-gray-100">
                      <div className="flex flex-wrap gap-2">
                        {branch.facilities.map((facility) => (
                          <span
                            key={facility}
                            className="text-xs font-medium bg-clinic-muted text-clinic-accent px-3 py-1 rounded-full"
                          >
                            {facility}
                          </span>
                        ))}
                      </div>

                      <Link
                        to="/#appointment"
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-clinic-accent hover:bg-clinic-primary text-white text-sm font-semibold transition-colors flex-shrink-0"
                      >
                        <CalendarCheck className="w-4 h-4" />
                        <span>Book Visit</span>
                      </Link>
                    </div>
                  </div>

                  {/* Right: Embedded Map */}
                  <div className="lg:col-span-5 flex flex-col">
                    <div className="bg-clinic-secondary rounded-2xl border border-clinic-muted overflow-hidden flex flex-col h-full">
                      <div className="px-4 py-3 border-b border-clinic-muted flex items-center justify-between gap-2 bg-white">
                        <div className="flex items-center gap-2">
                          <MapIcon className="w-4 h-4 text-clinic-primary" />
                          <span className="text-sm font-bold text-clinic-accent">
                            {branch.city} Branch Map
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => toggleBranchMap(branch.id)}
                            className="text-xs font-medium px-2.5 py-1 rounded-md bg-clinic-muted text-clinic-accent hover:bg-clinic-primary hover:text-white transition-colors"
                          >
                            {isMapVisible ? "Hide Map" : "Embed Map"}
                          </button>
                          <a
                            href={branch.mapDirectionsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-clinic-primary hover:text-clinic-accent"
                          >
                            <span>Directions</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>

                      {isMapVisible ? (
                        <div className="flex-grow min-h-[300px] lg:min-h-[380px] bg-gray-100">
                          <iframe
                            title={`Embedded Google Map for ${branch.name}`}
                            src={branch.mapEmbedUrl}
                            className="w-full h-full min-h-[300px] lg:min-h-[380px] border-0"
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            allowFullScreen
                          />
                        </div>
                      ) : (
                        <div className="flex-grow min-h-[240px] flex flex-col items-center justify-center p-6 text-center">
                          <MapPin className="w-10 h-10 text-clinic-primary mb-2" />
                          <p className="text-sm font-medium text-clinic-accent mb-1">
                            Map hidden for {branch.city}
                          </p>
                          <p className="text-xs text-gray-500 mb-4 max-w-xs">
                            Click &ldquo;Embed Map&rdquo; to load the
                            interactive Google Map for this clinic.
                          </p>
                          <button
                            type="button"
                            onClick={() => toggleBranchMap(branch.id)}
                            className="inline-flex items-center gap-2 bg-clinic-primary hover:bg-clinic-accent text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors"
                          >
                            <MapIcon className="w-4 h-4" />
                            <span>Show Embedded Map</span>
                          </button>
                        </div>
                      )}

                      <div className="px-4 py-3 bg-white border-t border-clinic-muted text-xs text-gray-600 flex items-center justify-between gap-2">
                        <span className="truncate">{branch.landmark}</span>
                        <a
                          href={branch.telHref}
                          className="font-semibold text-clinic-primary hover:underline flex-shrink-0"
                        >
                          {branch.phone}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </main>

      <Footer />
      <ActionButtons />
    </div>
  );
};

export default Branches;
