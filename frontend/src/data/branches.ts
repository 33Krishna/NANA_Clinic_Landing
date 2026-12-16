export interface BranchServiceWork {
  title: string;
  description: string;
}

export interface BranchData {
  id: "bhubaneswar" | "cuttack" | "jajpur";
  city: string;
  name: string;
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
    badge: "Capital Flagship Center",
    regionServed: "Khordha, Puri & Central Bhubaneswar",
    landmark: "In front of Maharshi College, Saheed Nagar",
    address:
      "1st Floor, 772, Infront of Maharshi College, Saheed Nagar, Bhubaneswar, Odisha 751007",
    phone: "+91 720 545 4269",
    telHref: "tel:+917205454269",
    whatsappHref: `https://wa.me/917205454269?text=${encodeURIComponent(
      "Hello, I would like to book an appointment at the Bhubaneswar (Saheed Nagar) branch."
    )}`,
    email: CLINIC_EMAIL,
    hours: "Mon - Sat: 9:00 AM - 8:00 PM",
    weekendHours: "Sunday: Closed",
    leadSpecialist: "Dr. Alok Kumar — Senior Clinical Audiologist",
    shortDescription:
      "Full-spectrum audiology diagnostics, rechargeable invisible hearing aid trials, and pediatric speech therapy in the heart of Saheed Nagar.",
    workSummary:
      "Our Bhubaneswar center serves as the flagship diagnostic and rehabilitation hub in the state capital. Equipped with an acoustic soundproof testing booth and real-ear measurement systems, the team handles complex hearing loss evaluations, Bluetooth & IIC digital hearing aid fittings, and structured pediatric speech & occupational therapy programs.",
    workHighlights: [
      {
        title: "Comprehensive Diagnostic Audiology",
        description:
          "Pure Tone Audiometry (PTA), Tympanometry, OAE newborn screening, and BERA testing in a calibrated soundproof cabin.",
      },
      {
        title: "Premium Hearing Aid Trial & Fitting",
        description:
          "Live trials and digital programming for Signia, Phonak, Oticon, ReSound, and Starkey invisible and rechargeable models.",
      },
      {
        title: "Pediatric Speech & Language Therapy",
        description:
          "Early-intervention speech therapy, articulation training, and fluency care for children with speech delays or stammering.",
      },
      {
        title: "Tinnitus & Micro-Suction Ear Care",
        description:
          "Evidence-based tinnitus masking therapy and gentle, safe ear wax removal under clinical supervision.",
      },
    ],
    facilities: [
      "Soundproof Audiometry Booth",
      "Real-Ear Measurement Lab",
      "Child-Friendly Therapy Rooms",
      "Same-Day Hearing Aid Programming",
    ],
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Saheed%20Nagar%20Bhubaneswar%20Odisha%20751007&t=&z=15&ie=UTF8&iwloc=&output=embed",
    mapDirectionsUrl:
      "https://www.google.com/maps/search/?api=1&query=1st+Floor+772+Infront+of+Maharshi+College+Saheed+Nagar+Bhubaneswar+Odisha+751007",
  },
  {
    id: "cuttack",
    city: "Cuttack",
    name: "NANA Speech & Hearing Clinic — Cuttack",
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
