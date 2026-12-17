export interface BranchServiceWork {
  title: string;
  description: string;
}

export interface BranchData {
  id: "bhubaneswar" | "kataka" | "jajpur";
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
    hours: "Mon - Sat: 9:00 AM - 7:30 PM",
    weekendHours: "Sunday: 10:00 AM - 1:00 PM",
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
    facilities: [],
    mapEmbedUrl:
      "https://maps.google.com/maps?q=NANA%20Speech%20%26%20Hearing%20Clinic%2C%20Saheed%20Nagar%2C%20Bhubaneswar%2C%20Odisha%20751007&t=&z=16&ie=UTF8&iwloc=&output=embed",
    mapDirectionsUrl:
      "https://www.google.com/maps/search/?api=1&query=NANA+Speech+%26+Hearing+Clinic+1st+Floor+772+Infront+of+Maharshi+College+Saheed+Nagar+Bhubaneswar+Odisha+751007",
  },
  {
    id: "kataka",
    city: "Kataka",
    name: "NANA Speech & Hearing Clinic — Kataka",
    pageSlug: "/hearing-aid-clinic-kataka",
    badge: "Kataka Branch",
    regionServed: "Mangalabag, Buxi Bazar, Badambadi, SCB Belt & Kataka",
    landmark: "Near UCO Bank ATM, Kathagola Road, Mangalabag",
    address:
      "1st floor, Near UCO Bank ATM, Kathagola road, Mangalabag, Kataka, Odisha 753001",
    phone: "+91 720 545 4269",
    telHref: "tel:+917205454269",
    whatsappHref: `https://wa.me/917205454269?text=${encodeURIComponent(
      "Hello, I would like to book an appointment at the Kataka branch."
    )}`,
    email: CLINIC_EMAIL,
    hours: "Mon - Sat: 9:30 AM - 6:30 PM",
    weekendHours: "Sunday: 10:00 AM - 1:00 PM",
    leadSpecialist: "Dr. Prateek Nayak — Head Audiologist & Speech Specialist",
    heroImage: "/images/form-picture.jpg",
    heroImageAlt:
      "Audiologist at NANA Speech & Hearing Clinic in Mangalabag, Kataka",
    shortDescription:
      "Kataka branch near UCO Bank ATM, Kathagola Road, Mangalabag—offering PTA, Tympanometry & newborn screening, digital/invisible hearing aid trials, and speech & voice therapy since 2018.",
    workSummary:
      "Led by Dr. Prateek Nayak (Head Audiologist & Speech Specialist), our Kataka branch in Mangalabag has been serving Odisha since 2018. Conveniently located on Kathagola Road near UCO Bank ATM, we provide complete diagnostic audiology, digital and invisible (CIC/IIC, RIC, BTE) hearing aid trials and fittings, repair & fine-tuning, ear wax removal, tinnitus management, speech & voice therapy, plus home visits across Kataka.",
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
          "Gentle ear wax removal, tinnitus management, and home visits across Kataka.",
      },
      {
        title: "Occupational Therapy",
        description:
          "Helping people of all ages build, regain, or adapt the skills they need for everyday living, work, school, and independence after injury, illness, disability, or life changes.",
      },
    ],
    facilities: [],
    mapEmbedUrl:
      "https://maps.google.com/maps?q=NANA%20Speech%20%26%20Hearing%20Clinic%2C%20Kathagola%20Road%2C%20Mangalabag%2C%20Cuttack%2C%20Odisha%20753001&t=&z=16&ie=UTF8&iwloc=&output=embed",
    mapDirectionsUrl:
      "https://www.google.com/maps/search/?api=1&query=NANA+Speech+%26+Hearing+Clinic+Kathagola+Road+Near+UCO+Bank+ATM+Mangalabag+Cuttack+Odisha+753001",
  },
  {
    id: "jajpur",
    city: "Jajpur",
    name: "NANA Speech & Hearing Clinic — Jajpur",
    pageSlug: "/hearing-aid-clinic-jajpur",
    badge: "Jajpur Branch",
    regionServed: "Duburi, Kalinganagar, Jajpur Road, Danagadi & Jajpur",
    landmark: "Laxmi Bhandar, Near Bharat Petrol Pump, Duburi Rd",
    address:
      "Laxmi Bhandar, Duburi Rd, Near Bharat petrol pump, Duburi, Jajpur, Odisha 755026",
    phone: "+91 720 545 4269",
    telHref: "tel:+917205454269",
    whatsappHref: `https://wa.me/917205454269?text=${encodeURIComponent(
      "Hello, I would like to book an appointment at the Jajpur branch."
    )}`,
    email: CLINIC_EMAIL,
    hours: "Mon - Sat: 10:00 AM - 6:00 PM",
    weekendHours: "Sunday: Closed",
    leadSpecialist: "Dr. Prateek Nayak — Head Audiologist & Speech Specialist",
    heroImage: "/images/form-picture.jpg",
    heroImageAlt:
      "Audiologist at NANA Speech & Hearing Clinic in Duburi, Jajpur",
    shortDescription:
      "Jajpur branch at Laxmi Bhandar, Duburi Rd near Bharat Petrol Pump—offering PTA, Tympanometry & newborn screening, digital/invisible hearing aid trials, and speech & voice therapy since 2018.",
    workSummary:
      "Led by Dr. Prateek Nayak (Head Audiologist & Speech Specialist), our Jajpur branch in Duburi has been serving Odisha since 2018. Conveniently located at Laxmi Bhandar, Duburi Rd near Bharat Petrol Pump, we provide complete diagnostic audiology, digital and invisible (CIC/IIC, RIC, BTE) hearing aid trials and fittings, repair & fine-tuning, ear wax removal, tinnitus management, speech & voice therapy, plus home visits across Jajpur.",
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
          "Gentle ear wax removal, tinnitus management, and home visits across Jajpur.",
      },
      {
        title: "Occupational Therapy",
        description:
          "Helping people of all ages build, regain, or adapt the skills they need for everyday living, work, school, and independence after injury, illness, disability, or life changes.",
      },
    ],
    facilities: [],
    mapEmbedUrl:
      "https://maps.google.com/maps?q=NANA%20Speech%20%26%20Hearing%20Clinic%2C%20Duburi%20Rd%2C%20Duburi%2C%20Jajpur%2C%20Odisha%20755026&t=&z=15&ie=UTF8&iwloc=&output=embed",
    mapDirectionsUrl:
      "https://www.google.com/maps/search/?api=1&query=NANA+Speech+%26+Hearing+Clinic+Laxmi+Bhandar+Duburi+Rd+Near+Bharat+petrol+pump+Duburi+Jajpur+Odisha+755026",
  },
];
