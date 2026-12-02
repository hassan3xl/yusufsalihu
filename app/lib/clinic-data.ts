export type ProofCategory = "all" | "video" | "breeding" | "calving" | "herd";

export interface ServiceItem {
  id: string;
  title: string;
  tag: string;
  featured?: boolean;
  description: string;
  highlights: string[];
  icon: "breeding" | "ultrasound" | "bull" | "calving" | "vaccine" | "surgery";
}

export interface ProofItem {
  id: string;
  type: "image" | "video";
  category: Exclude<ProofCategory, "all" | "video">;
  title: string;
  location: string;
  dateLabel: string;
  breed: string;
  outcome: string;
  summary: string;
  imageSrc: string;
  videoSrc?: string;
  duration?: string;
  caseCode: string;
}

export interface BreedingStep {
  step: string;
  title: string;
  subtitle: string;
  detail: string;
  metric: string;
}

export const DOCTOR_PROFILE = {
  name: "Dr. Yusuf Salihu",
  credentials: "DVM, MVSc (Theriogenology)",
  role: "Specialist Livestock & Bovine Veterinarian",
  location: "Yola, Adamawa State, Nigeria",
  address: "Plot 14, Karewa Veterinary & Livestock Corridor, Jimeta–Yola, Adamawa State",
  primaryPhone: "+234 803 412 8950",
  primaryPhoneRaw: "2348034128950",
  secondaryPhone: "+234 809 745 3120",
  primaryEmail: "dr.yusuf@salihuvetadamawa.ng",
  breedingEmail: "breeding@salihuvetadamawa.ng",
  hours: "Mon – Sat: 7:00 AM – 6:00 PM WAT (24/7 Calving & Acute Emergencies)",
  languages: ["English", "Hausa", "Fulfulde"],
  lgasServed: [
    "Yola North & Yola South",
    "Girei & Fufore",
    "Mayo-Belwa & Jada",
    "Numan & Demsa",
    "Ganye & Toungo",
    "Gombi, Song & Hong",
    "Mubi North & Mubi South",
  ],
};

export const SERVICES: ServiceItem[] = [
  {
    id: "cow-breeding",
    title: "Cow Breeding & Artificial Insemination",
    tag: "Core Specialty",
    featured: true,
    icon: "breeding",
    description:
      "Structured reproductive programs combining estrus synchronization, timed Artificial Insemination (AI), and vetted genetics to improve milk yield, calf birth weights, and herd fertility.",
    highlights: [
      "Timed AI for Bunaji, Adamawa Gudali & dairy crossbreeds",
      "Strict liquid-nitrogen semen handling & hygiene",
      "Ovarian cyclicity & heat-detection advisory",
    ],
  },
  {
    id: "ultrasound-scan",
    title: "Ultrasound & Pregnancy Diagnosis",
    tag: "Diagnostics",
    icon: "ultrasound",
    description:
      "Portable field ultrasonography and rectal palpation from 30–35 days post-insemination to confirm conception early and keep calving intervals tight.",
    highlights: [
      "Early 35-day fetal viability verification",
      "Open-cow identification & rapid re-breeding",
      "Fetal age estimation for dry-off planning",
    ],
  },
  {
    id: "bull-soundness",
    title: "Bull Soundness & Sire Selection",
    tag: "Genetics",
    icon: "bull",
    description:
      "Comprehensive Breeding Soundness Examinations (BSE) for herd sires to eliminate sub-fertile bulls before the mating season begins.",
    highlights: [
      "Scrotal circumference & physical structural exam",
      "Microscopic semen motility & morphology check",
      "Adamawa Gudali & Sokoto Gudali sire pairing",
    ],
  },
  {
    id: "calving-care",
    title: "Calving Assistance & Neonatal Care",
    tag: "Obstetrics",
    icon: "calving",
    description:
      "Rapid mobile obstetric response for difficult calvings (dystocia), retained placenta treatment, uterine health recovery, and newborn calf vitality.",
    highlights: [
      "24/7 emergency calving & caesarean readiness",
      "Newborn navel antisepsis & colostrum guidance",
      "Post-partum metritis prevention",
    ],
  },
  {
    id: "herd-vaccination",
    title: "Herd Health & Cold-Chain Vaccination",
    tag: "Preventive Care",
    icon: "vaccine",
    description:
      "Scheduled immunization drives and serological screening across commercial ranches and pastoral settlements with verified cold-chain vaccine storage.",
    highlights: [
      "CBPP, FMD, Blackleg & Lumpy Skin protection",
      "Brucellosis & reproductive disease screening",
      "Strategic tick & trypanosomiasis control",
    ],
  },
  {
    id: "surgery-nutrition",
    title: "Bovine Surgery & Herd Nutrition",
    tag: "Clinical Care",
    icon: "surgery",
    description:
      "On-farm surgical interventions, acute bloat relief, metabolic disorder correction, and dry-season mineral supplementation tailored to Adamawa pasture cycles.",
    highlights: [
      "Rumenotomy, wound repair & abscess management",
      "Dry-season mineral & protein ration balancing",
      "Mastitis culture & udder health management",
    ],
  },
];

export const BREEDING_STEPS: BreedingStep[] = [
  {
    step: "01",
    title: "Herd & Dam Assessment",
    subtitle: "Pre-breeding readiness audit",
    detail:
      "Every cow is ear-tagged, body-condition scored (target BCS 3.0+), dewormed, and checked for uterine or ovarian readiness before entering a breeding batch.",
    metric: "100% Ear-Tag & BCS Logged",
  },
  {
    step: "02",
    title: "Estrus Sync & Sire Matching",
    subtitle: "Controlled ovulation & genetics",
    detail:
      "Targeted hormonal synchronization brings cows into uniform heat so insemination happens at peak fertility, paired with proven dairy or beef sires.",
    metric: "Timed AI Window (12–18 hrs)",
  },
  {
    step: "03",
    title: "Insemination & 35-Day Scan",
    subtitle: "Precision AI & ultrasound proof",
    detail:
      "Hygienic insemination inside a cattle crush minimizes stress. At day 35, portable ultrasound confirms viable pregnancies on-site with visual proof for the owner.",
    metric: "35-Day Portable Ultrasound",
  },
  {
    step: "04",
    title: "Gestation & Calf Delivery",
    subtitle: "From conception to thriving calf",
    detail:
      "Trimester mineral supplementation, safe calving supervision, and neonatal care ensure high calf survival and strong weaning weights.",
    metric: "Full Calving Follow-Up",
  },
];

export const PROOF_ITEMS: ProofItem[] = [
  {
    id: "video-ai-ultrasound",
    type: "video",
    category: "breeding",
    caseCode: "VID-AD-2026-01",
    title: "Timed AI, Ultrasound Scan & Verified Calving Reel",
    location: "Yola North & Girei Corridor, Adamawa",
    dateLabel: "Field Case Reel • 2026",
    breed: "Adamawa Gudali & White Fulani (Bunaji)",
    outcome: "Confirmed 35-day pregnancies & healthy ear-tagged calf crop",
    duration: "00:12",
    imageSrc: "/images/proof-ai-breeding.jpg",
    videoSrc: "/videos/breeding-ai-ultrasound-reel.webm",
    summary:
      "Step-by-step field documentation showing crush restraint, portable ultrasound pregnancy confirmation on an Adamawa Gudali dam, body condition follow-up on Tag NG-210, and thriving calves at 10 weeks.",
  },
  {
    id: "video-bull-herd",
    type: "video",
    category: "herd",
    caseCode: "VID-AD-2026-02",
    title: "Breeding Bull Evaluation & Cold-Chain Herd Protocol",
    location: "Mayo-Belwa & Mubi Ranch Network, Adamawa",
    dateLabel: "Herd Protocol Reel • 2026",
    breed: "Adamawa Gudali, Bunaji & Red Bororo",
    outcome: "Cleared breeding sires & cold-chain herd immunization",
    duration: "00:12",
    imageSrc: "/images/proof-breeding-bull.jpg",
    videoSrc: "/videos/bull-selection-herd-program.webm",
    summary:
      "Field video log covering breeding soundness assessment of a prize Adamawa Gudali sire, chilled vaccine administration at the ranch corral, and resulting herd vigor.",
  },
  {
    id: "photo-ai-ultrasound",
    type: "image",
    category: "breeding",
    caseCode: "IMG-AI-041",
    title: "Portable Ultrasound Pregnancy Check in Crush",
    location: "Girei Livestock Farm, Adamawa",
    dateLabel: "March 2026",
    breed: "Adamawa Gudali",
    outcome: "35-day viable pregnancy confirmed on monitor",
    imageSrc: "/images/proof-ai-breeding.jpg",
    summary:
      "Calm cow safely restrained in a galvanized handling crush during a 35-day post-insemination ultrasound scan with live screen verification for the farm manager.",
  },
  {
    id: "photo-healthy-calves",
    type: "image",
    category: "calving",
    caseCode: "IMG-CLV-118",
    title: "Bunaji & Friesian-Bunaji Crossbred Calf Crop",
    location: "Fufore Grazing Reserve, Adamawa",
    dateLabel: "February 2026",
    breed: "White Fulani & F1 Dairy Crossbred",
    outcome: "3 healthy tagged calves thriving alongside dams",
    imageSrc: "/images/proof-healthy-calves.jpg",
    summary:
      "Outcome from a synchronized breeding batch: two robust Bunaji calves and one F1 dairy crossbred calf wearing numbered yellow ear tags at 10 weeks post-calving.",
  },
  {
    id: "photo-breeding-bull",
    type: "image",
    category: "breeding",
    caseCode: "IMG-BSE-029",
    title: "Cleared Adamawa Gudali Breeding Sire",
    location: "Mayo-Belwa Breeding Ranch, Adamawa",
    dateLabel: "January 2026",
    breed: "Adamawa Gudali Sire",
    outcome: "Passed Breeding Soundness Exam (>80% progressive motility)",
    imageSrc: "/images/proof-breeding-bull.jpg",
    summary:
      "Broad-chested Adamawa Gudali bull certified for natural service after physical, scrotal, and microscopic semen evaluation.",
  },
  {
    id: "photo-herd-vaccine",
    type: "image",
    category: "herd",
    caseCode: "IMG-HRD-074",
    title: "Cold-Chain Herd Vaccination & Fertility Screening",
    location: "Song–Gombi Cattle Corridor, Adamawa",
    dateLabel: "February 2026",
    breed: "Bunaji & Red Bororo Herd (120 Head)",
    outcome: "Full dry-season immunization & mineral boost completed",
    imageSrc: "/images/proof-herd-vaccination.jpg",
    summary:
      "Mobile veterinary team verifying vaccine vial temperature inside an insulated field cooler before inoculating a pastoral breeding herd.",
  },
];
