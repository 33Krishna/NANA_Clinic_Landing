
import React from "react";
import { IoMdCheckmarkCircle } from "react-icons/io";
import { ArrowRight, MapPin } from "lucide-react";
import Carousel from "./Carousel";

const HeroLanding = () => {
  // Carousel images
  const carousel1Images = [
    "/images/Ear-machine-4.jpg",
    "/images/Ear-machine-5.jpg",
    "/images/Ear-machine-10.jpg",
    "/images/Ear-machine-24.jpg",
    "/images/about-7.jpg",
  ];

  const features = [
    { delay: "100ms", text: "Smartphone Connectivity" },
    { delay: "200ms", text: "Rechargeable Hearing Machine" },
    { delay: "300ms", text: "Tiny Invisible Rechargeable" },
    { delay: "400ms", text: "Exchange Offer" },
  ];

  return (
    <section
      id="hero"
      className="relative pt-24 sm:pt-28 pb-12 sm:pb-16 overflow-hidden bg-gradient-to-b from-clinic-muted/60 via-clinic-secondary/60 to-white"
    >
      {/* Decorative background accents */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-clinic-primary/15 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 -right-24 w-80 h-80 rounded-full bg-clinic-accent/10 blur-3xl" />

      {/* Hero Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-5xl mx-auto mb-10 sm:mb-12 reveal">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-clinic-primary/30 text-clinic-accent text-xs sm:text-sm font-semibold shadow-sm mb-5">
            <MapPin className="w-4 h-4 text-clinic-primary shrink-0" />
            <span>Bhubaneswar &bull; Cuttack &bull; Jajpur</span>
          </div>

          <h1
            className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.5rem] font-extrabold text-clinic-accent leading-snug sm:leading-tight tracking-tight"
            style={{ transitionDelay: "100ms" }}
          >
            <span className="text-clinic-primary">
              NANA Speech &amp; Hearing Clinic
            </span>{" "}
            <span className="text-clinic-primary/60 font-normal">|</span>{" "}
            <span>
              Best Hearing Aid Center in{" "}
              <span className="relative inline-block">
                <span className="relative z-10">
                  Bhubaneswar, Cuttack &amp; Jajpur
                </span>
                <span className="absolute bottom-1 left-0 w-full h-2.5 bg-clinic-primary/20 rounded-sm -z-0" />
              </span>
            </span>
          </h1>
        </div>

        {/* Main Hero Grid: Features + CTA on left, Carousel on right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Features & CTAs */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 mb-7">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="reveal flex items-center gap-3.5 bg-white/90 backdrop-blur-sm border border-clinic-primary/20 rounded-xl p-4 shadow-sm hover:shadow-md hover:border-clinic-primary/50 hover:-translate-y-0.5 transition-all duration-300"
                  style={{ transitionDelay: feature.delay }}
                >
                  <div className="w-10 h-10 rounded-full bg-clinic-muted flex items-center justify-center shrink-0">
                    <IoMdCheckmarkCircle className="h-5 w-5 text-clinic-primary" />
                  </div>
                  <h4 className="font-semibold text-clinic-accent text-sm sm:text-base leading-snug">
                    {feature.text}
                  </h4>
                </div>
              ))}
            </div>

            <div
              className="reveal flex flex-wrap items-center justify-center lg:justify-start gap-3.5"
              style={{ transitionDelay: "450ms" }}
            >
              <a
                href="#appointment"
                className="button-primary inline-flex items-center gap-2 text-sm sm:text-base shadow-md"
              >
                <span>Book Free Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#branches"
                className="button-secondary inline-flex items-center gap-2 text-sm sm:text-base"
              >
                <MapPin className="w-4 h-4 text-clinic-primary" />
                <span>Our Branches</span>
              </a>
            </div>
          </div>

          {/* Carousel Showcase */}
          <div
            className="lg:col-span-6 order-1 lg:order-2 reveal"
            style={{ transitionDelay: "250ms" }}
          >
            <div className="p-2 bg-white rounded-3xl shadow-[0_20px_50px_rgba(26,59,84,0.12)] border border-clinic-primary/20">
              <Carousel autoSlide autoslideInterval={4000}>
                {carousel1Images.map((src, index) => (
                  <img
                    key={index}
                    src={src}
                    alt={`Hearing aid ${index + 1}`}
                    className="w-full h-72 sm:h-96 object-cover"
                  />
                ))}
              </Carousel>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroLanding;