"use client";

import React, { useState, useEffect, useRef } from "react";
import { Menu, X, ChevronDown, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [locationDropdownOpen, setLocationDropdownOpen] = useState(false);
  const [mobileLocationOpen, setMobileLocationOpen] = useState(false);
  const locationDropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        locationDropdownRef.current &&
        !locationDropdownRef.current.contains(event.target as Node)
      ) {
        setLocationDropdownOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLocationDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    setLocationDropdownOpen(false);
    setMobileLocationOpen(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  const locationOptions = [
    {
      label: "Bhubaneswar",
      href: "/hearing-aid-clinic-bhubaneswar",
      subtitle: "Saheed Nagar, Bhubaneswar",
    },
    {
      label: "Kataka",
      href: "/hearing-aid-clinic-kataka",
      subtitle: "Mangalabag, Kataka",
    },
    {
      label: "Jajpur",
      href: "/hearing-aid-clinic-jajpur",
      subtitle: "Duburi, Jajpur",
    },
  ];

  const navItems = [
    { name: "Home", href: "/", type: "route" },
    { name: "Location", href: "/location", type: "dropdown" },
    { name: "Hearing Aid", href: "/hearingAidTrial", type: "route" },
    { name: "Blog", href: "/blog", type: "route" },
    { name: "Services", href: "#services", type: "hash" },
    { name: "About", href: "#about", type: "hash" },
    { name: "Testimonials", href: "#testimonials", type: "hash" },
    { name: "FAQ", href: "#faq", type: "hash" },
    { name: "Contact", href: "#contact", type: "hash" },
  ];

  const handleHashClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    const targetId = href.replace("#", "");

    if (pathname === "/") {
      const elem = document.getElementById(targetId);
      if (elem) {
        elem.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      router.push(`/${href}`);
    }
  };

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setMobileMenuOpen(false);
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "py-2 bg-white bg-opacity-90 backdrop-blur-sm shadow-md"
          : "py-4 bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-3 lg:px-5">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link
            href="/"
            onClick={handleHomeClick}
            className="flex items-center space-x-2"
          >
            <img
              src="/images/Logo.png-removebg.png"
              className="w-20 h-20 object-contain"
              alt="logo"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex lg:items-center lg:space-x-4 xl:space-x-7 whitespace-nowrap text-sm xl:text-base">
            {navItems.map((item) =>
              item.type === "dropdown" ? (
                <div
                  key={item.name}
                  className="relative"
                  ref={locationDropdownRef}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setLocationDropdownOpen((prev) => !prev)
                    }
                    aria-expanded={locationDropdownOpen}
                    aria-haspopup="true"
                    className="inline-flex items-center gap-1 text-clinic-accent hover:text-clinic-primary font-medium transition-colors duration-300 focus:outline-none"
                  >
                    <span>{item.name}</span>
                    <ChevronDown
                      className={cn(
                        "w-4 h-4 transition-transform duration-200",
                        locationDropdownOpen && "rotate-180"
                      )}
                    />
                  </button>

                  {locationDropdownOpen && (
                    <div className="absolute left-0 mt-3 w-64 rounded-2xl bg-white shadow-xl border border-gray-100 py-2 z-50 animate-fade-in">
                      <div className="px-4 py-1.5 border-b border-gray-100 mb-1">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                          Select Clinic Location
                        </p>
                      </div>
                      {locationOptions.map((opt) => (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() => {
                            setLocationDropdownOpen(false);
                            router.push(opt.href);
                          }}
                          className="w-full text-left px-4 py-2.5 hover:bg-clinic-muted/60 transition-colors flex items-start gap-3 group"
                        >
                          <MapPin className="w-4 h-4 text-clinic-primary mt-0.5 flex-shrink-0" />
                          <div>
                            <div className="text-sm font-semibold text-clinic-accent group-hover:text-clinic-primary transition-colors">
                              {opt.label}
                            </div>
                            <div className="text-xs text-gray-500">
                              {opt.subtitle}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : item.type === "route" ? (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={item.href === "/" ? handleHomeClick : () => setMobileMenuOpen(false)}
                  className="text-clinic-accent hover:text-clinic-primary font-medium transition-colors duration-300"
                >
                  {item.name}
                </Link>
              ) : (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleHashClick(e, item.href)}
                  className="text-clinic-accent hover:text-clinic-primary font-medium transition-colors duration-300 cursor-pointer"
                >
                  {item.name}
                </a>
              )
            )}
          </nav>

          {/* Book Appointment Button */}
          <div className="hidden lg:block shrink-0">
            <a
              href="#appointment"
              onClick={(e) => handleHashClick(e, "#appointment")}
              className="button-primary lg:px-4 lg:py-2.5 xl:px-6 xl:py-3 lg:text-sm xl:text-base cursor-pointer whitespace-nowrap"
            >
              Book Appointment
            </a>
          </div>

          {/* Mobile / Tablet Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-clinic-accent hover:text-clinic-primary focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Menu */}
      <div
        className={cn(
          "absolute top-full left-0 right-0 bg-white shadow-lg lg:hidden transition-all duration-300 overflow-hidden glass",
          mobileMenuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0 pointer-events-none"
        )}
      >
        <div className="px-4 pt-2 pb-6 space-y-4">
          {navItems.map((item) =>
            item.type === "dropdown" ? (
              <div key={item.name} className="space-y-1">
                <button
                  type="button"
                  onClick={() => setMobileLocationOpen((prev) => !prev)}
                  aria-expanded={mobileLocationOpen}
                  className="w-full flex items-center justify-between py-2 text-clinic-accent hover:text-clinic-primary font-medium"
                >
                  <span>{item.name}</span>
                  <ChevronDown
                    className={cn(
                      "w-4 h-4 transition-transform duration-200",
                      mobileLocationOpen && "rotate-180"
                    )}
                  />
                </button>
                {mobileLocationOpen && (
                  <div className="pl-3 space-y-1.5 border-l-2 border-clinic-primary/40">
                    {locationOptions.map((opt) => (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          setMobileLocationOpen(false);
                          router.push(opt.href);
                        }}
                        className="w-full text-left py-1.5 px-2 rounded-lg text-sm text-clinic-accent hover:bg-clinic-muted/60 hover:text-clinic-primary font-medium flex items-center gap-2"
                      >
                        <MapPin className="w-3.5 h-3.5 text-clinic-primary flex-shrink-0" />
                        <span>{opt.label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : item.type === "route" ? (
              <Link
                key={item.name}
                href={item.href}
                className="block py-2 text-clinic-accent hover:text-clinic-primary font-medium"
                onClick={item.href === "/" ? handleHomeClick : () => setMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ) : (
              <a
                key={item.name}
                href={item.href}
                className="block py-2 text-clinic-accent hover:text-clinic-primary font-medium cursor-pointer"
                onClick={(e) => handleHashClick(e, item.href)}
              >
                {item.name}
              </a>
            )
          )}

          <a
            href="#appointment"
            className="block w-full text-center button-primary mt-4 cursor-pointer"
            onClick={(e) => handleHashClick(e, "#appointment")}
          >
            Book Appointment
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
