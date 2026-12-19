import React from "react";
import { HelpCircle, PhoneCall, CalendarCheck } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: "How do I know if I need a hearing test?",
    answer:
      "Common signs include frequently asking people to repeat themselves, difficulty understanding speech in noisy places (like restaurants or family gatherings), turning up the TV volume higher than others prefer, or experiencing ringing in the ears (tinnitus). If you notice any of these, a quick, painless diagnostic hearing evaluation is recommended.",
  },
  {
    question: "Are hearing tests painful, and how long do they take?",
    answer:
      "No. Hearing tests are completely painless and non-invasive. A comprehensive diagnostic evaluation—including Pure Tone Audiometry (PTA) and Tympanometry—typically takes about 15–20 minutes each.",
  },
  {
    question: "How much do hearing aids cost?",
    answer:
      "Hearing aid prices start from ₹18,000 up to ₹3,50,000 per ear, varying depending on the technology level, features (such as rechargeable batteries, Bluetooth connectivity, and AI noise reduction), and style (invisible CIC, BTE, or RIC). We offer options across a wide range of budgets and help you choose the best fit for your hearing loss and lifestyle.",
  },
  {
    question: "What are invisible hearing aids, and am I a candidate for them?",
    answer:
      "Invisible hearing aids (such as IIC or CIC models) fit deeply inside the ear canal, making them virtually unnoticeable. Suitability depends on the degree of your hearing loss (typically under max. 50–60 dB hearing loss), the size and shape of your ear canal, and clinical factors that an audiologist can check during your consultation.",
  },
  {
    question: "Can I try a hearing aid before buying one?",
    answer:
      "Yes. We offer personalized hearing aid trials so you can experience how different models sound and feel in real-world environments before making a final decision.",
  },
  {
    question: "How to know which hearing aid is suitable for me?",
    answer:
      "It differs from patient to patient. During a hearing aid trial, whichever model lets you hear sounds and conversations most clearly and comfortably is usually the most effective and suitable choice for you. Our expert audiologist will also guide you to the best option based on your test report and daily needs.",
  },
  {
    question:
      "Do you offer repairs, servicing, and adjustments for existing hearing aids?",
    answer:
      "Yes, we provide fine-tuning, sound reprogramming, cleaning, battery replacements, and repair support for all major hearing aid brands—even if you didn't originally purchase them from our clinic.",
  },
  {
    question: "At what age should a child start speech therapy?",
    answer:
      "Early intervention is key. If a child isn't babbling by 12 months, saying single words by 16–18 months, or combining two-word phrases by age 2, you should consult a speech-language pathologist right away. However, speech therapy is effective for children and adults of all ages.",
  },
  {
    question: "What conditions do your speech and voice therapists treat?",
    answer:
      "We treat delayed speech and language development, stammering/stuttering, articulation and pronunciation issues, voice disorders (hoarseness, vocal strain), autism-related communication challenges, and adult neurogenic speech disorders (such as post-stroke aphasia).",
  },
  {
    question: "Do you offer home visits for elderly or bedridden patients?",
    answer:
      "Yes, we provide home-visit services for diagnostic hearing assessments and hearing aid fittings for senior citizens or patients who have difficulty traveling to the clinic. Please call ahead to schedule a home visit.",
  },
  {
    question: "Do I need an appointment, or do you accept walk-ins?",
    answer:
      "While we do accommodate walk-ins whenever possible, booking an appointment in advance is recommended to ensure zero wait time and dedicated one-on-one time with our audiologist and speech specialist.",
  },
];

const FAQSection = () => {
  return (
    <section
      id="faq"
      className="py-16 sm:py-20 bg-gradient-to-b from-white via-clinic-secondary/60 to-white scroll-mt-20"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 reveal">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-clinic-muted text-clinic-primary rounded-full text-sm font-semibold mb-4">
            <HelpCircle className="w-4 h-4" />
            <span>Frequently Asked Questions</span>
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-clinic-accent mb-4">
            Got Questions? We Have{" "}
            <span className="text-clinic-primary">Answers</span>
          </h2>
          <p className="text-gray-600 text-base sm:text-lg">
            Clear answers about hearing evaluations, digital &amp; invisible
            hearing aids, speech therapy, and home visits at NANA Speech &amp;
            Hearing Clinic.
          </p>
        </div>

        {/* Accordion List */}
        <Accordion
          type="single"
          collapsible
          defaultValue="faq-0"
          className="space-y-3.5 reveal"
        >
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`faq-${index}`}
              className="bg-white rounded-2xl border border-clinic-primary/20 px-4 sm:px-6 shadow-sm hover:border-clinic-primary/50 data-[state=open]:border-clinic-primary data-[state=open]:shadow-md transition-all duration-200"
            >
              <AccordionTrigger className="py-4 sm:py-5 text-left hover:no-underline gap-4 group">
                <div className="flex items-center gap-3.5 text-left">
                  <span className="w-8 h-8 rounded-full bg-clinic-muted text-clinic-primary text-xs font-bold flex items-center justify-center shrink-0 group-data-[state=open]:bg-clinic-primary group-data-[state=open]:text-white transition-colors">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-base sm:text-lg font-semibold text-clinic-accent group-hover:text-clinic-primary transition-colors">
                    {faq.question}
                  </span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 text-sm sm:text-base leading-relaxed pb-5 pl-11 pr-2">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {/* Bottom Help CTA */}
        <div
          className="mt-10 bg-white rounded-2xl border border-clinic-primary/20 p-6 sm:p-7 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4 reveal"
          style={{ transitionDelay: "150ms" }}
        >
          <div className="text-center sm:text-left">
            <h3 className="text-lg font-bold text-clinic-accent">
              Still have questions about your hearing or speech care?
            </h3>
            <p className="text-sm text-gray-600 mt-1">
              Speak directly with Dr. Prateek Nayak&rsquo;s team or book a
              one-on-one consultation.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <a
              href="#appointment"
              className="button-primary inline-flex items-center gap-2 text-sm py-2.5 px-5"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Book Consultation</span>
            </a>
            <a
              href="tel:+917205454269"
              className="button-secondary inline-flex items-center gap-2 text-sm py-2.5 px-5"
            >
              <PhoneCall className="w-4 h-4 text-clinic-primary" />
              <span>Call Now</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
