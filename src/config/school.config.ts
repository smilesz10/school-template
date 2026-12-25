export interface SchoolColors {
  /** Primary brand color (e.g., Maroon). Hover/soft shades are derived via CSS color-mix(). */
  primary: string;
  /** Secondary accent color (e.g., Forest Green). Soft/dark shades are derived via CSS color-mix(). */
  accent: string;
  /** Main page background color (typically White). */
  background: string;
  /** Optional alternating section surface color. */
  surface?: string;
  /** Optional primary body text color. */
  text?: string;
  /** Optional muted/secondary text color. */
  muted?: string;
}

export interface SchoolNavItem {
  label: string;
  /** Use "/#section-id" for single-page anchors, or "/route" when adding dedicated pages. */
  href: string;
}

export interface SchoolHeadteacher {
  name: string;
  title: string;
  photo: string;
  photoAlt: string;
  message: string[];
}

export interface SchoolAbout {
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface SchoolStat {
  value: string;
  label: string;
  note?: string;
}

export type SchoolIconName =
  | "book-open"
  | "graduation-cap"
  | "flask-conical"
  | "trophy"
  | "cross"
  | "shield-check"
  | "award"
  | "heart-handshake"
  | "users"
  | "compass"
  | "sparkles"
  | "target";

export interface SchoolAcademicProgram {
  title: string;
  level: string;
  description: string;
  subjects: string[];
  icon: SchoolIconName;
}

export interface SchoolCoCurricularFeature {
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface SchoolValue {
  title: string;
  description: string;
  icon: SchoolIconName;
}

export interface SchoolFaithLife {
  eyebrow: string;
  heading: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface SchoolAdmissionStep {
  step: string;
  title: string;
  description: string;
}

export interface SchoolAdmissionsRequirements {
  heading: string;
  description: string;
  items: string[];
}

export interface SchoolAdmissionsFeesNote {
  heading: string;
  status: string;
  summary: string;
  notes: string[];
}

export interface SchoolAdmissions {
  open: boolean;
  eyebrow: string;
  heading: string;
  termLabel: string;
  description: string;
  classesHeading: string;
  classesDescription: string;
  classOptions: string[];
  steps: SchoolAdmissionStep[];
  requirements: SchoolAdmissionsRequirements;
  feesNote: SchoolAdmissionsFeesNote;
  formTitle: string;
  formDescription: string;
  successHeading: string;
  successMessage: string;
}

export interface SchoolGalleryItem {
  src: string;
  alt: string;
  caption: string;
  category: string;
}

export interface SchoolSocials {
  facebook?: string;
  instagram?: string;
  twitter?: string;
  youtube?: string;
}

export interface SchoolSeo {
  description?: string;
  keywords?: string[];
}

export interface SchoolConfig {
  /** Full official school name (rendered as the page <h1> and in SEO metadata). */
  name: string;
  /** Compact name used in navbar, WhatsApp greeting, and compact labels. */
  shortName: string;
  /** Official school motto. */
  motto: string;
  /** Institution type / founding ethos badge (e.g., "Catholic-founded Secondary School"). */
  type: string;
  /** Town/city and country. */
  location: string;
  /** Full postal or physical address (shown in Contact section). */
  address: string;
  /** Office/admissions desk hours. */
  officeHours: string;
  /** Primary contact phone number (display format). */
  phone: string;
  /** WhatsApp number with country code (digits only or international format). */
  whatsapp: string;
  /** Default prefilled message when visitors click WhatsApp CTAs. */
  whatsappMessage: string;
  /** Primary contact email address. */
  email: string;
  /** Theme color palette applied globally as CSS variables. */
  colors: SchoolColors;
  /** Path to school crest/logo under /public/images/. */
  logo: string;
  logoAlt: string;
  /** Path to hero banner image under /public/images/. */
  heroImage: string;
  heroImageAlt: string;
  heroSummary: string;
  /** Navigation links for Navbar and Footer. */
  navLinks: SchoolNavItem[];
  headteacher: SchoolHeadteacher;
  about: SchoolAbout;
  stats: SchoolStat[];
  academics: SchoolAcademicProgram[];
  coCurricular: SchoolCoCurricularFeature;
  faithLife: SchoolFaithLife;
  values: SchoolValue[];
  admissions: SchoolAdmissions;
  gallery: SchoolGalleryItem[];
  socials: SchoolSocials;
  seo?: SchoolSeo;
}

/**
 * ============================================================================
 * SCHOOL CONFIGURATION — ONLY FILE TO EDIT FOR A NEW SCHOOL
 * ============================================================================
 * To reuse this template for another school:
 * 1. Update the values in `schoolConfig` below.
 * 2. Replace the image files inside `public/images/` keeping the same filenames
 *    (or update the paths here).
 *
 * NOTE: Fields marked `TODO` are placeholders — replace them with verified
 * school details before launching publicly.
 */
export const schoolConfig: SchoolConfig = {
  name: "Blessed Comboni Secondary School, Kigumba",
  shortName: "Blessed Comboni SS Kigumba",
  motto: "With Effort To Glory",
  type: "Catholic-founded Secondary School",
  location: "Kigumba, Uganda",
  // TODO: Replace with verified P.O. Box / exact road directions.
  address: "Kigumba Town Council, Kiryandongo District, Uganda (Update address in config)",
  // TODO: Replace with verified school office hours.
  officeHours: "Monday – Friday: 8:00 AM – 5:00 PM | Saturday: 9:00 AM – 1:00 PM",
  // TODO: Replace placeholder phone number with official school phone.
  phone: "+256 700 000 000",
  // TODO: Replace placeholder WhatsApp number with official admissions WhatsApp (country code + digits).
  whatsapp: "256700000000",
  whatsappMessage:
    "Hello, I would like to inquire about admissions at Blessed Comboni SS Kigumba.",
  // TODO: Replace placeholder email with official school email address.
  email: "info@example-school.ac.ug",

  colors: {
    primary: "#6B0F1A", // Maroon primary
    accent: "#166534", // Green accent
    background: "#FFFFFF", // Clean white background
    surface: "#FAF8F6", // Warm ivory surface for subtle alternating sections
    text: "#1F1A1A", // Deep warm charcoal for high readability
    muted: "#5C5252", // Secondary muted text
  },

  logo: "/images/logo.jpg",
  logoAlt: "Blessed Comboni Secondary School, Kigumba crest",
  heroImage: "/images/hero.jpg",
  heroImageAlt: "Blessed Comboni Secondary School, Kigumba campus view",
  heroSummary:
    "Forming disciplined, compassionate, and academically grounded young men and women in the spirit of faith, hard work, and service.",

  navLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/#about" },
    { label: "Academics", href: "/#academics" },
    { label: "Admissions", href: "/admissions" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/#contact" },
  ],

  // TODO: Replace placeholder headteacher name, title, and official welcome message.
  headteacher: {
    name: "Headteacher Name (Update in Config)",
    title: "Headteacher",
    photo: "/images/headteacher.jpg",
    photoAlt: "Portrait of the Headteacher, Blessed Comboni Secondary School, Kigumba",
    message: [
      "Welcome to Blessed Comboni Secondary School, Kigumba. As a Catholic-founded secondary school, we are committed to nurturing every learner academically, morally, spiritually, and socially.",
      "Guided by our motto, 'With Effort To Glory', our dedicated teaching staff partner closely with parents and guardians to cultivate self-discipline, curiosity, and resilience in a safe and supportive environment.",
      "Please replace this placeholder welcome statement in src/config/school.config.ts with the Headteacher's official message before launch.",
    ],
  },

  about: {
    eyebrow: "About Our School",
    heading: "Rooted in Purpose, Built on Effort",
    paragraphs: [
      "Blessed Comboni Secondary School, Kigumba is a Catholic-founded secondary school located in Kigumba, Uganda. We provide a structured, caring learning community where students grow in knowledge, character, and responsibility.",
      "Our holistic approach balances strong classroom instruction with spiritual formation, mentorship, and co-curricular life—preparing learners for national examinations and meaningful citizenship.",
    ],
    highlights: [
      "Catholic-founded ethos emphasizing respect, honesty, and service",
      "Supportive boarding and day school environment (TODO: confirm program type)",
      "Close partnership between teachers, parents, and guardians",
      "Safe campus culture rooted in discipline and mutual respect",
    ],
    image: "/images/about.jpg",
    imageAlt: "Students and campus life at Blessed Comboni Secondary School, Kigumba",
  },

  // TODO: Do NOT ship placeholder values as factual metrics.
  // Replace `value` and `note` entries below with verified school figures before launch.
  stats: [
    {
      value: "S.1 – S.6",
      label: "Secondary Levels",
      note: "O-Level & A-Level structure",
    },
    {
      value: "TBD",
      label: "Year Founded",
      note: "TODO: Add verified year",
    },
    {
      value: "TBD",
      label: "Student Enrollment",
      note: "TODO: Add verified count",
    },
    {
      value: "TBD",
      label: "Teaching Staff",
      note: "TODO: Add verified count",
    },
  ],

  // TODO: Confirm exact subject combinations offered at O-Level and A-Level.
  academics: [
    {
      title: "Lower Secondary (O-Level)",
      level: "Senior 1 – Senior 4",
      description:
        "A competency-focused foundation built around core sciences, humanities, languages, and practical life skills.",
      subjects: ["Mathematics", "English", "Physics & Chemistry", "Biology", "History & Geography"],
      icon: "book-open",
    },
    {
      title: "Upper Secondary (A-Level)",
      level: "Senior 5 – Senior 6",
      description:
        "Focused specialization preparing candidates for higher education, technical institutions, and responsible leadership.",
      subjects: ["Science Combinations", "Arts Combinations", "General Paper", "Sub-Math / ICT"],
      icon: "graduation-cap",
    },
    {
      title: "Sciences, ICT & Practical Learning",
      level: "Labs & Skills",
      description:
        "Hands-on inquiry that encourages critical thinking, problem-solving, and confidence with modern tools.",
      subjects: ["Laboratory Practicals", "Computer Studies", "Entrepreneurship", "Agriculture"],
      icon: "flask-conical",
    },
  ],

  coCurricular: {
    eyebrow: "Beyond the Classroom",
    title: "Sports, Clubs & Holistic Talent Development",
    description:
      "We believe education flourishes when students build teamwork, leadership, and confidence through athletics, debate, music, and community service.",
    highlights: [
      "Football, netball, volleyball, and track athletics",
      "Debate, Scripture Union, and student leadership clubs",
      "Music, dance, drama, and cultural celebrations",
    ],
    image: "/images/sports.jpg",
    imageAlt: "Sports and co-curricular activities at Blessed Comboni Secondary School, Kigumba",
  },

  faithLife: {
    eyebrow: "Catholic Identity & Character",
    heading: "Faith, Discipline, and Service to Others",
    description:
      "Inspired by Christian values, our school fosters reverence, moral integrity, compassion, and a strong sense of belonging for learners from every family background.",
    highlights: [
      "Regular school prayers, liturgical celebrations, and chaplaincy guidance",
      "Pastoral care that listens to students and strengthens family values",
      "Formation in humility, honesty, punctuality, and care for the community",
    ],
    image: "/images/chapel.jpg",
    imageAlt: "Chapel and faith life at Blessed Comboni Secondary School, Kigumba",
  },

  values: [
    {
      title: "Faith & Reverence",
      description: "Placing God at the center of daily study, fellowship, and decision-making.",
      icon: "cross",
    },
    {
      title: "Effort & Excellence",
      description: "Living our motto by working diligently, consistently, and with pride.",
      icon: "award",
    },
    {
      title: "Discipline & Integrity",
      description: "Upholding honesty, punctuality, self-control, and respect for all.",
      icon: "shield-check",
    },
    {
      title: "Service & Compassion",
      description: "Encouraging learners to uplift classmates, families, and the wider community.",
      icon: "heart-handshake",
    },
    {
      title: "Community & Unity",
      description: "Building an inclusive, welcoming home where every student is valued.",
      icon: "users",
    },
    {
      title: "Responsible Leadership",
      description: "Preparing young people to guide with wisdom, courage, and purpose.",
      icon: "compass",
    },
  ],

  admissions: {
    open: true,
    eyebrow: "Admissions",
    heading: "Join Our School Community",
    termLabel: "Admissions Inquiries Open",
    description:
      "We welcome parents and guardians seeking a disciplined, values-centered secondary school in Kigumba. Submit a quick inquiry below and our admissions desk will reach out with requirements and reporting dates.",
    classesHeading: "Classes Offered",
    classesDescription:
      "Confirm available vacancies per class directly with the admissions office.",
    classOptions: [
      "Senior 1 (S.1)",
      "Senior 2 (S.2)",
      "Senior 3 (S.3)",
      "Senior 4 (S.4)",
      "Senior 5 (S.5)",
      "Senior 6 (S.6)",
    ],
    steps: [
      {
        step: "01",
        title: "Submit an Inquiry",
        description: "Send your child's details using the form or reach out directly via WhatsApp or phone.",
      },
      {
        step: "02",
        title: "Campus Visit & Interview",
        description: "Meet the admissions office, tour the school, and review academic documents.",
      },
      {
        step: "03",
        title: "Receive Admission Letter",
        description: "Successful applicants receive placement details, uniform guide, and fee structure.",
      },
      {
        step: "04",
        title: "Reporting & Orientation",
        description: "Begin the term with a warm welcome, mentorship, and student orientation.",
      },
    ],
    // TODO: Replace TBD items below with verified official entry requirements and documents from the school.
    requirements: {
      heading: "Required Documents & Entry Guidelines",
      description:
        "TBD — Official admissions document checklist has not yet been entered. Replace the placeholders below with verified requirements from the school office.",
      items: [
        "TBD — Official academic results slip / previous school report",
        "TBD — Transfer or recommendation letter (for continuing students)",
        "TBD — Birth certificate or identification copy",
        "TBD — Passport-size photographs and medical form requirements",
      ],
    },
    // TODO: Replace TBD placeholders below with the school's official approved fees structure and payment channels.
    feesNote: {
      heading: "School Fees & Payment Information",
      status: "TBD — Update With Official Fee Structure",
      summary:
        "Fee amounts and payment details are not published in this template yet. Please replace this section in src/config/school.config.ts with the verified termly fee structure or direct families to request it from the bursar's office.",
      notes: [
        "TBD — Tuition and boarding/day fee schedule per class",
        "TBD — Uniform, registration, and statutory requirements",
        "TBD — Approved bank / payment instructions",
      ],
    },
    formTitle: "Quick Admissions Inquiry",
    formDescription:
      "Share your contact details below. Note: This template form runs on the frontend only — connect it to email, WhatsApp API, or a database when deploying.",
    successHeading: "Inquiry Received",
    successMessage:
      "Thank you for your interest in joining our school. This demo form captured your details locally—please also tap the WhatsApp button below to speak directly with the admissions desk.",
  },

  // Home page previews the first 4 items; /gallery displays the full list below.
  gallery: [
    {
      src: "/images/gallery-1.jpg",
      alt: "Campus buildings and learning environment at Blessed Comboni SS Kigumba",
      caption: "Main Campus & Classrooms",
      category: "Campus",
    },
    {
      src: "/images/gallery-2.jpg",
      alt: "Students participating in classroom learning",
      caption: "Focused Academic Life",
      category: "Academics",
    },
    {
      src: "/images/gallery-3.jpg",
      alt: "Science laboratory and student practical work",
      caption: "Practical Discovery",
      category: "Sciences",
    },
    {
      src: "/images/gallery-4.jpg",
      alt: "School community event and student assembly",
      caption: "School Community & Assembly",
      category: "Community",
    },
    {
      src: "/images/hero.jpg",
      alt: "Blessed Comboni Secondary School, Kigumba campus view",
      caption: "School Campus Overview",
      category: "Campus",
    },
    {
      src: "/images/about.jpg",
      alt: "Students and campus life at Blessed Comboni Secondary School, Kigumba",
      caption: "Learning Environment",
      category: "Academics",
    },
    {
      src: "/images/sports.jpg",
      alt: "Sports and co-curricular activities at Blessed Comboni Secondary School, Kigumba",
      caption: "Sports & Co-Curricular Life",
      category: "Sports",
    },
    {
      src: "/images/chapel.jpg",
      alt: "Chapel and faith life at Blessed Comboni Secondary School, Kigumba",
      caption: "Chapel & Faith Formation",
      category: "Faith",
    },
  ],

  // TODO: Replace empty strings with official social media URLs (empty links are automatically hidden).
  socials: {
    facebook: "",
    instagram: "",
    twitter: "",
    youtube: "",
  },

  seo: {
    keywords: [
      "Blessed Comboni Secondary School Kigumba",
      "Blessed Comboni SS Kigumba",
      "Catholic secondary school Uganda",
      "Secondary school in Kigumba",
      "Kiryandongo schools",
    ],
  },
};
