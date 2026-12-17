import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ActionButtons from "@/components/ActionButtons";
import BranchDetailCard from "@/components/BranchDetailCard";
import { MapPin, Navigation } from "lucide-react";
import { branchesData, type BranchData } from "@/data/branches";

type BranchFilter = "all" | BranchData["id"];

const normalizeBranchParam = (param: string | null): BranchFilter => {
  if (param === "bhubaneswar" || param === "kataka" || param === "jajpur") {
    return param;
  }
  if (param === "cuttack") {
    return "kataka";
  }
  return "all";
};

const Branches = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialParam = searchParams.get("branch");
  const validFilter: BranchFilter = normalizeBranchParam(initialParam);

  const [selectedFilter, setSelectedFilter] =
    useState<BranchFilter>(validFilter);

  useEffect(() => {
    const param = searchParams.get("branch");
    setSelectedFilter(normalizeBranchParam(param));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [searchParams]);

  const handleFilterChange = (filter: BranchFilter) => {
    setSelectedFilter(filter);
    if (filter === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ branch: filter });
    }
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
              Bhubaneswar, Kataka, and Jajpur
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

      {/* Quick Location Overview Strip */}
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
          {displayedBranches.map((branch) => (
            <BranchDetailCard key={branch.id} branch={branch} />
          ))}
        </div>
      </main>

      <Footer />
      <ActionButtons />
    </div>
  );
};

export default Branches;
