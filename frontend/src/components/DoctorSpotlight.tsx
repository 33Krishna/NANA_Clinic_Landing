import React from "react";
import { CalendarCheck, PhoneCall } from "lucide-react";

const DoctorSpotlight = () => {
  return (
    <section className="relative py-16 sm:py-20 overflow-hidden bg-gradient-to-br from-clinic-accent via-[#16344B] to-clinic-dark text-white">
      {/* Subtle decorative glow */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-clinic-primary/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-clinic-primary/10 blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Demo Profile Photo */}
          <div className="md:col-span-5 flex justify-center reveal">
            <div className="relative w-full max-w-[320px] sm:max-w-[340px]">
              {/* Stylized layered backdrop inspired by reference */}
              <div className="absolute -inset-3 rounded-[2rem] bg-clinic-primary/25 -rotate-3 backdrop-blur-sm border border-white/15" />
              <div className="absolute -inset-1.5 rounded-[1.85rem] bg-white/10 rotate-2" />

              <div className="relative rounded-[1.75rem] overflow-hidden shadow-2xl ring-4 ring-white/20 bg-clinic-muted">
                <img
                  src="/images/Profile/doctor-demo.jpg"
                  alt="Dr. Prateek Nayak — Head Audiologist & Speech Specialist at NANA Speech & Hearing Clinic"
                  className="w-full aspect-[4/4.3] object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* Right: Specialist Details */}
          <div
            className="md:col-span-7 text-center md:text-left reveal"
            style={{ transitionDelay: "150ms" }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-white tracking-tight leading-tight mb-2">
              Dr. Prateek Nayak
            </h2>

            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-clinic-primary mb-5">
              Head Audiologist &amp; Speech Specialist
            </p>

            <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-xl mx-auto md:mx-0 mb-8">
              Dr. Prateek Nayak, at{" "}
              <strong className="font-semibold text-white">
                NANA Speech &amp; Hearing Clinic
              </strong>{" "}
              in Bhubaneswar, Cuttack &amp; Jajpur, is known for providing
              exceptional{" "}
              <span className="underline decoration-clinic-primary decoration-2 underline-offset-4 font-semibold text-white">
                audiology, speech &amp; voice therapy services
              </span>
              . The clinic is equipped with advanced tools and a dedicated team,
              ensuring patients receive world-class care.
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
              <a
                href="#appointment"
                className="inline-flex items-center gap-2 bg-white text-clinic-accent hover:bg-clinic-muted font-semibold px-7 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 text-sm sm:text-base"
              >
                <CalendarCheck className="w-4 h-4 text-clinic-primary" />
                <span>Book Appointment</span>
              </a>

              <a
                href="tel:+917205454269"
                className="inline-flex items-center gap-2 border border-white/40 bg-white/5 hover:bg-white/15 text-white font-semibold px-7 py-3 rounded-full transition-all duration-200 text-sm sm:text-base"
              >
                <PhoneCall className="w-4 h-4 text-clinic-primary" />
                <span>Contact Us</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DoctorSpotlight;
