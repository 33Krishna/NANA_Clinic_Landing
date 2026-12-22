import React from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ActionButtons from "@/components/ActionButtons";
import { Button } from "@/components/ui/button";
import { blogs } from "@/data/blogs";
import {
  ArrowLeft,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  HelpCircle,
  MapPin,
  PhoneCall,
  Stethoscope,
} from "lucide-react";

interface BlogPostProps {
  forcedId?: string;
}

const BlogPost = ({ forcedId }: BlogPostProps) => {
  const { id } = useParams<{ id: string }>();
  const slug = forcedId || id;
  const blog = blogs.find(
    (b) => b.id === slug || (slug ? b.aliases?.includes(slug) : false)
  );

  if (!blog) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-clinic-secondary via-white to-clinic-secondary flex flex-col">
        <Navbar />
        <div className="flex-grow flex flex-col items-center justify-center py-20 px-4">
          <div className="text-center max-w-md bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
            <h2 className="text-2xl font-bold text-clinic-accent mb-4">
              Article Not Found
            </h2>
            <p className="text-gray-600 mb-6">
              The article you are looking for does not exist or has been moved.
            </p>
            <Link to="/blog">
              <Button className="bg-clinic-primary text-white hover:bg-clinic-accent rounded-full px-6">
                Back to Blog
              </Button>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-clinic-secondary via-white to-clinic-secondary flex flex-col">
      <Helmet>
        <title>{blog.seoTitle || blog.title}</title>
        <meta
          name="description"
          content={blog.metaDescription || blog.excerpt}
        />
        {blog.keywords && <meta name="keywords" content={blog.keywords} />}
      </Helmet>

      <Navbar />

      <main className="flex-grow pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <article className="max-w-3xl mx-auto">
          {/* Back Button */}
          <Link
            to="/blog"
            className="inline-flex items-center text-sm font-semibold text-clinic-primary hover:text-clinic-accent transition-colors duration-300 gap-1.5 mb-8 group"
          >
            <ArrowLeft className="h-4 w-4 transform group-hover:-translate-x-1 transition-transform" />
            Back to Blog
          </Link>

          {/* Category Tag */}
          <div className="mb-4">
            <span className="inline-block px-3 py-1 bg-clinic-muted text-clinic-accent text-xs font-semibold rounded-full uppercase tracking-wider">
              {blog.category}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-clinic-accent leading-tight mb-6">
            {blog.title}
          </h1>

          {/* Meta Info (without author) */}
          <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500 mb-8 border-b border-gray-200 pb-6">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-clinic-primary" />
              {blog.date}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-clinic-primary" />
              {blog.readTime}
            </span>
          </div>

          {/* Featured Image */}
          <div className="w-full aspect-[16/9] rounded-2xl overflow-hidden shadow-lg border border-gray-100 mb-10 bg-gray-50">
            <img
              src={blog.image}
              alt={blog.imageAlt || blog.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = "/placeholder.svg";
              }}
            />
          </div>

          {/* Article Body */}
          <div className="prose prose-lg prose-clinic max-w-none text-gray-700 space-y-6 leading-relaxed">
            {blog.content.map((paragraph, index) => (
              <p key={index} className="text-base sm:text-lg">
                {paragraph}
              </p>
            ))}

            {blog.highlights && blog.highlights.length > 0 && (
              <div className="bg-white rounded-2xl border border-clinic-primary/20 p-6 sm:p-7 shadow-sm space-y-4 my-8">
                {blog.highlights.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-clinic-primary shrink-0 mt-1" />
                    <p className="text-base text-gray-700 m-0">
                      <strong className="text-clinic-accent font-semibold">
                        {item.label}:
                      </strong>{" "}
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Structured Sections */}
            {blog.sections &&
              blog.sections.map((section, sIdx) => (
                <section key={sIdx} className="pt-4 space-y-4">
                  <h2 className="text-2xl sm:text-3xl font-bold text-clinic-accent tracking-tight">
                    {section.heading}
                  </h2>

                  {section.paragraphs &&
                    section.paragraphs.map((p, pIdx) => (
                      <p key={pIdx} className="text-base sm:text-lg">
                        {p}
                      </p>
                    ))}

                  {section.bullets && section.bullets.length > 0 && (
                    <div className="bg-white rounded-2xl border border-clinic-primary/20 p-5 sm:p-6 shadow-sm space-y-3">
                      {section.bullets.map((bullet, bIdx) => (
                        <div key={bIdx} className="flex items-start gap-3">
                          <CheckCircle2 className="h-5 w-5 text-clinic-primary shrink-0 mt-1" />
                          <p className="text-base text-gray-700 m-0">
                            {bullet.label && (
                              <strong className="text-clinic-accent font-semibold">
                                {bullet.label}:{" "}
                              </strong>
                            )}
                            {bullet.text}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {section.orderedSteps && section.orderedSteps.length > 0 && (
                    <div className="space-y-3">
                      {section.orderedSteps.map((step, stIdx) => (
                        <div
                          key={stIdx}
                          className="flex items-start gap-3.5 bg-white rounded-xl border border-clinic-muted p-4 sm:p-5 shadow-sm"
                        >
                          <span className="w-7 h-7 rounded-full bg-clinic-primary text-white text-sm font-bold flex items-center justify-center shrink-0 mt-0.5">
                            {stIdx + 1}
                          </span>
                          <p className="text-base text-gray-700 m-0">
                            <strong className="text-clinic-accent font-semibold">
                              {step.label}:{" "}
                            </strong>
                            {step.text}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {section.subsections &&
                    section.subsections.map((sub, subIdx) => (
                      <div key={subIdx} className="pt-2 space-y-3">
                        <h3 className="text-xl font-bold text-clinic-accent">
                          {sub.subheading}
                        </h3>
                        {sub.paragraphs &&
                          sub.paragraphs.map((sp, spIdx) => (
                            <p key={spIdx} className="text-base sm:text-lg">
                              {sp}
                            </p>
                          ))}
                        {sub.bullets && sub.bullets.length > 0 && (
                          <div className="bg-white rounded-2xl border border-clinic-primary/20 p-5 sm:p-6 shadow-sm space-y-3">
                            {sub.bullets.map((bullet, bIdx) => (
                              <div key={bIdx} className="flex items-start gap-3">
                                <CheckCircle2 className="h-5 w-5 text-clinic-primary shrink-0 mt-1" />
                                <p className="text-base text-gray-700 m-0">
                                  {bullet.label && (
                                    <strong className="text-clinic-accent font-semibold">
                                      {bullet.label}:{" "}
                                    </strong>
                                  )}
                                  {bullet.text}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}

                  {section.table && (
                    <div className="overflow-x-auto rounded-2xl border border-clinic-primary/20 shadow-sm bg-white my-6">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-clinic-muted/70 border-b border-clinic-primary/20">
                            {section.table.headers.map((header, hIdx) => (
                              <th
                                key={hIdx}
                                className="py-3.5 px-4 sm:px-5 text-sm font-bold text-clinic-accent uppercase tracking-wider"
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {section.table.rows.map(([feature, details], rIdx) => (
                            <tr
                              key={rIdx}
                              className="hover:bg-clinic-secondary/40 transition-colors"
                            >
                              <td className="py-3.5 px-4 sm:px-5 font-semibold text-clinic-accent align-top whitespace-nowrap text-sm sm:text-base">
                                {feature}
                              </td>
                              <td className="py-3.5 px-4 sm:px-5 text-gray-700 text-sm sm:text-base">
                                {details}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {section.afterParagraphs &&
                    section.afterParagraphs.map((ap, apIdx) => (
                      <p key={apIdx} className="text-base sm:text-lg">
                        {ap}
                      </p>
                    ))}
                </section>
              ))}

            {/* FAQs Section */}
            {blog.faqs && blog.faqs.length > 0 && (
              <section className="pt-4 space-y-4">
                <h2 className="text-2xl sm:text-3xl font-bold text-clinic-accent tracking-tight">
                  Frequently Asked Questions (FAQs)
                </h2>
                <div className="space-y-4">
                  {blog.faqs.map((faq, fIdx) => (
                    <div
                      key={fIdx}
                      className="bg-white rounded-2xl border border-clinic-muted p-5 sm:p-6 shadow-sm"
                    >
                      <h3 className="flex items-start gap-2.5 text-lg font-bold text-clinic-accent mb-2">
                        <HelpCircle className="w-5 h-5 text-clinic-primary shrink-0 mt-1" />
                        <span>{faq.question}</span>
                      </h3>
                      <p className="text-base text-gray-600 m-0 pl-7">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {blog.closingContent &&
              blog.closingContent.map((paragraph, index) => (
                <p key={`closing-${index}`} className="text-base sm:text-lg">
                  {paragraph}
                </p>
              ))}
          </div>

          {/* CTA Box */}
          {blog.ctaBox && (
            <div className="mt-12 bg-gradient-to-br from-clinic-accent to-clinic-dark text-white rounded-2xl p-6 sm:p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-white mb-2">
                {blog.ctaBox.heading}
              </h2>
              {blog.ctaBox.subtitle && (
                <p className="text-white/85 text-sm sm:text-base mb-5">
                  {blog.ctaBox.subtitle}
                </p>
              )}
              <div className="space-y-2.5 text-white/90 text-sm sm:text-base mb-6">
                {blog.ctaBox.clinic && (
                  <p className="flex items-start gap-2.5">
                    <Building2 className="w-5 h-5 text-clinic-primary shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">Clinic:</strong>{" "}
                      {blog.ctaBox.clinic}
                    </span>
                  </p>
                )}
                {blog.ctaBox.specialist && (
                  <p className="flex items-start gap-2.5">
                    <Stethoscope className="w-5 h-5 text-clinic-primary shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">Specialist:</strong>{" "}
                      {blog.ctaBox.specialist}
                    </span>
                  </p>
                )}
                {blog.ctaBox.otherBranches && (
                  <p className="flex items-start gap-2.5">
                    <MapPin className="w-5 h-5 text-clinic-primary shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">Other Branches:</strong>{" "}
                      {blog.ctaBox.otherBranches}
                    </span>
                  </p>
                )}
                {blog.ctaBox.branchLocations &&
                  blog.ctaBox.branchLocations.map((branch, bIdx) => (
                    <p key={bIdx} className="flex items-start gap-2.5">
                      <MapPin className="w-5 h-5 text-clinic-primary shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-white">{branch.label}:</strong>{" "}
                        {branch.address}
                      </span>
                    </p>
                  ))}
                {blog.ctaBox.address && (
                  <p className="flex items-start gap-2.5">
                    <MapPin className="w-5 h-5 text-clinic-primary shrink-0 mt-0.5" />
                    <span>{blog.ctaBox.address}</span>
                  </p>
                )}
                <p className="flex flex-wrap items-center gap-2">
                  <PhoneCall className="w-5 h-5 text-clinic-primary shrink-0" />
                  <a
                    href={blog.ctaBox.telHref}
                    className="font-semibold text-white hover:text-clinic-primary transition-colors"
                  >
                    {blog.ctaBox.phone}
                  </a>
                  {blog.ctaBox.secondaryPhone && blog.ctaBox.secondaryTelHref && (
                    <>
                      <span className="text-white/60">/</span>
                      <a
                        href={blog.ctaBox.secondaryTelHref}
                        className="font-semibold text-white hover:text-clinic-primary transition-colors"
                      >
                        {blog.ctaBox.secondaryPhone}
                      </a>
                    </>
                  )}
                  {blog.ctaBox.hours && (
                    <span className="text-white/75">({blog.ctaBox.hours})</span>
                  )}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/#appointment"
                  className="inline-flex items-center justify-center bg-white text-clinic-accent hover:bg-clinic-muted font-semibold px-6 py-2.5 rounded-full transition-colors text-sm sm:text-base"
                >
                  Book Consultation
                </Link>
                <a
                  href={blog.ctaBox.telHref}
                  className="inline-flex items-center justify-center border border-white/40 hover:bg-white/10 text-white font-semibold px-6 py-2.5 rounded-full transition-colors text-sm sm:text-base"
                >
                  Call {blog.ctaBox.phone}
                </a>
              </div>
            </div>
          )}
        </article>
      </main>

      <Footer />
      <ActionButtons />
    </div>
  );
};

export default BlogPost;
