import React from "react";
import { Mail, PhoneCall } from "lucide-react";

const NearMeSection = () => {
  return (
    <section className="py-12 sm:py-16 bg-clinic-secondary/60 border-y border-clinic-muted">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-normal text-clinic-accent leading-snug tracking-tight mb-5">
            Looking for a{" "}
            <span className="font-bold text-clinic-dark">
              &ldquo;Hearing Aid Near Me&rdquo;
            </span>{" "}
            or{" "}
            <span className="font-bold text-clinic-primary">
              &ldquo;Speech Therapy Near Me&rdquo;
            </span>
            ?
          </h2>

          <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-8">
            If you&rsquo;re searching for a{" "}
            <strong className="font-semibold text-clinic-accent">
              &ldquo;hearing aid near me&rdquo;
            </strong>{" "}
            or need a{" "}
            <strong className="font-semibold text-clinic-accent">
              hearing test in Bhubaneswar
            </strong>{" "}
            or{" "}
            <strong className="font-semibold text-clinic-accent">
              Speech Therapy near me &amp; voice therapy near me
            </strong>
            , NANA Speech &amp; Hearing Clinic provides expert care with advanced
            technology and personalized solutions.{" "}
            <strong className="font-semibold text-clinic-accent">
              Visit NANA Clinic Today!
            </strong>
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-12">
            {/* Call Us */}
            <a
              href="tel:+917205454269"
              className="group inline-flex items-center gap-4 focus:outline-none"
            >
              <div className="w-12 h-12 rounded-full bg-clinic-primary group-hover:bg-clinic-accent text-white flex items-center justify-center shrink-0 shadow-sm transition-colors duration-200">
                <PhoneCall className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                  Call Us
                </p>
                <p className="text-base sm:text-lg font-semibold text-clinic-accent group-hover:text-clinic-primary transition-colors">
                  +91 720 545 4269
                </p>
              </div>
            </a>

            {/* Mail Us */}
            <a
              href="mailto:nana.healthcareclinic@gmail.com"
              className="group inline-flex items-center gap-4 focus:outline-none"
            >
              <div className="w-12 h-12 rounded-full bg-clinic-primary group-hover:bg-clinic-accent text-white flex items-center justify-center shrink-0 shadow-sm transition-colors duration-200">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                  Mail Us
                </p>
                <p className="text-base sm:text-lg font-semibold text-clinic-accent group-hover:text-clinic-primary transition-colors break-all">
                  nana.healthcareclinic@gmail.com
                </p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NearMeSection;
