import React from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Clock,
  Mail,
  Stethoscope,
  CheckCircle2,
  ExternalLink,
  UserCheck,
  Building2,
  CalendarCheck,
  Map as MapIcon,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import type { BranchData } from "@/data/branches";

interface BranchDetailCardProps {
  branch: BranchData;
}

const BranchDetailCard: React.FC<BranchDetailCardProps> = ({ branch }) => {

  return (
    <article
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
            {/* <span className="text-xs text-gray-200 flex items-center gap-1">
              <Building2 className="w-3.5 h-3.5 text-clinic-primary" />
              Covers {branch.regionServed}
            </span> */}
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
      <div className="p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        {/* Left: Location, Contact & Work Done */}
        <div className="lg:col-span-7 min-w-0 space-y-6">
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
                  <p className="text-sm text-gray-700">{branch.hours}</p>
                  <p className="text-xs text-gray-500">{branch.weekendHours}</p>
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
        <div className="lg:col-span-5 min-w-0 w-full flex flex-col">
          <div className="bg-clinic-secondary rounded-2xl border border-clinic-muted overflow-hidden flex flex-col h-full w-full">
            <div className="px-4 py-3 border-b border-clinic-muted flex items-center justify-between gap-2 bg-white">
              <div className="flex items-center gap-2 min-w-0">
                <MapIcon className="w-4 h-4 text-clinic-primary flex-shrink-0" />
                <span className="text-sm font-bold text-clinic-accent truncate">
                  {branch.city} Branch Map
                </span>
              </div>
              <a
                href={branch.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-clinic-primary hover:text-clinic-accent flex-shrink-0"
              >
                <span>Open in Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="w-full h-[420px] sm:h-[460px] lg:h-auto lg:flex-1 lg:min-h-[460px] bg-gray-100">
              <iframe
                title={`Embedded Map for ${branch.name}`}
                src={branch.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{
                  border: 0,
                  width: "100%",
                  height: "100%",
                  display: "block",
                }}
                className="w-full h-full min-h-[420px] sm:min-h-[460px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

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
};

export default BranchDetailCard;
