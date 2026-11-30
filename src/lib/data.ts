/* ============================================================
   Manisha Belvalkar — Site content
   All copy sourced from manishabelvalkar.com (Wix) and organized
   as typed data so components stay presentational.
   ============================================================ */

/**
 * Optional metadata overrides. Read only by `generateMetadata` — components
 * never render these — so a page title or description can be tuned for search
 * results without changing the copy shown in the UI.
 */
export interface SeoOverrides {
  /** Page title, authored without the brand suffix (see src/lib/seo.ts). */
  seoTitle?: string;
  /** Meta description, ideally 120-158 characters. */
  seoDescription?: string;
}

export interface Service extends SeoOverrides {
  slug: string;
  title: string;
  category: "tarot" | "wellbeing";
  short: string;
  description: string;
  price: number;
  salePrice?: number;
  badge?: string;
  duration: string;
  features: string[];
  image: string;
  mostBooked?: boolean;
}

export type CourseVideoProvider =
  | "supabase_private"
  | "vdocipher"
  | "bunny"
  | "external_signed";

export interface CourseLessonResource {
  title: string;
  url: string;
}

export interface CourseLesson {
  id: string;
  title: string;
  duration: string;
  durationSeconds?: number;
  description?: string;
  /** Structured practice guide / mantra notes shown inside the classroom. */
  notesMarkdown?: string;
  /** Optional supplementary workbooks/links unlocked for enrolled learners. */
  resources?: CourseLessonResource[];
  /**
   * Optional static fallback media URL. Production courses store private paths
   * and DRM IDs in `course_lesson_media` and never ship raw URLs to clients.
   */
  videoUrl?: string;
  /** Safe flag indicating recorded media is ready in the private vault. */
  hasVideo?: boolean;
  /** Underlying playback engine (defaults to private signed vault stream). */
  videoProvider?: CourseVideoProvider;
  /** Free/preview lesson watchable before enrolling. */
  free?: boolean;
}

export interface CourseModule {
  id?: string;
  module: string;
  description?: string;
  /** Optional cohort drip delay in days after student enrollment. */
  unlockOffsetDays?: number;
  lessons: CourseLesson[];
}

export interface Course extends SeoOverrides {
  id?: string;
  slug: string;
  title: string;
  duration: string;
  description: string;
  highlights: string[];
  suitableFor: string[];
  image: string;
  /** Optional price in INR — when set, the course is buyable online. */
  price?: number;
  pricingOptions?: { label: string; price: number; format: string }[];
  /** Track grouping used by the course catalog filter. */
  trackCategory?: "practitioner" | "sadhana";
  /** Eyebrow label shown on course cards. */
  trackLabel?: string;
  /** Optional recorded curriculum shown on the detail page and in the player. */
  curriculum?: CourseModule[];
}

export type ProductCategory = "book" | "oracle" | "ritual";

export interface Product extends SeoOverrides {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  category: ProductCategory;
  price: number;
  salePrice?: number;
  badge?: string;
  image: string;
  details: string[];
  featured?: boolean;
}

export interface MediaItem {
  id: string;
  outlet: string;
  title: string;
  excerpt: string;
  quote?: string;
  image?: string;
  href: string;
}

export interface Testimonial {
  name: string;
  role: string;
  text: string;
}

/* ---------- Brand ---------- */
export const brand = {
  name: "Manisha Belvalkar",
  role: "Spiritual Mentor",
  heroLine: "Guidance For the Soul",
  heroAction: "Choose Yourself",
  tagline:
    "A holistic well-being coach with over 30 years of experience in Tarot Consultation, Soul Purpose Reading, Goddess Attunement, and Chakra Therapy.",
  quote:
    "It is your own commitment to what you want in life that determines your success.",
  phone: "+91 99222 46111",
  phoneHref: "tel:+919922246111",
  email: "manishabelvalkar@gmail.com",
  emailHref: "mailto:manishabelvalkar@gmail.com",
  address: "Erandavane, Pune & Prabhadevi, Mumbai",
  locations: [
    {
      city: "Pune",
      address: "Erandavane, Pune",
      mapsHref: "https://www.google.com/maps/search/?api=1&query=Erandavane+Pune"
    },
    {
      city: "Mumbai",
      address: "Prabhadevi, Mumbai",
      mapsHref: "https://www.google.com/maps/search/?api=1&query=Prabhadevi+Mumbai"
    }
  ],
  whatsappHref:
    "https://wa.me/919922246111?text=Hello%20Manisha%2C%20I%20would%20like%20to%20know%20more.",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Prabhadevi+Mumbai",
};

export interface HeroSlide {
  image: string;
  eyebrow: string;
  headline: string;
  headlineHighlight: string;
  tagline: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  layout: "about" | "products" | "services";
  featureLabel: string;
  featureValue: string;
  supportingLabel: string;
  supportingValue: string;
  gallery: {
    image: string;
    alt: string;
    title: string;
  }[];
}

export const legacyHeroSlides: Record<string, unknown>[] = [
  {
    image: "/images/manisha-homepage-background.webp",
    eyebrow: "SHAKTI Collection",
    headline: "Messages – Daily Guidance from the",
    headlineHighlight: "Divine Feminine",
    tagline:
      "52 beautifully illustrated oracle cards born from Dr. Manisha's meditations with the Goddesses of the sacred 51 Shakti Peethas — daily guidance, positivity and spiritual insight in your hands.",
    ctaLabel: "Buy Now",
    ctaHref: "/checkout/product/shakti-oracle-deck",
    bookImage: "/images/shakti-cards-and-book.webp",
    bookTitle: "SHAKTI Oracle Deck",
    bookInfo: "Inspired by 51 Shakti Peethas · Guidebook included",
    bookPrice: "₹2,993",
    bookBadge: "Best Seller",
  },
  {
    image: "/images/manisha-homepage-background.webp",
    eyebrow: "SHAKTI Collection",
    headline: "Deck & Guidebook",
    headlineHighlight: "Together",
    tagline:
      "The complete SHAKTI experience — a beautifully illustrated 52-card oracle deck paired with its companion guidebook, holding the wisdom of the 51 Shakti Peethas for your daily practice.",
    ctaLabel: "Buy Now",
    ctaHref: "/checkout/product/shakti-oracle-deck",
    bookImage: "/images/shakti-cards-and-book.webp",
    bookTitle: "SHAKTI Deck + Guidebook",
    bookInfo: "Complete set · Cards & companion book",
    bookPrice: "₹2,993",
    bookBadge: "Complete Set",
    bookLarge: true,
  },
  {
    image: "/images/manisha-homepage-background.webp",
    eyebrow: "SHAKTI Collection",
    headline: "The Sacred",
    headlineHighlight: "Combo",
    tagline:
      "Gift the divine — the SHAKTI Oracle Deck and guidebook presented together as one sacred combo, handcrafted with intention and blessed before it reaches your altar.",
    ctaLabel: "Buy Now",
    ctaHref: "/checkout/product/shakti-oracle-deck",
    bookImage: "/images/shakti-combo-book.webp",
    bookTitle: "SHAKTI Combo Pack",
    bookInfo: "Deck + Guidebook · Gift-ready packaging",
    bookPrice: "₹2,993",
    bookBadge: "Sacred Combo",
    bookLarge: true,
  },
  {
    image: "/images/manisha-homepage-background.webp",
    eyebrow: "Sacred Rituals",
    headline: "Cleanse & Protect",
    headlineHighlight: "Your Space",
    tagline:
      "A handcrafted Himalayan crystal salt frame infused with intention — place it near your entrance, altar or meditation corner to hold your space calm, clear and protected.",
    ctaLabel: "Buy Now",
    ctaHref: "/checkout/product/sacred-salt-frame",
    bookImage: "/images/shakti-salt-frame.webp",
    bookTitle: "Sacred Salt Frame",
    bookInfo: "Himalayan crystal salt · Handcrafted",
    bookPrice: "₹899",
    bookBadge: "Handcrafted",
    bookLarge: true,
  },
];

const heroSlideCatalog: HeroSlide[] = [
  {
    image: "/images/manisha/manisha-about-presence.webp",
    eyebrow: "About Manisha",
    headline: "Meet the mentor behind",
    headlineHighlight: "sacred transformation",
    tagline:
      "Dr. Manisha Belvalkar brings more than three decades of Tarot, soul purpose reading, Goddess attunement and chakra work into gentle, precise guidance for modern seekers.",
    ctaLabel: "Know Her Journey",
    ctaHref: "/about",
    secondaryCtaLabel: "Book a Session",
    secondaryCtaHref: "/contact",
    layout: "about",
    featureLabel: "Experience",
    featureValue: "30+ years",
    supportingLabel: "Practices",
    supportingValue: "Tarot, Shakti, healing",
    gallery: [
      {
        image: "/images/manisha-portrait-healer.webp",
        alt: "Dr. Manisha Belvalkar portrait",
        title: "Spiritual mentor",
      },
      {
        image: "/images/manisha-health-magazine.webp",
        alt: "Published feature about Dr. Manisha Belvalkar",
        title: "Featured voice",
      },
      {
        image: "/images/manisha/manisha-courses-mentor.webp",
        alt: "Dr. Manisha Belvalkar profile image",
        title: "Holistic guide",
      },
    ],
  },
  {
    image: "/images/manisha-homepage-background.webp",
    eyebrow: "Sacred Store",
    headline: "Shop essentials for your",
    headlineHighlight: "daily ritual",
    tagline:
      "Explore the SHAKTI oracle deck, companion guidebook, combo set and handcrafted ritual tools created to bring divine feminine wisdom into everyday practice.",
    ctaLabel: "View Shop",
    ctaHref: "/products",
    secondaryCtaLabel: "Buy SHAKTI Deck",
    secondaryCtaHref: "/checkout/product/shakti-oracle-deck",
    layout: "products",
    featureLabel: "Collection",
    featureValue: "Oracle + rituals",
    supportingLabel: "Featured",
    supportingValue: "SHAKTI deck",
    gallery: [
      {
        image: "/images/shakti-book-front.webp",
        alt: "Front cover of the SHAKTI guidebook by Dr. Manisha Belvalkar",
        title: "SHAKTI guidebook",
      },
      {
        image: "/images/shakti-cards-and-book.webp",
        alt: "SHAKTI deck and guidebook set",
        title: "Deck + guidebook",
      },
      {
        image: "/images/shakti-combo-book.webp",
        alt: "SHAKTI combo pack",
        title: "Sacred combo",
      },
      {
        image: "/images/shakti-salt-frame.webp",
        alt: "Sacred salt frame product",
        title: "Salt frame",
      },
    ],
  },
  {
    image: "/images/page-heroes/services-hero.webp",
    eyebrow: "Premium Services",
    headline: "Personal guidance for",
    headlineHighlight: "clarity and healing",
    tagline:
      "Choose from Tarot consultation, soul purpose reading, Goddess attunement, well-being programs and energy healing designed around your present life questions.",
    ctaLabel: "Explore Services",
    ctaHref: "/services",
    secondaryCtaLabel: "Contact Manisha",
    secondaryCtaHref: "/contact",
    layout: "services",
    featureLabel: "Sessions",
    featureValue: "Tarot + healing",
    supportingLabel: "Pathways",
    supportingValue: "Clarity, balance, purpose",
    gallery: [
      {
        image: "/images/tarot.webp",
        alt: "Tarot consultation cards",
        title: "Tarot consultation",
      },
      {
        image: "/images/healing-candle-therapy.webp",
        alt: "Candle for sacred attunement",
        title: "Goddess attunement",
      },
      {
        image: "/images/energy-healing.webp",
        alt: "Energy healing session",
        title: "Energy healing",
      },
    ],
  },
];

// Lead with Manisha's story, followed by the SHAKTI collection and services.
export const heroSlides: HeroSlide[] = heroSlideCatalog;

/* ---------- Services ---------- */
export const services: Service[] = [
  {
    slug: "soul-purpose-reading",
    title: "Soul Purpose Reading",
    seoTitle: "Soul Purpose Reading Session",
    category: "tarot",
    short:
      "Discover the higher purpose of your journey through a profound Tarot session.",
    description:
      "Discover the higher purpose of your journey through a profound Tarot session, unlocking insights into your soul's calling and the steps to align with it.",
    price: 24000,
    duration: "90 minutes",
    features: [
      "Deep soul-level reading",
      "Insights into your life's calling",
      "Actionable steps to align with your purpose",
      "Personalized guidance & remedies",
    ],
    image: "/images/soul-purpose-reading.webp",
  },
  {
    slug: "tarot-consultation-30",
    title: "Tarot Consultation",
    seoTitle: "Tarot Consultation — 30 Minutes",
    category: "tarot",
    short:
      "Quick, actionable insights into your current challenges and decisions.",
    description:
      "Get quick, actionable insights into your current challenges and decisions with a concise and focused Tarot reading designed to bring clarity and guidance.",
    price: 15000,
    duration: "30 minutes",
    features: [
      "Focused question-based reading",
      "Clarity on a specific challenge",
      "Empowered decision-making guidance",
    ],
    image: "/images/tarot.webp",
  },
  {
    slug: "tarot-consultation-60",
    title: "Tarot Consultation",
    seoTitle: "Tarot Consultation — 60 Minutes",
    category: "tarot",
    short: "A deeper exploration of multiple aspects of your life's questions.",
    description:
      "Dive deeper into your life's questions and receive a detailed exploration of multiple aspects, empowering you with clear answers and holistic guidance.",
    price: 24000,
    duration: "60 minutes",
    mostBooked: true,
    features: [
      "Multi-aspect deep reading",
      "Relationships, career & growth",
      "Holistic guidance & remedies",
      "Clear answers to complex questions",
    ],
    image: "/images/tarot.webp",
  },
  {
    slug: "goddess-attunement",
    title: "Goddess Attunement",
    category: "wellbeing",
    short: "Connect with the divine feminine energy through sacred attunement.",
    description:
      "A powerful practice to connect with Goddess energy, align with divine feminine wisdom, and receive spiritual guidance and blessings for your journey.",
    price: 24000,
    duration: "90 minutes",
    badge: "New",
    features: [
      "Sacred attunement with Goddess energy",
      "Divine feminine connection",
      "Spiritual guidance & blessings",
      "Personalized practices for continued connection",
    ],
    image: "/images/healing-candle-therapy.webp",
  },
  {
    slug: "well-being-program",
    title: "Well-being Program",
    category: "wellbeing",
    short: "A guided program to navigate life with confidence and balance.",
    description:
      "A comprehensive well-being program designed to help you navigate life with confidence, balancing your energy across mind, body and spirit.",
    price: 24000,
    duration: "Multi-session program",
    badge: "New",
    features: [
      "Personalized energy assessment",
      "Guided healing sessions",
      "Ongoing support & tools",
    ],
    image: "/images/home-cards/wellbeing-program.webp",
  },
];

/* ---------- Courses ---------- */
export const courses: Course[] = [
  {
    slug: "professional-tarot-reader",
    title: "Become a Professional Tarot Reader",
    duration: "Live online · Basic and Advanced levels",
    price: 300000,
    pricingOptions: [
      { label: "Basic", price: 300000, format: "Live online" },
      { label: "Advanced", price: 600000, format: "Live online" },
    ],
    description:
      "A structured live online course designed to help you understand Tarot deeply, read with confidence and develop the practical skills needed to guide clients professionally.",
    seoDescription:
      "The Professional Tarot Reader course is a structured live online training in card meanings, spreads and ethical client guidance, from beginner to advanced.",
    highlights: [
      "Learn Tarot foundations, symbols and card meanings",
      "Build confident and ethical reading skills",
      "Practise spreads, interpretation and client guidance",
      "Advance toward professional Tarot reading",
    ],
    suitableFor: [
      "Beginners ready to learn Tarot systematically",
      "Readers who want advanced interpretation skills",
      "Those preparing to offer professional readings",
    ],
    image: "/images/tarot.webp",
  },
  {
    slug: "aishwarya-siddhi",
    title: "Aishwarya Siddhi Course",
    duration: "Online WhatsApp course",
    price: 24999,
    description:
      "A sacred journey of invoking Goddess Mahalakshmi and receiving her blessings for abundance, beauty, harmony, and grace. Once you enrol, the most suitable day to begin is decided on the basis of your intent and energy design. Every day you receive instructions in the form of voice notes, texts, and images.",
    seoDescription:
      "The Aishwarya Siddhi course is a guided online sadhana for invoking Goddess Mahalakshmi, with daily voice notes, texts and images for abundance and grace.",
    highlights: [
      "Guided online practice delivered through WhatsApp",
      "Remedies and rituals to tap into Goddess Lakshmi's abundance",
      "Yantra, mantra, and techniques to strengthen your wealth attraction capability",
      "Guidance to carry the sadhana into Diwali for more powerful results",
    ],
    suitableFor: [
      "Anyone seeking abundance and prosperity",
      "Those drawn to Goddess Lakshmi's energy",
      "Devotees wanting to deepen their sadhana",
    ],
    image: "/images/aishwarya-siddhi-program.webp",
    curriculum: [
      {
        module: "Foundations of Abundance",
        lessons: [
          { id: "welcome", title: "Welcome & How This Course Works", duration: "12 min", free: true },
          { id: "lakshmi-intro", title: "Meeting Goddess Mahalakshmi", duration: "18 min" },
          { id: "abundance-mindset", title: "Abundance Mindset Basics", duration: "22 min" },
        ],
      },
      {
        module: "Sacred Practices",
        lessons: [
          { id: "yantra-setup", title: "Setting up Your Yantra", duration: "25 min" },
          { id: "mantra", title: "The Mahalakshmi Mantra — Pronunciation & Meaning", duration: "30 min" },
          { id: "daily-ritual", title: "Your Daily Ritual Routine", duration: "20 min" },
        ],
      },
      {
        module: "Carrying Your Practice Forward",
        lessons: [
          { id: "diwali-practice", title: "Deepening the Sadhana into Diwali", duration: "28 min" },
          { id: "journal", title: "Reflection & Abundance Journaling", duration: "15 min" },
          { id: "closing", title: "Closing Blessings & Next Steps", duration: "10 min" },
        ],
      },
    ],
  },
  {
    slug: "shri-vidya",
    title: "Shri Vidya Course",
    duration: "Two-year course · 12 sessions",
    price: 1200000,
    description:
      "An online course for opening the door to material and spiritual success. Discover the Mysteries of Shri Vidya — a profound journey designed to gently take you on the sacred path of Shri Vidya, connecting with the Sri Yantra as a living presence and the Goddess Tripura Sundari.",
    seoDescription:
      "The Shri Vidya course is an online journey into the Sri Yantra and Goddess Tripura Sundari, opening the door to material and spiritual growth.",
    highlights: [
      "Understanding Sri Vidya",
      "Deepening Your Connection with Goddess Tripura Sundari",
      "Understanding Sri Yantra's Sacred Geometry",
      "Spiritual and Material Growth",
    ],
    suitableFor: [
      "Serious spiritual seekers",
      "Practitioners of mantra & meditation",
      "Those ready for deep inner work",
    ],
    image: "/images/shri-vidya-course.webp",
    curriculum: [
      {
        module: "The Sacred Path of Shri Vidya",
        lessons: [
          { id: "introduction", title: "Introduction to Shri Vidya", duration: "20 min", free: true },
          { id: "sri-yantra", title: "The Sacred Geometry of Sri Yantra", duration: "28 min" },
          { id: "tripura-sundari", title: "Connecting with Goddess Tripura Sundari", duration: "24 min" },
        ],
      },
      {
        module: "Practice & Integration",
        lessons: [
          { id: "meditation", title: "Sri Yantra Meditation Practice", duration: "32 min" },
          { id: "material-success", title: "Shri Vidya for Material & Spiritual Success", duration: "26 min" },
          { id: "deepening", title: "Deepening the Inner Connection", duration: "30 min" },
        ],
      },
    ],
  },
  {
    slug: "advanced-chakra",
    title: "Advanced Chakra Course",
    duration: "8 sessions",
    price: 900000,
    description:
      "A two-year immersive program that takes you on a deep journey through the chakras to explore their energy, function, and role in healing and spiritual awakening. With a special focus on kundalini movement, the course includes hands-on exercises, energy healing, and in-depth exploration of each chakra.",
    seoDescription:
      "The Advanced Chakra course is a two-year immersive program exploring each chakra, kundalini movement, hands-on exercises and energy healing.",
    highlights: [
      "In-Depth Exploration: a profound understanding of each chakra",
      "Kundalini Activation: awaken spiritual energy for accelerated growth",
      "Energy Healing: 24 monthly healing sessions",
      "Holistic Approach: integrate chakra knowledge into daily life",
    ],
    suitableFor: [
      "Students of energy healing",
      "Those experiencing energy blocks",
      "Practitioners wanting advanced tools",
    ],
    image: "/images/chakra-healing-course.webp",
  },
  {
    slug: "personalized-wellbeing",
    title: "Personalized Well-being Course",
    duration: "6 online sessions",
    price: 600000,
    description:
      "A deeply personalized journey to help you heal, grow, and thrive. Designed around your unique mental, energetic, and emotional blueprint, it empowers you to navigate life with confidence and positivity through ancient wisdom, practical tools, and modern insights.",
    seoDescription:
      "This Personalized Well-being course is built around your mental, energetic and emotional blueprint, with live online sessions and WhatsApp support.",
    highlights: [
      "Live online sessions through Zoom",
      "WhatsApp support with replies within 24 hours",
      "Self-Discovery: understand your unique design, gifts, and talents",
      "Empowerment: master tools to handle life's challenges with ease",
      "Inner Transformation: reprogram your inner narrative for positivity, success, and purpose",
      "Two personalized sessions per month + custom workbooks & energetic support",
    ],
    suitableFor: [
      "Individuals seeking personal transformation",
      "Those who prefer private guidance",
      "Anyone ready to commit to self-growth",
    ],
    image: "/images/personalized-wellbeing-course.webp",
  },
  {
    slug: "soul-purpose-reading-course",
    title: "Soul Purpose Reading",
    seoTitle: "Online Soul Purpose Reading Course",
    duration: "Online reading · 3-day preparation",
    price: 99000,
    description:
      "A deeply prepared Soul Purpose Reading shaped around your birth details and personal questions, offering reflective guidance on your path, purpose and next steps.",
    seoDescription:
      "The Soul Purpose Reading course is an online reading prepared from your birth details and questions, with three days of preparation before your session.",
    highlights: [
      "Date, time and place of birth required",
      "Submit your questions before the reading begins",
      "Three days of preparation before the reading",
      "Personalized soul-purpose guidance",
    ],
    suitableFor: [
      "Those seeking clarity about their life purpose",
      "Anyone exploring recurring patterns and direction",
      "Seekers ready for a deeply personalized reading",
    ],
    image: "/images/home-cards/candlelit-oracle-spread.webp",
  },
];

/* ---------- Products (sacred tools & treasures) ---------- */
export const products: Product[] = [
  {
    slug: "shakti-oracle-deck",
    title: "Card Deck",
    seoTitle: "Shakti Oracle Deck — 52 Goddess Cards",
    subtitle: "SHAKTI Oracle Deck",
    category: "oracle",
    description:
      "Inspired by the sacred 51 Shakti Peethas, the Shakti Oracle Cards are a powerful tool for connecting with the divine feminine. Created from Dr. Manisha S. Belvalkar's profound experiences and meditations with the Goddesses, this beautifully illustrated deck offers daily guidance, positivity, and spiritual insights.",
    seoDescription:
      "The Shakti Oracle Deck holds 52 illustrated cards inspired by the 51 Shakti Peethas, with a booklet and box set for daily divine feminine guidance.",
    price: 1899,
    badge: "Best Seller",
    image: "/images/shakti-cards-and-book.webp",
    details: [
      "52 beautifully illustrated cards depicting the Shaktipeeth Goddesses",
      "Information booklet with guidance on how to use the cards",
      "Beautiful box set for the cards",
      "Daily guidance, positivity & divine feminine wisdom",
    ],
    featured: true,
  },
  {
    slug: "shakti-deck-guidebook",
    title: "Shakti Book",
    subtitle: "SHAKTI guidebook for daily practice",
    category: "oracle",
    description:
      "The SHAKTI companion book holds the wisdom of the 51 Shakti Peethas, with guidance created to support your daily spiritual practice.",
    seoDescription:
      "The SHAKTI companion guidebook holds the wisdom of the 51 Shakti Peethas, with reflections and practices for a steady daily spiritual routine. A meaningful gift and altar keepsake.",
    price: 1999,
    badge: "Complete Set",
    image: "/images/shakti-goddess-oracle-book.webp",
    details: [
      "Companion guidebook",
      "Daily spiritual practice",
      "Gift-ready sacred keepsake",
      "Inspired by 51 Shakti Peethas",
    ],
  },
  {
    slug: "shakti-combo-pack",
    title: "Discounted Deck",
    seoTitle: "Shakti Oracle Combo Pack — Deck & Book",
    subtitle: "Special price on the SHAKTI deck set",
    category: "oracle",
    description:
      "Gift the divine — the SHAKTI Oracle Deck and guidebook presented together as one sacred combo, handcrafted with intention and blessed before it reaches your altar. A complete spiritual toolkit for daily guidance.",
    seoDescription:
      "The Shakti Oracle combo pack brings the illustrated 52-card deck and guidebook together, handcrafted with intention and blessed before it reaches your altar.",
    price: 2993,
    badge: "Sacred Combo",
    image: "/images/shakti-cards-and-book.webp",
    details: [
      "Deck + guidebook combo",
      "Handcrafted with intention",
      "Blessed before shipping",
      "Gift-ready packaging",
    ],
  },
  {
    slug: "sacred-salt-frame",
    title: "Magic Salt",
    seoTitle: "Himalayan Salt Frame for Space Clearing",
    subtitle: "Cleanse your space with Himalayan crystal salt",
    category: "ritual",
    description:
      "A handcrafted Himalayan crystal salt frame infused with intention — a living tool for space clearing, protection and gentle energy cleansing. Place it near your entrance, altar or meditation corner to hold your space calm, clear and protected.",
    seoDescription:
      "A handcrafted Himalayan salt frame for space clearing, protection and gentle energy cleansing, placed at your entrance, altar or meditation corner.",
    price: 699,
    badge: "Handcrafted",
    image: "/images/magic-salt.webp",
    details: [
      "Authentic Himalayan crystal salt",
      "Handcrafted with intention",
      "For space clearing & protection",
      "Altar & décor ready",
    ],
  },
  {
    slug: "vastu-healing-frames",
    title: "Vastu healing Frames",
    subtitle: "Healing frames for balanced spaces",
    category: "ritual",
    description:
      "Intention-led Vastu healing frames created to support harmony, protection and energetic balance in your home or work space.",
    price: 7419,
    badge: "Vastu",
    image: "/images/vastu-healing-frame.webp",
    details: [
      "For home and work spaces",
      "Created with healing intention",
      "Supports energetic balance",
      "Ready for sacred placement",
    ],
  },
  {
    slug: "abundance-rituals",
    title: "Abundance Rituals",
    subtitle: "Ritual support for prosperity and flow",
    category: "ritual",
    description:
      "Guided abundance rituals designed to invite prosperity, gratitude and aligned flow into your everyday spiritual practice.",
    price: 15000,
    badge: "Ritual",
    image: "/images/abundance-ritual.webp",
    details: [
      "Prosperity-focused ritual guidance",
      "Simple steps for home practice",
      "Created with intention",
      "Supports gratitude and flow",
    ],
  },
  {
    slug: "good-luck-rituals",
    title: "Good Luck Rituals",
    subtitle: "One year of ritual support for blessings and luck",
    category: "ritual",
    description:
      "Good Luck Rituals created to support blessings, positivity and auspicious beginnings through focused spiritual practice.",
    price: 24000,
    badge: "Ritual",
    image: "/images/home-cards/positive-energy.webp",
    details: [
      "Effect for one year",
      "For blessings and new beginnings",
      "Positive intention practice",
      "Guided ritual format",
      "Easy to follow at home",
    ],
  },
  {
    slug: "good-health-rituals",
    title: "Good Health Rituals",
    subtitle: "Ritual support for wellness and balance",
    category: "ritual",
    description:
      "Good Health Rituals created to support wellness, calm and energetic balance through gentle guided spiritual practice.",
    seoDescription:
      "Good Health Rituals from Manisha Belvalkar support wellness, calm and energetic balance through gentle guided spiritual practice. Created with healing intention for home use.",
    price: 9999,
    badge: "Ritual",
    image: "/images/home-cards/healing-session.webp",
    details: [
      "Wellness-focused ritual guidance",
      "Supports calm and balance",
      "Gentle spiritual practice",
      "Created with healing intention",
    ],
  },
  {
    slug: "protection-rituals",
    title: "Protection Rituals",
    subtitle: "Ritual support for protection and energetic boundaries",
    category: "ritual",
    description:
      "Guided protection rituals created to support a calm, protected space and stronger energetic boundaries through focused spiritual practice.",
    price: 9999,
    badge: "Ritual",
    image: "/images/protection-ritual.webp",
    details: [
      "Protection-focused ritual guidance",
      "Supports energetic boundaries",
      "For home and personal practice",
      "Created with healing intention",
    ],
  },
  {
    slug: "tarot-reading",
    title: "Tarot Reading",
    subtitle: "Personal guidance and clarity through Tarot",
    category: "ritual",
    description:
      "A personal Tarot reading for clear, reflective guidance around your present questions, patterns and next steps.",
    seoDescription:
      "A personal Tarot reading with Dr. Manisha Belvalkar offers clear, reflective guidance on your present questions, recurring patterns and practical next steps. Book in Mumbai, Pune or online.",
    price: 24000,
    badge: "Reading",
    image: "/images/products-reference/golden-yantra-candlelight.webp",
    details: [
      "Personal Tarot guidance",
      "Clarity for present questions",
      "Reflective and intuitive reading",
      "Focused next-step guidance",
    ],
  },
  {
    slug: "whatsapp-workshops",
    title: "WhatsApp Workshops",
    subtitle: "Guided learning through WhatsApp",
    category: "book",
    description:
      "Compact WhatsApp workshops with guided messages, images, voice notes and step-by-step spiritual practice.",
    price: 999,
    badge: "Workshop",
    image: "/images/home-cards/shakti-app.webp",
    details: [
      "Guided WhatsApp format",
      "Texts, images and voice notes",
      "Step-by-step practice",
      "Easy to follow from anywhere",
    ],
  },
];

/** Category labels for the product storefront. */
export const productCategoryLabels: Record<ProductCategory, string> = {
  book: "Books & Workshops",
  oracle: "Decks",
  ritual: "Rituals & Tools",
};

/** Legacy alias — older imports may still reference `books`. */
export const books: Product[] = products;

/* ---------- Media ---------- */
export const mediaItems: MediaItem[] = [
  {
    id: "success-today",
    outlet: "Success Today",
    title: "Interview in Success Today",
    excerpt:
      "A conversation with Dr. Manisha Belvalkar on her journey, her work, and how Tarot reveals the connection between our inner world and outer reality.",
    quote:
      "As within, so without. This statement is completely accurate when it comes to Tarot reading — our outer reality reflects our inner world.",
    image: "/images/manisha/manisha-success-today-award.webp",
    href: "/images/manisha/manisha-success-today-award.webp",
  },
  {
    id: "citadel",
    outlet: "Citadel Magazine",
    title: "Feature in Citadel Magazine",
    excerpt:
      "A profile on Manisha's three decades of spiritual practice — from her early exploration of esoteric tools to becoming one of the most trusted Tarot mentors in Mumbai.",
    quote:
      "When people come to me with their problems, I hold a space where they can open their hearts and receive unconditional support.",
    image: "/images/manisha-portrait-meditation.webp",
    href: "/images/manisha-portrait-meditation.webp",
  },
  {
    id: "health-mag",
    outlet: "The Health Mag",
    title: "Article in The Health Mag",
    excerpt:
      "An exploration of energy healing and Chakra Therapy — and how balancing the body's energy centres supports holistic well-being.",
    quote:
      "Healing begins when we return to balance — across the body, mind and spirit.",
    image: "/images/manisha-article-press.webp",
    href: "/images/manisha-article-press.webp",
  },
];

/* ---------- Awards ---------- */
export interface Award {
  title: string;
  description: string;
  image: string;
}

export const awards: Award[] = [
  {
    title: "International Excellence Award",
    description:
      "Receiving the International Excellence Award for Tarot Reading from actor Sonu Sood — an honour recognising her mastery and years of dedicated service.",
    image: "/images/manisha-health-magazine.webp",
  },
];

/* ---------- Testimonials ---------- */
export const testimonials: Testimonial[] = [
  {
    name: "Lakshmi Shetty",
    role: "Restauranteer",
    text: "The impact of Manisha's coaching on my personal life and business has been nothing short of miraculous. Through her insightful guidance, I've been able to align my goals with my vision, leading to extraordinary personal growth and happiness.",
  },
  {
    name: "Priya Deshmukh",
    role: "Homemaker, Pune",
    text: "Her tarot reading was so accurate that I was moved to tears. The clarity I received about my family situation gave me peace I hadn't felt in years.",
  },
  {
    name: "Ananya Iyer",
    role: "Software Engineer, Bengaluru",
    text: "I came sceptical, I left transformed. The chakra healing sessions helped me release years of accumulated stress. My focus and energy have completely changed.",
  },
  {
    name: "Meera Kulkarni",
    role: "Entrepreneur, Nashik",
    text: "Manisha tai's guidance came at a turning point in my business. Every decision she helped me align with has only brought abundance. She is truly gifted.",
  },
  {
    name: "Rachel Fernandes",
    role: "HR Manager, Mumbai",
    text: "The space clearing for our home changed the atmosphere completely. It feels lighter, calmer, happier. My whole family noticed it within days.",
  },
  {
    name: "Kavita Joshi",
    role: "Teacher, Nagpur",
    text: "Her mentoring gave me the confidence to finally put myself first — without guilt. I have learned to honour my own journey. Grateful beyond words.",
  },
  {
    name: "Vikram Malhotra",
    role: "Business Owner, Delhi",
    text: "I consulted her during the most difficult phase of my career. Her reading was precise, practical and deeply reassuring. Things turned around within months.",
  },
  {
    name: "Sneha Patil",
    role: "Doctor, Pune",
    text: "As a doctor I value evidence, but the serenity after her healing sessions is undeniable. My sleep improved, my anxiety dissolved. A beautiful experience.",
  },
  {
    name: "Aditi Rane",
    role: "Chartered Accountant, Mumbai",
    text: "The Shri Vidya course opened a spiritual door I didn't know existed. Manishaji teaches with such patience and depth. It has become the anchor of my day.",
  },
  {
    name: "Sunita Rao",
    role: "Yoga Instructor, Bengaluru",
    text: "I recommend her to every student of mine seeking deeper inner work. Her understanding of energy is profound, and her heart is pure gold.",
  },
];

/* ---------- Shakti ---------- */
export interface ShaktiPillar {
  title: string;
  tagline: string;
  description: string;
  image: string;
}

export const shaktiIntro =
  "Shakti is the divine feminine energy within us all. Through mentoring, healing and sacred wisdom, Dr. Manisha Belvalkar guides seekers to reclaim their power, honour their journey and step into their fullest self.";

export const shaktiPillars: ShaktiPillar[] = [
  {
    title: "Honour Your Essence",
    tagline: "Honour your feminine essence",
    description:
      "A sacred space designed to feel seen, heard and understood as you navigate life's many roles.",
    image: "/images/manisha/manisha-mentoring-portrait.webp",
  },
  {
    title: "Empowerment",
    tagline: "Reclaim your inner power",
    description:
      "Practical mentoring that helps you own your voice, set loving boundaries and lead your life with confidence.",
    image: "/images/spiritual-golden-texture.webp",
  },
  {
    title: "Self Exploration",
    tagline: "Know your inner world",
    description:
      "Guided reflection for emotional balance, self-awareness and a more authentic relationship with yourself.",
    image: "/images/tarot.webp",
  },
  {
    title: "Divine Support",
    tagline: "Walk with the divine feminine",
    description:
      "Connect with the energy of the Goddesses through Shakti rituals, oracle wisdom and sacred guidance.",
    image: "/images/healing-candle-therapy.webp",
  },
];

/* ---------- Mentoring ---------- */
export interface MentoringArea extends SeoOverrides {
  slug: string;
  title: string;
  short: string;
  description: string;
  features: string[];
  image: string;
}

export const mentoringIntro =
  "Tarot is not fortune-telling — it is a mirror for self-exploration. Through one-on-one mentoring, Dr. Manisha Belvalkar helps you understand yourself, explore your patterns, find clarity and move toward lasting transformation.";

export const legacyMentoringAreas: MentoringArea[] = [
  {
    slug: "mentoring-sessions",
    title: "Mentoring Sessions",
    short: "One-on-one guidance for your life journey.",
    description:
      "Private mentoring sessions tailored to your life stage, questions and growth goals — a supportive space to move forward with clarity.",
    features: [
      "Personalised one-on-one guidance",
      "Clarity on your current life questions",
      "Actionable next steps & accountability",
    ],
    image: "/images/manisha/manisha-services-mentor.webp",
  },
  {
    slug: "tarot-mentoring",
    title: "Mentoring through Tarot",
    short: "The Tarot as a mirror for self-understanding.",
    description:
      "Use the Tarot as a profound tool for self-exploration — understand your patterns, recognise your gifts and uncover the path ahead.",
    features: [
      "Pattern recognition & self-awareness",
      "Guidance on relationships & career",
      "Empowered, conscious decision-making",
    ],
    image: "/images/tarot.webp",
  },
  {
    slug: "purification",
    title: "Purification",
    short: "Clear what no longer serves you.",
    description:
      "Sacred rituals and practices to release stuck energy, old patterns and emotional heaviness — creating space for the new.",
    features: [
      "Energetic release & cleansing rituals",
      "Emotional weight & pattern release",
      "Renewal and fresh-start guidance",
    ],
    image: "/images/healing-candle-therapy.webp",
  },
  {
    slug: "self-development",
    title: "Self Development",
    short: "A structured path to becoming your best self.",
    description:
      "Ongoing mentoring that builds emotional intelligence, confidence and life skills — supporting you as you evolve.",
    features: [
      "Confidence & emotional mastery",
      "Habit & mindset transformation",
      "Personal growth road-mapping",
    ],
    image: "/images/manisha-homepage-background.webp",
  },
  {
    slug: "self-exploration",
    title: "Self Exploration",
    short: "Journey inward to know yourself deeply.",
    description:
      "Deep-dive sessions that help you connect with your inner world, values and true desires — so you can live authentically.",
    features: [
      "Inner world & values discovery",
      "Life purpose exploration",
      "Authentic living practices",
    ],
    image: "/images/spiritual-golden-texture.webp",
  },
  {
    slug: "healing-in-mentoring",
    title: "Healing",
    short: "Mentoring that heals, not just advises.",
    description:
      "A heart-centred approach where healing energy meets practical guidance — supporting emotional and energetic wellbeing.",
    features: [
      "Emotional & energetic healing",
      "Compassionate, non-judgemental space",
      "Tools for continued self-healing",
    ],
    image: "/images/manisha-spiritual-books.webp",
  },
];

export const mentoringAreas: MentoringArea[] = [
  {
    slug: "tarot-mentoring",
    title: "Mentoring through Tarot",
    seoDescription:
      "Mentoring through Tarot with Dr. Manisha Belvalkar — a reflective space to understand your patterns, relationships and decisions, and choose with clarity.",
    short: "Use Tarot as a premium mirror for self-understanding and conscious choice.",
    description:
      "A focused mentoring experience where Tarot becomes a reflective language for your inner world. Understand patterns, relationships, decisions and the deeper energy behind your current questions.",
    features: [
      "Pattern recognition and self-awareness",
      "Guidance on relationships, career and life direction",
      "Empowered, conscious decision-making",
      "Clear next steps after every session",
    ],
    image: "/images/mentoring/three-devi-cards-by-candlelight.webp",
  },
  {
    slug: "soul-purpose-reading",
    title: "Soul Purpose Reading",
    seoTitle: "Soul Purpose Reading Mentoring",
    seoDescription:
      "A deeper soul-level mentoring session designed to illuminate your gifts, karmic themes and present path, aligning your choices with your purpose.",
    short: "Discover the higher purpose and direction of your journey.",
    description:
      "A deeper soul-level session designed to illuminate your gifts, karmic themes and present path. This reading helps you align your choices with the purpose your life is inviting you to live.",
    features: [
      "Deep insight into your soul's calling",
      "Clarity on purpose, gifts and current lessons",
      "Practical guidance for aligned action",
      "Personalised remedies and reflection points",
    ],
    image: "/images/mentoring/antique-brass-compass-on-walnut.webp",
  },
  {
    slug: "clarity-alignment",
    title: "Evolve through Clarity and Alignment",
    seoDescription:
      "A premium mentoring pathway through self-exploration, energetic clarity and practical alignment, moving you from confusion to confident direction.",
    short: "Refined guidance for specific questions and inner clarity.",
    description:
      "A premium mentoring pathway for those ready to evolve with intention. Through self-exploration, energetic clarity and practical alignment, you begin moving from confusion to confident direction.",
    features: [
      "Come with your questions",
      "Specific guidance for dealing with your situation",
      "Practical solutions for a brighter future",
      "Support for purpose-led transformation",
    ],
    image: "/images/mentoring/walking-toward-the-luminous-garden.webp",
  },
];

/* ---------- Healing ---------- */
export interface HealingService extends SeoOverrides {
  slug: string;
  title: string;
  short: string;
  description: string;
  price?: number;
  format?: string;
  features: string[];
  image: string;
  imagePosition?: string;
}

export const healingIntro =
  "Healing is the art of returning to balance. From in-person sessions to distance healing, Dr. Manisha Belvalkar offers a range of gentle, powerful practices to restore harmony across your body, mind and spirit.";

export const legacyHealingServices: HealingService[] = [
  {
    slug: "healing-sessions",
    title: "Energy Healing",
    short: "In-person energy healing.",
    price: 24000,
    format: "In person",
    description:
      "Personal healing sessions guided by Dr. Manisha Belvalkar — combining energy work, chakra alignment and intuitive insight.",
    features: [
      "Personal energy assessment",
      "Chakra & aura balancing",
      "Intuitive guidance & aftercare",
    ],
    image: "/images/energy-healing.webp",
  },
  {
    slug: "distance-healing",
    title: "Distance Healing",
    short: "Healing energy, wherever you are.",
    price: 15000,
    format: "Distance · 1 session",
    description:
      "Receive the same healing care remotely — distance healing works across any location, bringing balance and relief to you at home.",
    features: [
      "Works across any location",
      "Scheduled at your convenience",
      "Follow-up guidance included",
    ],
    image: "/images/home-cards/distance-healing.webp",
  },
  {
    slug: "chakra-healing",
    title: "Chakra Healing",
    short: "Balance and align your energy centers.",
    description:
      "Deep chakra balancing to restore flow, clear blockages and harmonize your energy body — bringing vitality, clarity and peace.",
    features: [
      "Complete chakra assessment",
      "Energy blockage clearing",
      "Personalized balancing techniques",
      "Ongoing chakra maintenance guidance",
    ],
    image: "/images/chakra-energy-diagram.webp",
  },
  {
    slug: "goddess-healing",
    title: "Goddess Healing",
    short: "Healing through divine feminine energy.",
    description:
      "Connect with the healing power of the Goddesses — receiving divine guidance, emotional healing and spiritual support through sacred feminine energy.",
    features: [
      "Divine feminine energy healing",
      "Goddess guidance & blessings",
      "Emotional & spiritual restoration",
      "Sacred practices for self-healing",
    ],
    image: "/images/shakti-healing.webp",
  },
  {
    slug: "mind-reprogramming",
    title: "Reprogramming Your Mind (Through Guided Meditation)",
    short: "Transform limiting beliefs through sacred meditation.",
    description:
      "Guided meditation practices designed to gently reprogram limiting beliefs, release mental patterns and create new pathways for positive thinking and empowered living.",
    features: [
      "Guided meditation sessions",
      "Subconscious reprogramming",
      "Release limiting beliefs",
      "Create positive mental patterns",
    ],
    image: "/images/quiet-guided-meditation-session.webp",
    imagePosition: "50% 38%",
  },
  {
    slug: "positive-energy",
    title: "Positive Energy Giving",
    short: "Fill your space and self with positive energy.",
    description:
      "Practices and rituals to raise your vibration — clearing heaviness and inviting calm, optimism and flow into daily life.",
    features: [
      "Vibration-raising techniques",
      "Daily positive-energy practices",
      "Home & space energising",
    ],
    image: "/images/home-cards/positive-energy.webp",
  },
  {
    slug: "chakra-questionnaire",
    title: "Chakra Assessment",
    short: "Begin with understanding your energy.",
    description:
      "A guided chakra assessment that reveals where your energy is balanced and where it needs attention — your starting point for healing.",
    features: [
      "Detailed chakra assessment",
      "Personal energy report",
      "Recommended healing path",
    ],
    image: "/images/home-cards/chakra-assessment.webp",
  },
];

export const healingServices: HealingService[] = [
  {
    slug: "healing-sessions",
    title: "Energy Healing",
    short: "In-person energy healing.",
    price: 24000,
    format: "In person",
    description:
      "Personal healing sessions guided by Dr. Manisha Belvalkar, combining intuitive insight, energy alignment and gentle aftercare for body, mind and spirit.",
    features: [
      "Personal energy assessment",
      "Aura and energy balancing",
      "Intuitive guidance and aftercare",
    ],
    image: "/images/energy-healing.webp",
  },
  {
    slug: "distance-healing",
    title: "Distance Healing",
    short: "Healing energy, wherever you are.",
    price: 15000,
    format: "Distance · 1 session",
    description:
      "Receive the same healing care remotely. Distance healing supports balance, relief and energetic calm from any location.",
    seoDescription:
      "Receive distance healing from Dr. Manisha Belvalkar wherever you are. This remote session supports balance, relief and energetic calm, with follow-up guidance included after your appointment.",
    features: [
      "Works across any location",
      "Scheduled at your convenience",
      "Follow-up guidance included",
    ],
    image: "/images/home-cards/distance-healing.webp",
  },
  {
    slug: "shakti-healing",
    title: "Shakti Healing",
    short: "Healing through sacred divine feminine energy.",
    price: 24000,
    format: "In person",
    description:
      "Connect with Shakti, the divine feminine force, through a healing session designed to restore emotional strength, spiritual connection and inner support.",
    features: [
      "Divine feminine energy healing",
      "Shakti guidance and blessings",
      "Emotional and spiritual restoration",
    ],
    image: "/images/shakti-healing.webp",
  },
  {
    slug: "mind-reprogramming",
    title: "Reprogramming Your Mind (Through Guided Meditation)",
    seoTitle: "Mind Reprogramming Meditation",
    short: "A longer guided meditation pathway to release limiting beliefs and create new inner patterns.",
    price: 99000,
    format: "Live online · 3 sessions",
    description:
      "A deeper guided meditation offering designed to reprogram limiting beliefs, release old mental loops and create supportive inner pathways for positive thinking, clarity and empowered living.",
    seoDescription:
      "A deeper guided meditation offering designed to reprogram limiting beliefs, release old mental loops and create supportive inner pathways for clarity.",
    features: [
      "Extended guided meditation sessions",
      "Subconscious reprogramming",
      "Release limiting beliefs",
      "Create positive mental patterns",
    ],
    image: "/images/quiet-guided-meditation-session.webp",
    imagePosition: "50% 38%",
  },
];

/* ---------- Transformation ---------- */
export interface TransformationMonth {
  month: number;
  title: string;
  description: string;
}

export const transformationProgram = {
  slug: "transformation",
  title: "Journey from a Woman to Goddess",
  tagline: "Women Empowerment — a premium flagship journey of personal transformation",
  description:
    "A guided 6-month transformation journey designed for women ready to deeply change their life. Through monthly mentoring, healing, tarot insight and empowerment practices, you will move from where you are to who you are meant to be — stepping into your power, purpose and fullest expression.",
  price: "By consultation",
  duration: "6-month guided program",
  months: [
    {
      month: 1,
      title: "Self Discovery",
      description:
        "Understand who you are at your core — your values, gifts and current energy landscape.",
    },
    {
      month: 2,
      title: "Healing",
      description:
        "Release old patterns, emotional weight and energy blocks that have been holding you back.",
    },
    {
      month: 3,
      title: "Pattern Recognition",
      description:
        "See the repeating patterns in your life and learn how to consciously change them.",
    },
    {
      month: 4,
      title: "Empowerment",
      description:
        "Reclaim your voice, your power and your confidence to make aligned decisions.",
    },
    {
      month: 5,
      title: "Self Development",
      description:
        "Build the habits, mindset and skills that sustain growth beyond the program.",
    },
    {
      month: 6,
      title: "Integration",
      description:
        "Integrate everything — walk into your transformed life with clarity and grace.",
    },
  ],
};

/* ---------- Online Courses ---------- */
export interface OnlineCourse {
  slug: string;
  title: string;
  duration: string;
  level: string;
  description: string;
  highlights: string[];
  image: string;
}

export const onlineCourses: OnlineCourse[] = [
  {
    slug: "tarot-course",
    title: "Tarot Course",
    duration: "Self-paced online course",
    level: "Beginner to Advanced",
    description:
      "Learn to read the Tarot with confidence — from the meanings of the cards to conducting meaningful readings for yourself and others.",
    highlights: [
      "Complete card meanings & spreads",
      "Intuitive reading techniques",
      "Practice readings with feedback",
      "Certificate on completion",
    ],
    image: "/images/tarot.webp",
  },
  {
    slug: "angel-course",
    title: "Angel Course",
    duration: "Self-paced online course",
    level: "All levels",
    description:
      "Connect with angelic guidance and learn to receive clear, loving messages for yourself and others — a course for the heart.",
    highlights: [
      "Understanding angelic guidance",
      "Oracle & angel card practice",
      "Meditations for connection",
      "Daily guidance rituals",
    ],
    image: "/images/spiritual-golden-texture.webp",
  },
];

/* ---------- App ---------- */
export interface AppFeature {
  title: string;
  description: string;
}

export const appName = "SHAKTI App";
export const appTagline =
  "Your spiritual companion — guidance, healing and wisdom in your pocket.";
export const appFeatures: AppFeature[] = [
  {
    title: "Daily Guidance",
    description: "Oracle card of the day, affirmations and rituals.",
  },
  {
    title: "Book Sessions",
    description: "Schedule mentoring, healing and readings in one tap.",
  },
  {
    title: "Track Your Journey",
    description: "Journal your growth and revisit your transformation.",
  },
  {
    title: "Community",
    description: "Connect with a like-hearted community of seekers.",
  },
];

/* ---------- Community ---------- */
export interface CommunityPillar {
  title: string;
  description: string;
}

export const communityIntro =
  "Growth is magical together. Join a like-hearted circle for moon-cycle guidance, remedies, festive wisdom and member-only offerings.";
export const communityPillars: CommunityPillar[] = [
  {
    title: "Monthly Moon Cycle Based Guidance",
    description:
      "Receive monthly guidance aligned with the moon cycle for reflection, intention and spiritual rhythm.",
  },
  {
    title: "Tips and Remedies",
    description: "Practical spiritual tips and simple remedies shared for everyday clarity and balance.",
  },
  {
    title: "Members Only offerings",
    description: "Access special offerings, updates and community-only guidance created for members.",
  },
  {
    title: "Guidance for Festive Occasions",
    description: "Receive timely guidance, rituals and remedies for important festive occasions.",
  },
];

/* ---------- Live ---------- */
export interface LiveEvent {
  title: string;
  description: string;
  format: string;
}

export const liveEvents: LiveEvent[] = [
  {
    title: "Online Sessions",
    description:
      "Live one-on-one and small-group sessions held online — Tarot, healing and mentoring from anywhere.",
    format: "Live · Online",
  },
  {
    title: "Online Workshop — Live",
    description:
      "Interactive live workshops on Tarot, Shakti, healing and self-development with guided practice.",
    format: "Live · Group",
  },
];

/* ---------- Footer / legal ---------- */
export const disclaimer = [
  "The services and courses offered on this website, including Tarot readings, Vastu consultations, Astrology, Numerology, Energy Healing, and other related offerings, are intended for personal growth, spiritual exploration, and general guidance.",
  "These services do not replace professional advice in medical, legal, financial, or psychological matters. Always consult a licensed professional for any concerns in these areas.",
  "Results and experiences may vary based on individual circumstances and effort. While every effort is made to provide accurate and insightful guidance, the outcomes are not guaranteed, and the user is responsible for their own decisions and actions.",
  "By using this website and availing of its services, you acknowledge and agree that these offerings are for informational and self-improvement purposes only.",
];

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Shakti", href: "/shakti" },
  { label: "Mentoring", href: "/mentoring" },
  { label: "Healing", href: "/healing" },
  { label: "Courses", href: "/courses" },
  { label: "Products", href: "/products" },
  { label: "Community", href: "/community" },
  { label: "Contact", href: "/contact" },
];

export const footerLinks = [
  { label: "About", href: "/about" },
  { label: "Media", href: "/media" },
  { label: "App", href: "/app" },
  { label: "Live", href: "/live" },
];
