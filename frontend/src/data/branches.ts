export interface BranchServiceWork {
  title: string;
  description: string;
}

export interface BranchData {
  id: "bhubaneswar" | "cuttack" | "jajpur";
  city: string;
  name: string;
  pageSlug: string;
  badge: string;
  regionServed: string;
  landmark: string;
  address: string;
  phone: string;
  telHref: string;
  whatsappHref: string;
  email: string;
  hours: string;
  weekendHours: string;
  leadSpecialist: string;
  heroImage: string;
  heroImageAlt: string;
  shortDescription: string;
  workSummary: string;
  workHighlights: BranchServiceWork[];
  facilities: string[];
  mapEmbedUrl: string;
  mapDirectionsUrl: string;
}

const CLINIC_EMAIL = "nana.healthcareclinic@gmail.com";

export const branchesData: BranchData[] = [
  {
    id: "bhubaneswar",
    city: "Bhubaneswar",
    name: "NANA Speech & Hearing Clinic — Bhubaneswar",
    pageSlug: "/hearing-aid-clinic-bhubaneswar",
    badge: "Main Branch",
    regionServed: "Saheed Nagar, Nayapalli, Jaydev Vihar, Patia & Bhubaneswar",
    landmark: "In front of Maharshi College, Saheed Nagar",
    address:
      "1st Floor, 772, Infront of Maharshi College, Saheed Nagar, Bhubaneswar, Odisha 751007",
    phone: "+91 720 545 4269",
    telHref: "tel:+917205454269",
    whatsappHref: `https://wa.me/917205454269?text=${encodeURIComponent(
      "Hello, I would like to book an appointment at the Bhubaneswar branch."
    )}`,
    email: CLINIC_EMAIL,
    hours: "Mon - Sat: 9:00 AM - 8:00 PM",
    weekendHours: "Sunday: Closed",
    leadSpecialist: "Dr. Prateek Nayak — Head Audiologist & Speech Specialist",
    heroImage: "/images/form-picture.jpg",
    heroImageAlt:
      "Audiologist at NANA Speech & Hearing Clinic in Saheed Nagar, Bhubaneswar",
    shortDescription:
      "Main branch opposite Maharshi College, Saheed Nagar—offering PTA, BERA & OAE diagnostics, digital/invisible hearing aid trials, and speech & voice therapy since 2018.",
    workSummary:
      "Led by Dr. Prateek Nayak (Head Audiologist & Speech Specialist), our Main Branch in Saheed Nagar, Bhubaneswar has been serving Odisha since 2018. Conveniently located in front of Maharshi College, we provide complete diagnostic audiology, digital and invisible (CIC/IIC, RIC, BTE) hearing aid trials and fittings, repair & fine-tuning, ear wax removal, tinnitus management, speech & voice therapy, plus home visits across Bhubaneswar.",
    workHighlights: [
      {
        title: "PTA, Tympanometry & Newborn Hearing Screening",
        description:
          "Complete hearing evaluations including Pure Tone Audiometry (PTA), Tympanometry, and newborn hearing screenings in a soundproof setup.",
      },
      {
        title: "Hearing Aid Trial, Fitting, Repair & Fine-Tuning",
        description:
          "Free consultations and trials for digital, rechargeable, Bluetooth, and invisible (CIC/IIC, RIC, BTE) hearing aids, plus servicing and fine-tuning.",
      },
      {
        title: "Child & Adult Speech & Voice Therapy",
        description:
          "Personalized speech, language, articulation, and voice rehabilitation for children and adults by our specialist team.",
      },
      {
        title: "Tinnitus Care, Ear Wax Removal & Home visits",
        description:
          "Gentle ear wax removal, tinnitus management, and home visits across Bhubaneswar.",
      },
      {
        title: "Occupational Therapy",
        description:
          "Helping people of all ages build, regain, or adapt the skills they need for everyday living, work, school, and independence after injury, illness, disability, or life changes.",
      },
    ],
    facilities: [
      // "Soundproof Audiometry Booth",
      // "Free Hearing Aid Consultation",
      // "Repair & Fine-Tuning Desk",
      // "Home Visits Available",
    ],
    mapEmbedUrl:
      "https://maps.google.com/maps?q=NANA%20Speech%20%26%20Hearing%20Clinic%2C%20Saheed%20Nagar%2C%20Bhubaneswar%2C%20Odisha%20751007&t=&z=16&ie=UTF8&iwloc=&output=embed",
    mapDirectionsUrl:
      "https://www.google.com/maps/search/?api=1&query=NANA+Speech+%26+Hearing+Clinic+1st+Floor+772+Infront+of+Maharshi+College+Saheed+Nagar+Bhubaneswar+Odisha+751007",
  },
  {
    id: "cuttack",
    city: "Cuttack",
    name: "NANA Speech & Hearing Clinic — Cuttack",
    pageSlug: "/branches?branch=cuttack",
    badge: "Medical Hub Center",
    regionServed: "Cuttack City, SCB Medical Belt & Jagatsinghpur",
    landmark: "Near UCO Bank ATM, Kathagola Road, Mangalabag",
    address:
      "1st floor, Near UCO Bank ATM, Kathagola road, Mangalabag, Cuttack, Odisha 753001",
    phone: "+91 720 545 4269",
    telHref: "tel:+917205454269",
    whatsappHref: `https://wa.me/917205454269?text=${encodeURIComponent(
      "Hello, I would like to book an appointment at the Cuttack (Mangalabag) branch."
    )}`,
    email: CLINIC_EMAIL,
    hours: "Mon - Sat: 9:00 AM - 8:00 PM",
    weekendHours: "Sunday: Closed",
    leadSpecialist: "Dr. Smruti Rekha — Hearing Aid & Speech Specialist",
    heroImage: "/images/treating-a-patient.jpg",
    heroImageAlt:
      "Audiologist conducting a hearing test at NANA Hearing Clinic in Cuttack",
    shortDescription:
      "Located in Cuttack's Mangalabag medical corridor for ENT-referred audiometry, voice rehabilitation, and custom ear mold fittings.",
    workSummary:
      "Positioned steps away from Cuttack's major medical corridor in Mangalabag, our Cuttack clinic partners closely with ENT specialists and families across the Silver City. The center focuses on post-medical hearing rehabilitation, custom ear-mold fabrication, senior citizen hearing care, and occupational & voice therapy.",
    workHighlights: [
      {
        title: "ENT Referral Audiometry & Impedance",
        description:
          "Rapid middle-ear analysis, air/bone conduction audiometry, and speech discrimination testing for medical referrals.",
      },
      {
        title: "Custom Ear Molds & Senior Hearing Care",
        description:
          "Precision ear impressions, BTE/RIC/CIC hearing aid personalization, and ongoing fine-tuning for older adults.",
      },
      {
        title: "Voice & Neuro-Speech Rehabilitation",
        description:
          "Post-stroke aphasia therapy, vocal cord strain recovery, and swallowing/communication support for adults.",
      },
      {
        title: "Occupational & Sensory Therapy",
        description:
          "Structured sensory integration and developmental support programs tailored for young learners.",
      },
    ],
    facilities: [
      "Custom Ear-Mold Impression Unit",
      "Hearing Aid Repair & Servicing Desk",
      "Voice & Speech Therapy Suite",
      "Senior-Accessible Consultation Area",
    ],
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Mangalabag%20Kathagola%20Road%20Cuttack%20Odisha%20753001&t=&z=15&ie=UTF8&iwloc=&output=embed",
    mapDirectionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Kathagola+Road+Near+UCO+Bank+ATM+Mangalabag+Cuttack+Odisha+753001",
  },
  {
    id: "jajpur",
    city: "Jajpur",
    name: "NANA Speech & Hearing Clinic — Jajpur",
    pageSlug: "/branches?branch=jajpur",
    badge: "Regional & Industrial Care",
    regionServed: "Duburi, Kalinganagar, Jajpur Road & Dhenkanal Border",
    landmark: "Laxmi Bhandar, Near Bharat Petrol Pump, Duburi Rd",
    address:
      "Laxmi Bhandar, Duburi Rd, Near Bharat petrol pump, Duburi, Jajpur, Odisha 755026",
    phone: "+91 720 545 4269",
    telHref: "tel:+917205454269",
    whatsappHref: `https://wa.me/917205454269?text=${encodeURIComponent(
      "Hello, I would like to book an appointment at the Jajpur (Duburi) branch."
    )}`,
    email: CLINIC_EMAIL,
    hours: "Mon - Sat: 9:00 AM - 8:00 PM",
    weekendHours: "Sunday: Closed",
    leadSpecialist: "Sarah Jenkins, SLP & Audiology Care Team",
    heroImage: "/images/treating-a-patient-3.jpg",
    heroImageAlt:
      "Speech and hearing care consultation at NANA Clinic in Jajpur",
    shortDescription:
      "Accessible ear healthcare, occupational noise-induced hearing screening, and family hearing aid support in Duburi, Jajpur.",
    workSummary:
      "Bringing specialized audiology and speech care closer to North Odisha and the Kalinganagar industrial belt, our Duburi (Jajpur) branch eliminates the need to travel hours for quality ear care. The team conducts industrial noise-induced hearing loss checks, free hearing aid trials, ear hygiene care, and community speech therapy.",
    workHighlights: [
      {
        title: "Industrial & Noise-Induced Hearing Screening",
        description:
          "Baseline and periodic hearing evaluations for industrial workers and residents exposed to high ambient noise.",
      },
      {
        title: "Digital Hearing Aid Trials & Battery Support",
        description:
          "On-site trials of affordable and rechargeable digital hearing aids along with regular maintenance and batteries.",
      },
      {
        title: "Safe Ear Wax Removal & Ear Checkups",
        description:
          "Hygienic otoscopy examination and gentle wax removal for children, adults, and elderly patients.",
      },
      {
        title: "Family Speech & Developmental Guidance",
        description:
          "Speech milestone evaluations, parent coaching, and regular therapy follow-ups closer to home.",
      },
    ],
    facilities: [
      "Portable & Cabin Audiometry",
      "Hearing Aid Trial & Battery Counter",
      "Video Otoscopy Ear Checkup",
      "Community Outreach & Follow-up Desk",
    ],
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Duburi%20Jajpur%20Odisha%20755026&t=&z=14&ie=UTF8&iwloc=&output=embed",
    mapDirectionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Laxmi+Bhandar+Duburi+Rd+Near+Bharat+petrol+pump+Duburi+Jajpur+Odisha+755026",
  },
];
