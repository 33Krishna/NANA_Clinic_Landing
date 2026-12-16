import React from "react";
import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { CiLocationOn } from "react-icons/ci";
import { IoCallOutline, IoTimeOutline } from "react-icons/io5";
import { MdOutlineEmail } from "react-icons/md";
import { ArrowRight, MapPin } from "lucide-react";
import { branchesData } from "@/data/branches";

const Footer = () => {

  return (
    <footer className="bg-white text-gray-800 pt-16 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Logo and Description */}
          <div>
            <div className="flex items-center mb-6">
              <span className="text-2xl font-bold text-gray-900">
                <span className="text-blue-900">NA</span>
                <span className="text-red-500">NA</span>
                {/* Stack "Healthcare" below "NANA" and align tightly */}
                <div className="block text-sm leading-none mt-1">
                  <span className="text-blue-900">Health</span>
                  <span className="text-red-500">care</span>
                </div>
              </span>
            </div>
            <p className="text-gray-600 mb-4 text-sm leading-relaxed">
              Your trusted partner in comprehensive ear healthcare. We're
              dedicated to improving your hearing and quality of life.
            </p>
            <div className="flex space-x-4">
              {/* Facebook */}
              <a
                href="https://www.facebook.com/share/16837syix1/?mibextid=qi2Omg"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-gray-600 hover:text-clinic-primary transition-colors"
              >
                <FaFacebook className="w-6 h-6 text-blue-500" />
              </a>
              {/* Instagram */}
              <a
                href="https://www.instagram.com/nanahearing?igsh=ejFwYWRiYnRndTNv"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-gray-600 hover:text-clinic-primary transition-colors"
              >
                <FaInstagram className="w-6 h-6 text-pink-500" />
              </a>
              {/* Twitter */}
              <a
                href="https://x.com/NANA_Hearing?t=W9CgGOrMnRi3MeiCkLDDYw&s=08"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="text-gray-600 hover:text-clinic-primary transition-colors"
              >
                <FaXTwitter className="w-6 h-6 text-black" />
              </a>
              {/* Youtube */}
              <a
                href="https://www.youtube.com/@NanaSpeechHearingClinic"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="text-gray-600 hover:text-clinic-primary transition-colors"
              >
                <FaYoutube className="w-6 h-6 text-red-500" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-gray-900">
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="/#home"
                  className="text-gray-600 hover:text-clinic-primary transition-colors text-sm"
                >
                  Home
                </a>
              </li>
              <li>
                <Link
                  to="/branches"
                  className="text-gray-600 hover:text-clinic-primary transition-colors text-sm"
                >
                  Our Branches
                </Link>
              </li>
              <li>
                <a
                  href="/#services"
                  className="text-gray-600 hover:text-clinic-primary transition-colors text-sm"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="/#about"
                  className="text-gray-600 hover:text-clinic-primary transition-colors text-sm"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/#testimonials"
                  className="text-gray-600 hover:text-clinic-primary transition-colors text-sm"
                >
                  Testimonials
                </a>
              </li>
              <li>
                <a
                  href="/#appointment"
                  className="text-gray-600 hover:text-clinic-primary transition-colors text-sm"
                >
                  Book Appointment
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-gray-900">
              Services
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/branches"
                  className="text-gray-600 hover:text-clinic-primary transition-colors text-sm"
                >
                  Our Branches
                </Link>
              </li>
              <li>
                <a
                  href="/#services"
                  className="text-gray-600 hover:text-clinic-primary transition-colors text-sm"
                >
                  Hearing Assessments
                </a>
              </li>
              <li>
                <Link
                  to="/branches"
                  className="text-gray-600 hover:text-clinic-primary transition-colors text-sm"
                >
                  Our Branches
                </Link>
              </li>
              <li>
                <a
                  href="/#services"
                  className="text-gray-600 hover:text-clinic-primary transition-colors text-sm"
                >
                  Hearing Aid trial & Fitting
                </a>
              </li>
              <li>
                <Link
                  to="/branches"
                  className="text-gray-600 hover:text-clinic-primary transition-colors text-sm"
                >
                  Our Branches
                </Link>
              </li>
              <li>
                <a
                  href="/#services"
                  className="text-gray-600 hover:text-clinic-primary transition-colors text-sm"
                >
                  Ear Wax Removal
                </a>
              </li>
              <li>
                <Link
                  to="/branches"
                  className="text-gray-600 hover:text-clinic-primary transition-colors text-sm"
                >
                  Our Branches
                </Link>
              </li>
              <li>
                <a
                  href="/#services"
                  className="text-gray-600 hover:text-clinic-primary transition-colors text-sm"
                >
                  Tinnitus Management
                </a>
              </li>
              <li>
                <Link
                  to="/branches"
                  className="text-gray-600 hover:text-clinic-primary transition-colors text-sm"
                >
                  Our Branches
                </Link>
              </li>
              <li>
                <a
                  href="/#services"
                  className="text-gray-600 hover:text-clinic-primary transition-colors text-sm"
                >
                  Speech Therapy
                </a>
              </li>
              <li>
                <Link
                  to="/branches"
                  className="text-gray-600 hover:text-clinic-primary transition-colors text-sm"
                >
                  Our Branches
                </Link>
              </li>
              <li>
                <a
                  href="/#services"
                  className="text-gray-600 hover:text-clinic-primary transition-colors text-sm"
                >
                  Occupational Therapy
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Support */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-gray-900">
              Contact & Support
            </h3>
            <ul className="space-y-4">
              <li className="flex items-center space-x-3">
                <IoCallOutline className="h-5 w-5 text-clinic-primary flex-shrink-0" />
                <a
                  href="tel:+917205454269"
                  className="text-gray-600 hover:text-clinic-primary transition-colors text-sm"
                >
                  +91 720 545 4269
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <MdOutlineEmail className="h-5 w-5 text-clinic-primary flex-shrink-0" />
                <a
                  href="mailto:nana.healthcareclinic@gmail.com"
                  className="text-gray-600 hover:text-clinic-primary transition-colors text-sm break-all"
                >
                  nana.healthcareclinic@gmail.com
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <IoTimeOutline className="h-5 w-5 text-clinic-primary flex-shrink-0 mt-0.5" />
                <span className="text-gray-600 text-sm">
                  Mon - Sat: 9:00 AM - 8:00 PM <br />
                  Sunday: Closed
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Our Clinic Branches */}
        <div className="border-t border-gray-200 mt-12 pt-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <h3 className="text-xl font-bold text-gray-900">
                Branch Directory
              </h3>
              <p className="text-gray-600 text-sm mt-1">
                Bhubaneswar, Cuttack &amp; Jajpur — serving patients across Odisha
              </p>
            </div>
            <Link
              to="/branches"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-clinic-primary hover:text-clinic-accent transition-colors"
            >
              <span>View all branch details &amp; maps</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {branchesData.map((branch) => (
              <div
                key={branch.id}
                className="bg-gray-50 border border-gray-200/80 rounded-xl p-5 hover:border-clinic-primary/50 transition-all duration-300 shadow-sm hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center space-x-2 text-clinic-accent font-bold text-base">
                      <CiLocationOn className="h-5 w-5 flex-shrink-0 text-clinic-primary" />
                      <span>{branch.city}</span>
                    </div>
                    <span className="text-[11px] font-medium text-clinic-primary bg-clinic-muted px-2 py-0.5 rounded-full">
                      {branch.badge}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed mb-3 pl-7">
                    {branch.address}
                  </p>
                  <div className="pl-7 space-y-1 text-xs text-gray-500 mb-4">
                    <p className="flex items-center gap-1.5">
                      <IoCallOutline className="h-3.5 w-3.5 text-clinic-primary" />
                      <a
                        href={branch.telHref}
                        className="font-medium text-gray-700 hover:text-clinic-primary"
                      >
                        {branch.phone}
                      </a>
                    </p>
                    <p className="flex items-center gap-1.5">
                      <IoTimeOutline className="h-3.5 w-3.5 text-clinic-primary" />
                      <span>{branch.hours}</span>
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-200/60 flex items-center gap-2">
                  <a
                    href={branch.telHref}
                    className="flex-1 flex items-center justify-center gap-1.5 bg-clinic-primary hover:bg-clinic-accent text-white font-medium py-2 px-3 rounded-lg shadow-sm transition-all duration-300 text-xs"
                    aria-label={`Call ${branch.city}`}
                  >
                    <IoCallOutline className="h-3.5 w-3.5" />
                    <span>Call Now</span>
                  </a>
                  <Link
                    to={`/branches?branch=${branch.id}`}
                    className="flex items-center justify-center gap-1.5 bg-white hover:bg-clinic-muted text-clinic-accent border border-gray-200 font-medium py-2 px-3 rounded-lg transition-all duration-300 text-xs"
                    aria-label={`View ${branch.city} branch details and map`}
                  >
                    <MapPin className="h-3.5 w-3.5 text-clinic-primary" />
                    <span>Details</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-gray-300 mt-12 pt-6">
          <div className="flex flex-col sm:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm">
              &copy; {new Date().getFullYear()} NANA Speech & Hearing Clinic. All rights
              reserved.
            </p>
            <div className="mt-4 sm:mt-0">
              <ul className="flex space-x-6">
                <li>
                  <a
                    href="#"
                    className="text-gray-500 hover:text-clinic-primary text-sm"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-500 hover:text-clinic-primary text-sm"
                  >
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-500 hover:text-clinic-primary text-sm"
                  >
                    Cookie Policy
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
