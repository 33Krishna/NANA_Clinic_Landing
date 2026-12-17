import React, { useState, useEffect, useRef } from "react";
import { format, startOfToday } from "date-fns";
import {
  Calendar as CalendarIcon,
  ChevronDown,
  Clock,
  MapPin,
  MessageSquare,
  Phone,
  ShieldCheck,
  Stethoscope,
  User,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";

// Clinic WhatsApp Number
const CLINIC_WHATSAPP_NUMBER = "917205454269";

const SERVICE_OPTIONS = [
  "Hearing Test",
  "Hearing Aid Trial",
  "Speech Therapy",
  "Hearing Aid Repair and Service",
  "Occupational Therapy",
  "Adult Voice Therapy",
  "Tinnitus Treatment",
];

const TIME_SLOTS = [
  {
    period: "Morning",
    slots: ["09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM"],
  },
  {
    period: "Afternoon",
    slots: ["12:00 PM", "12:30 PM", "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM"],
  },
  {
    period: "Evening",
    slots: ["04:00 PM", "04:30 PM", "05:00 PM", "05:30 PM", "06:00 PM", "06:30 PM", "07:00 PM", "07:30 PM"],
  },
];

// Tracking functions
const trackFormSubmission = () => {
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('track', 'Lead');
    window.fbq('track', 'CompleteRegistration');
  }
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'generate_lead', {
      'event_category': 'engagement',
      'event_label': 'appointment_form'
    });
  }
};

const trackFormStarted = () => {
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('track', 'StartTrial');
  }
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'begin_checkout', {
      'event_category': 'engagement',
      'event_label': 'appointment_form_start'
    });
  }
};

const trackFormError = (errorMessage: string) => {
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('trackCustom', 'FormError', {
      error: errorMessage
    });
  }
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'exception', {
      'description': errorMessage,
      'fatal': false,
      'event_label': 'appointment_form_error'
    });
  }
};

const AppointmentForm = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    address: "",
    problem: "",
  });
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [dateOpen, setDateOpen] = useState(false);
  const [timeOpen, setTimeOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            if (typeof window !== 'undefined' && window.fbq) {
              window.fbq('trackCustom', 'FormViewed');
            }
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll(".reveal");
    elements?.forEach((el) => observer.observe(el));

    return () => {
      elements?.forEach((el) => observer.unobserve(el));
    };
  }, []);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleInputFocus = (fieldName: string) => {
    if (typeof window !== 'undefined' && window.fbq) {
      window.fbq('trackCustom', 'FormFieldFocus', {
        field: fieldName
      });
    }
  };

  const handleDateSelect = (date: Date | undefined) => {
    setSelectedDate(date);
    setFormData((prev) => ({
      ...prev,
      date: date ? format(date, "dd MMM yyyy") : "",
    }));
    if (date) {
      setDateOpen(false);
    }
  };

  const handleTimeSelect = (slot: string) => {
    setFormData((prev) => ({
      ...prev,
      time: slot,
    }));
    setTimeOpen(false);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setFormStatus({ type: null, message: "" });

    if (!formData.service) {
      setFormStatus({
        type: "error",
        message: "Please select a service before booking.",
      });
      return;
    }
    if (!formData.date) {
      setFormStatus({
        type: "error",
        message: "Please select your preferred appointment date.",
      });
      return;
    }
    if (!formData.time) {
      setFormStatus({
        type: "error",
        message: "Please select your preferred appointment time.",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      trackFormStarted();

      const message = [
        `Name: ${formData.name}`,
        `Phone: ${formData.phone}`,
        `Service: ${formData.service}`,
        `Date: ${formData.date}`,
        `Time: ${formData.time}`,
        `Location: ${formData.address}`,
        `Problem: ${formData.problem}`,
      ].join("\n");
      const whatsappUrl = `https://wa.me/${CLINIC_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

      trackFormSubmission();

      // Open WhatsApp in a new tab / application
      const win = window.open(whatsappUrl, "_blank");
      if (!win) {
        window.location.href = whatsappUrl;
      }

      setFormStatus({
        type: "success",
        message: "Redirecting to WhatsApp to send your details...",
      });
      setFormData({
        name: "",
        phone: "",
        service: "",
        date: "",
        time: "",
        address: "",
        problem: "",
      });
      setSelectedDate(undefined);
    } catch (error: any) {
      const errorMessage = error?.message || "There was an error redirecting to WhatsApp.";
      trackFormError(errorMessage);
      setFormStatus({
        type: "error",
        message: errorMessage,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <section
        id="appointment"
        className="py-12 sm:py-16 bg-gradient-to-b from-white via-clinic-secondary/50 to-white scroll-mt-20"
        ref={sectionRef}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            {/* Form Card */}
            <div
              className="bg-white rounded-2xl shadow-[0_20px_50px_rgba(26,59,84,0.1)] border border-clinic-primary/20 p-6 sm:p-8 md:p-10 reveal"
              style={{ transitionDelay: "200ms" }}
            >
              {/* Yellow Header Banner */}
              <div className="mb-7 text-center">
                <h3 className="w-full inline-block px-6 py-3 bg-yellow-400 text-clinic-dark rounded-full text-xl sm:text-2xl font-bold shadow-sm tracking-tight">
                  Get Price Estimate Now
                </h3>
                <p className="text-sm text-gray-500 mt-3">
                  Fill in your details below and our audiologist will connect with you shortly.
                </p>
              </div>

              {/* Status messages */}
              {formStatus.type && (
                <div
                  className={`p-4 rounded-xl mb-6 text-sm font-medium ${
                    formStatus.type === "success"
                      ? "bg-green-50 text-green-800 border border-green-200"
                      : "bg-red-50 text-red-800 border border-red-200"
                  }`}
                >
                  {formStatus.message}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="flex items-center gap-1.5 text-sm font-semibold text-clinic-accent mb-1.5"
                    >
                      <User className="w-4 h-4 text-clinic-primary" />
                      <span>Name *</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      onFocus={() => handleInputFocus('name')}
                      required
                      className="w-full h-12 px-4 rounded-xl border-2 border-clinic-muted focus:border-clinic-primary focus:ring-2 focus:ring-clinic-primary/20 focus:outline-none bg-white text-clinic-accent placeholder:text-gray-400 transition-all duration-200"
                      placeholder="Enter your name"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="flex items-center gap-1.5 text-sm font-semibold text-clinic-accent mb-1.5"
                    >
                      <Phone className="w-4 h-4 text-clinic-primary" />
                      <span>Phone *</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      onFocus={() => handleInputFocus('phone')}
                      required
                      className="w-full h-12 px-4 rounded-xl border-2 border-clinic-muted focus:border-clinic-primary focus:ring-2 focus:ring-clinic-primary/20 focus:outline-none bg-white text-clinic-accent placeholder:text-gray-400 transition-all duration-200"
                      placeholder="Enter your phone number"
                      pattern="[0-9]{10}"
                      title="Please enter a valid 10-digit phone number"
                    />
                  </div>
                </div>

                {/* Custom Service Dropdown */}
                <div>
                  <label
                    htmlFor="service-trigger"
                    className="flex items-center gap-1.5 text-sm font-semibold text-clinic-accent mb-1.5"
                  >
                    <Stethoscope className="w-4 h-4 text-clinic-primary" />
                    <span>Select Service *</span>
                  </label>
                  <Select
                    value={formData.service}
                    onValueChange={(value) => {
                      handleInputFocus('service');
                      setFormData((prev) => ({ ...prev, service: value }));
                    }}
                  >
                    <SelectTrigger
                      id="service-trigger"
                      className="w-full h-12 px-4 rounded-xl border-2 border-clinic-muted bg-white text-base text-clinic-accent font-medium hover:border-clinic-primary/60 focus:border-clinic-primary focus:ring-2 focus:ring-clinic-primary/20 focus:ring-offset-0 transition-all duration-200 data-[placeholder]:text-gray-400 data-[placeholder]:font-normal"
                    >
                      <SelectValue placeholder="Choose a service" />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl border-2 border-clinic-muted bg-white shadow-xl p-1.5">
                      {SERVICE_OPTIONS.map((option) => (
                        <SelectItem
                          key={option}
                          value={option}
                          className="rounded-lg py-2.5 pl-9 pr-3 text-sm font-medium text-clinic-accent cursor-pointer focus:bg-clinic-muted focus:text-clinic-accent data-[state=checked]:bg-clinic-muted/70 data-[state=checked]:font-semibold"
                        >
                          {option}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Separate Custom Date & Time Pickers */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Date Picker Popover */}
                  <div>
                    <label
                      htmlFor="date-trigger"
                      className="flex items-center gap-1.5 text-sm font-semibold text-clinic-accent mb-1.5"
                    >
                      <CalendarIcon className="w-4 h-4 text-clinic-primary" />
                      <span>Preferred Date *</span>
                    </label>
                    <Popover open={dateOpen} onOpenChange={setDateOpen}>
                      <PopoverTrigger asChild>
                        <button
                          id="date-trigger"
                          type="button"
                          onClick={() => handleInputFocus('date')}
                          className={`w-full h-12 px-4 rounded-xl border-2 border-clinic-muted bg-white flex items-center justify-between text-left hover:border-clinic-primary/60 focus:border-clinic-primary focus:ring-2 focus:ring-clinic-primary/20 focus:outline-none transition-all duration-200 ${
                            formData.date
                              ? "text-clinic-accent font-medium"
                              : "text-gray-400 font-normal"
                          }`}
                        >
                          <span className="flex items-center gap-2.5 truncate">
                            <CalendarIcon className="w-4 h-4 text-clinic-primary shrink-0" />
                            <span>
                              {formData.date ? formData.date : "Select date"}
                            </span>
                          </span>
                          <ChevronDown className="w-4 h-4 text-gray-400 shrink-0" />
                        </button>
                      </PopoverTrigger>
                      <PopoverContent
                        align="start"
                        className="w-auto p-0 rounded-2xl border-2 border-clinic-muted bg-white shadow-2xl overflow-hidden"
                      >
                        <div className="px-4 py-2.5 bg-clinic-muted/60 border-b border-clinic-muted flex items-center justify-between">
                          <span className="text-xs font-semibold uppercase tracking-wider text-clinic-accent">
                            Pick Appointment Date
                          </span>
                          {formData.date && (
                            <span className="text-xs font-semibold text-clinic-primary">
                              {formData.date}
                            </span>
                          )}
                        </div>
                        <Calendar
                          mode="single"
                          selected={selectedDate}
                          onSelect={handleDateSelect}
                          disabled={(date) => date < startOfToday()}
                          initialFocus
                          classNames={{
                            day_selected:
                              "bg-clinic-primary text-white hover:bg-clinic-accent hover:text-white focus:bg-clinic-primary focus:text-white font-semibold rounded-lg",
                            day_today:
                              "bg-clinic-muted text-clinic-accent font-semibold rounded-lg",
                          }}
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  {/* Time Slot Popover */}
                  <div>
                    <label
                      htmlFor="time-trigger"
                      className="flex items-center gap-1.5 text-sm font-semibold text-clinic-accent mb-1.5"
                    >
                      <Clock className="w-4 h-4 text-clinic-primary" />
                      <span>Preferred Time *</span>
                    </label>
                    <Popover open={timeOpen} onOpenChange={setTimeOpen}>
                      <PopoverTrigger asChild>
                        <button
                          id="time-trigger"
                          type="button"
                          onClick={() => handleInputFocus('time')}
                          className={`w-full h-12 px-4 rounded-xl border-2 border-clinic-muted bg-white flex items-center justify-between text-left hover:border-clinic-primary/60 focus:border-clinic-primary focus:ring-2 focus:ring-clinic-primary/20 focus:outline-none transition-all duration-200 ${
                            formData.time
                              ? "text-clinic-accent font-medium"
                              : "text-gray-400 font-normal"
                          }`}
                        >
                          <span className="flex items-center gap-2.5 truncate">
                            <Clock className="w-4 h-4 text-clinic-primary shrink-0" />
                            <span>
                              {formData.time ? formData.time : "Select time slot"}
                            </span>
                          </span>
                          <ChevronDown className="w-4 h-4 text-gray-400 shrink-0" />
                        </button>
                      </PopoverTrigger>
                      <PopoverContent
                        align="end"
                        className="w-72 sm:w-80 p-0 rounded-2xl border-2 border-clinic-muted bg-white shadow-2xl overflow-hidden"
                      >
                        <div className="px-4 py-2.5 bg-clinic-muted/60 border-b border-clinic-muted flex items-center justify-between">
                          <span className="text-xs font-semibold uppercase tracking-wider text-clinic-accent">
                            Clinic Hours (9 AM – 8 PM)
                          </span>
                          {formData.time && (
                            <span className="text-xs font-semibold text-clinic-primary">
                              {formData.time}
                            </span>
                          )}
                        </div>
                        <div className="p-3.5 space-y-3 max-h-72 overflow-y-auto">
                          {TIME_SLOTS.map((group) => (
                            <div key={group.period}>
                              <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                                {group.period}
                              </p>
                              <div className="grid grid-cols-3 gap-1.5">
                                {group.slots.map((slot) => {
                                  const isSelected = formData.time === slot;
                                  return (
                                    <button
                                      key={slot}
                                      type="button"
                                      onClick={() => handleTimeSelect(slot)}
                                      className={`py-2 px-2 rounded-lg text-xs font-semibold border transition-all duration-150 ${
                                        isSelected
                                          ? "bg-clinic-primary text-white border-clinic-primary shadow-sm"
                                          : "bg-clinic-secondary/60 text-clinic-accent border-clinic-muted hover:border-clinic-primary hover:bg-clinic-muted"
                                      }`}
                                    >
                                      {slot}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          ))}
                        </div>
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>

                {/* Location */}
                <div>
                  <label
                    htmlFor="address"
                    className="flex items-center gap-1.5 text-sm font-semibold text-clinic-accent mb-1.5"
                  >
                    <MapPin className="w-4 h-4 text-clinic-primary" />
                    <span>Location *</span>
                  </label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    onFocus={() => handleInputFocus('address')}
                    required
                    className="w-full h-12 px-4 rounded-xl border-2 border-clinic-muted focus:border-clinic-primary focus:ring-2 focus:ring-clinic-primary/20 focus:outline-none bg-white text-clinic-accent placeholder:text-gray-400 transition-all duration-200"
                    placeholder="Enter your location (e.g. Bhubaneswar, Cuttack, Jajpur)"
                  />
                </div>

                {/* Problem */}
                <div>
                  <label
                    htmlFor="problem"
                    className="flex items-center gap-1.5 text-sm font-semibold text-clinic-accent mb-1.5"
                  >
                    <MessageSquare className="w-4 h-4 text-clinic-primary" />
                    <span>Describe Your Problem *</span>
                  </label>
                  <textarea
                    id="problem"
                    name="problem"
                    value={formData.problem}
                    onChange={handleInputChange}
                    onFocus={() => handleInputFocus('problem')}
                    required
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl border-2 border-clinic-muted focus:border-clinic-primary focus:ring-2 focus:ring-clinic-primary/20 focus:outline-none bg-white text-clinic-accent placeholder:text-gray-400 resize-none transition-all duration-200"
                    placeholder="Please describe your ear condition or concerns"
                  ></textarea>
                </div>

                {/* Green Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full text-lg sm:text-xl flex items-center justify-center bg-green-600 hover:bg-green-700 text-white rounded-full px-6 py-3.5 font-semibold shadow-md hover:shadow-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 ${
                    isSubmitting ? "opacity-70 cursor-not-allowed" : ""
                  }`}
                >
                  {isSubmitting ? "Processing..." : "Book a Hearing Aid Trial!"}
                </button>

                <p className="flex items-center justify-center gap-1.5 text-xs text-gray-500 text-center pt-1">
                  <ShieldCheck className="w-4 h-4 text-clinic-primary shrink-0" />
                  <span>
                    By submitting this form, you agree to our Privacy Policy and
                    Terms of Service.
                  </span>
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AppointmentForm;
