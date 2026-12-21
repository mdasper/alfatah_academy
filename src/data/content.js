/**
 * @typedef {Object} BrandConfig
 * @property {string} name
 * @property {string} shortName
 * @property {string} tagline
 * @property {string} description
 * @property {string} logo
 * @property {string} copyright
 */

/**
 * @typedef {Object} BoardItem
 * @property {string} id
 * @property {string} name
 * @property {string} short
 * @property {string} description
 * @property {string} [levelGroup]
 */

/**
 * @typedef {Object} SubjectItem
 * @property {string} id
 * @property {string} name
 * @property {string} emoji
 * @property {string} image
 * @property {string} group
 * @property {string} boards
 * @property {string} grades
 * @property {boolean} confirm
 */

/**
 * @typedef {Object} LanguageItem
 * @property {string} id
 * @property {string} name
 * @property {string} nativeName
 * @property {string} script
 * @property {string} [dir]
 * @property {string} [lang]
 * @property {string} image
 * @property {string} short
 */

/**
 * @typedef {Object} SpecialCourseItem
 * @property {string} id
 * @property {string} title
 * @property {string} category
 * @property {string} duration
 * @property {string} [levels]
 * @property {string} emoji
 * @property {string} short
 * @property {string} image
 */

export const siteContent = {
  /** @type {BrandConfig} */
  brand: {
    name: "Alfath Online Tutoring Private Limited",
    shortName: "Alfath",
    tagline: "Empowering Students Through Quality Education",
    signOff: "ALFATH: Empowering Students Through Quality Education!",
    description:
      "We are pleased to offer a wide range of online learning programmes for students from Grade 4 to Grade 12, along with specialised language and skill-development courses.",
    mission:
      "At Alfath, our mission is to make quality education accessible through structured learning programmes, experienced faculty and personalised academic support.",
    logo: "/images/alfatah-logo.webp",
    copyright: `© ${new Date().getFullYear()} Alfath Online Tutoring Private Limited. All rights reserved.`,
  },

  navLinks: [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Courses", path: "/courses" },
    { label: "Faculty", path: "/faculty" },
    { label: "Reviews", path: "/reviews" },
    { label: "Contact", path: "/contact" },
  ],

  navCta: {
    label: "Enquire Now",
    path: "/contact",
  },

  contact: {
    phone: "+91 86107 78845",
    email: "alfathonlinetutoring@gmail.com",
    modeLabel: "Online classes: anywhere",
    whatsappUrl:
      "https://wa.me/918610778845?text=Hello%20Alfath%20Online%20Tutoring%20Private%20Limited%2C%20I%20would%20like%20to%20enquire%20about%20your%20courses.",
  },

  socials: [
    {
      name: "Instagram",
      href: "https://www.instagram.com/alfath_online_tutoring.pvt.ltd?evlk=MXZmbTJ0ODUwMGpi",
      icon: "instagram",
    },
    {
      name: "Facebook",
      href: "https://www.facebook.com/share/1MLwBBKcC9/",
      icon: "facebook",
    },
    {
      name: "WhatsApp",
      href: "https://wa.me/918610778845",
      icon: "whatsapp",
    },
  ],

  /** @type {BoardItem[]} */
  boards: [
    {
      id: "cbse",
      name: "CBSE",
      short: "CBSE",
      description: "Structured online tuition aligned with NCERT & CBSE frameworks.",
    },
    {
      id: "tn-state",
      name: "Tamil Nadu State Board",
      short: "TN State",
      description: "Dedicated Samacheer Kalvi & State Board academic support.",
    },
    {
      id: "icse",
      name: "ICSE",
      short: "ICSE",
      description: "Concept-focused guidance tailored to ICSE curriculum standards.",
    },
    {
      id: "igcse-o",
      name: "IGCSE (O Level)",
      short: "IGCSE O",
      description: "Cambridge IGCSE O Level online tutoring across core subjects.",
      levelGroup: "IGCSE",
    },
    {
      id: "igcse-a",
      name: "IGCSE (A Level)",
      short: "IGCSE A",
      description: "Cambridge A Level academic support and exam preparation.",
      levelGroup: "IGCSE",
    },
  ],

  gradeBands: [
    { id: "4-5", label: "Grade 4–5", title: "Primary Foundation" },
    { id: "6-8", label: "Grade 6–8", title: "Middle School" },
    { id: "9-10", label: "Grade 9–10", title: "Secondary" },
    { id: "11-12", label: "Grade 11–12", title: "Higher Secondary" },
  ],

  /** @type {SubjectItem[]} */
  subjects: [
    {
      id: "mathematics",
      name: "Mathematics",
      emoji: "🧮",
      image: "/images/math-board.webp",
      group: "Core",
      boards: "all",
      grades: "Grade 4 to 12",
      confirm: false,
    },
    {
      id: "science",
      name: "Science",
      emoji: "🔬",
      image: "/images/science-lab.webp",
      group: "Core",
      boards: "all",
      grades: "Grade 4 to 12",
      confirm: false,
    },
    {
      id: "physics",
      name: "Physics",
      emoji: "⚡",
      image: "/images/physics-study.webp",
      group: "Science streams",
      boards: "all",
      grades: "Grade 4 to 12",
      confirm: true,
    },
    {
      id: "chemistry",
      name: "Chemistry",
      emoji: "⚗️",
      image: "/images/sunlit-class.webp",
      group: "Science streams",
      boards: "all",
      grades: "Grade 4 to 12",
      confirm: true,
    },
    {
      id: "biology",
      name: "Biology",
      emoji: "🧬",
      image: "/images/biology-study.webp",
      group: "Science streams",
      boards: "all",
      grades: "Grade 4 to 12",
      confirm: true,
    },
    {
      id: "social-science",
      name: "Social Science",
      emoji: "🌍",
      image: "/images/teacher-students.webp",
      group: "Core",
      boards: "all",
      grades: "Grade 4 to 12",
      confirm: false,
    },
    {
      id: "accountancy",
      name: "Accountancy",
      emoji: "📒",
      image: "/images/accountancy-ledger.webp",
      group: "Commerce",
      boards: "all",
      grades: "Higher grades (confirm)",
      confirm: true,
    },
    {
      id: "business-studies",
      name: "Business Studies",
      emoji: "💼",
      image: "/images/group-study.webp",
      group: "Commerce",
      boards: "all",
      grades: "Higher grades (confirm)",
      confirm: true,
    },
    {
      id: "economics",
      name: "Economics",
      emoji: "📊",
      image: "/images/economics-charts.webp",
      group: "Commerce",
      boards: "all",
      grades: "Higher grades (confirm)",
      confirm: true,
    },
  ],

  /** @type {LanguageItem[]} */
  languages: [
    {
      id: "tamil",
      name: "Tamil",
      nativeName: "தமிழ்",
      script: "Tamil",
      lang: "ta",
      image: "/images/english-books.webp",
      short: "Structured online Tamil language learning for school and fluency.",
    },
    {
      id: "arabic",
      name: "Arabic",
      nativeName: "العربية",
      script: "Arabic",
      dir: "rtl",
      lang: "ar",
      image: "/images/arabic-study.webp",
      short: "Guided Arabic reading, writing, and foundational comprehension.",
    },
    {
      id: "hindi",
      name: "Hindi",
      nativeName: "हिन्दी",
      script: "Devanagari",
      lang: "hi",
      image: "/images/hindi-notebook.webp",
      short: "Online Hindi language support for grammar, reading, and writing.",
    },
    {
      id: "french",
      name: "French",
      nativeName: "Français",
      script: "Latin",
      lang: "fr",
      image: "/images/french-study.webp",
      short: "Interactive French language tuition for school and beginners.",
    },
  ],

  /** @type {SpecialCourseItem[]} */
  specialCourses: [
    {
      id: "tamil-reading-writing",
      title: "Tamil Reading and Writing Master Course",
      category: "Special Courses",
      duration: "3 Months",
      fee: "₹5,999",
      emoji: "✏️",
      short: "A focused 3-month programme to build confident Tamil reading and writing skills.",
      image: "/images/english-books.webp",
    },
    {
      id: "english-grammar-master",
      title: "English Grammar Master Class",
      category: "Special Courses",
      duration: "2 Months",
      fee: "₹4,999",
      emoji: "📘",
      short: "A structured 2-month master class covering core English grammar rules and usage.",
      image: "/images/student-desk.webp",
    },
    {
      id: "spoken-english",
      title: "Spoken English Course",
      category: "Special Courses",
      duration: "3 Months",
      fee: "₹5,999",
      emoji: "🗣️",
      short: "Guided speaking practice to help students communicate clearly and confidently.",
      image: "/images/spoken-english.webp",
    },
    {
      id: "neet-jee-foundation",
      title: "NEET and JEE Foundation Course",
      category: "Special Courses",
      duration: "4 Months",
      fee: "₹8,999",
      emoji: "🧪",
      short: "Early conceptual foundation in Science and Mathematics for NEET and JEE aspirants.",
      image: "/images/neet-jee.webp",
    },
    {
      id: "abacus-programme",
      title: "Abacus Programme",
      category: "Special Courses",
      duration: "Levels 1 to 10",
      levels: "Levels 1 to 10",
      fee: "₹2,000 / level",
      emoji: "🧮",
      short: "Progressive mental arithmetic training structured across Levels 1 to 10.",
      image: "/images/abacus-beads.webp",
    },
    {
      id: "vedic-mathematics",
      title: "Vedic Mathematics",
      category: "Special Courses",
      duration: "On enquiry",
      fee: "Fee on enquiry",
      emoji: "⚡",
      short: "Fast, logical calculation techniques to boost speed and confidence in maths.",
      image: "/images/vedic-maths.webp",
    },
    {
      id: "aptitude-logical-reasoning",
      title: "Aptitude & Logical Reasoning Course",
      category: "Special Courses",
      duration: "3 Months",
      fee: "Fee on enquiry",
      emoji: "🧠",
      short: "Structured aptitude and logical reasoning training designed for competitive exams.",
      image: "/images/aptitude-reasoning.jpg",
    },
  ],

  programmes: [
    {
      id: "school-tuition",
      title: "School Tuition",
      emoji: "📘",
      description: "Structured online classes for Grade 4 to Grade 12 across 4 major boards.",
      highlights: ["CBSE, TN State, ICSE, IGCSE", "9 Core & Stream Subjects", "Personalised Support"],
      image: "/images/school-tuition.webp",
      filterValue: "School Tuition",
    },
    {
      id: "language-courses",
      title: "Language Courses",
      emoji: "🗣️",
      description: "Specialised online language programmes in Tamil, Arabic, Hindi, and French.",
      highlights: ["Tamil (தமிழ்) & Arabic (العربية)", "Hindi (हिन्दी) & French", "Structured Progression"],
      image: "/images/language-courses.webp",
      filterValue: "Language Courses",
    },
    {
      id: "special-courses",
      title: "Special Courses",
      emoji: "🚀",
      description: "Skill-development courses including Abacus, Vedic Maths, English, and NEET/JEE Foundation.",
      highlights: ["Abacus (Levels 1–10) & Vedic Maths", "3-Month Master Classes", "NEET & JEE Foundation"],
      image: "/images/campus-hall.webp",
      filterValue: "Special Courses",
    },
  ],

  faq: [
    {
      q: "Which grades are covered at Alfath Online Tutoring Academy?",
      a: "We offer online school tuition programmes for students from Grade 4 to Grade 12, along with language and skill-development courses.",
    },
    {
      q: "Which education boards do you support?",
      a: "We support CBSE, Tamil Nadu State Board, ICSE, and IGCSE (both O Level and A Level).",
    },
    {
      q: "Are all classes conducted online?",
      a: "Yes. Alfath is an online tutoring academy, allowing students to learn from home with structured programmes and personalised support.",
    },
    {
      q: "Which languages and special courses are available?",
      a: "We offer Tamil, Arabic, Hindi, and French, plus Tamil Reading & Writing (3 months), English Grammar (3 months), Spoken English, NEET & JEE Foundation, Abacus (Levels 1–10), and Vedic Mathematics.",
    },
    {
      q: "What are the fees and batch timings?",
      a: "Please contact us via the enquiry form or WhatsApp, and our team will share the fee structure and available batch timings.",
    },
    {
      q: "How do I enquire or register for a course?",
      a: "Click 'Enquire Now' on any course card or visit our Contact page to submit your details. Our team will reach out shortly.",
    },
  ],

  footerColumns: {
    programmes: [
      { label: "School Tuition (Grade 4–12)", path: "/courses?programme=School%20Tuition" },
      { label: "Language Courses", path: "/courses?programme=Language%20Courses" },
      { label: "Special Courses", path: "/courses?programme=Special%20Courses" },
      { label: "NEET & JEE Foundation", path: "/courses/neet-jee-foundation" },
      { label: "Abacus (Levels 1–10)", path: "/courses/abacus-programme" },
    ],
    boards: [
      { label: "CBSE", path: "/courses?board=cbse" },
      { label: "Tamil Nadu State Board", path: "/courses?board=tn-state" },
      { label: "ICSE", path: "/courses?board=icse" },
      { label: "IGCSE (O & A Level)", path: "/courses?board=igcse-o" },
    ],
  },

  // Faculty departments & sample placeholders (replace with real staff data)
  facultyDepartments: [
    "All",
    "Mathematics",
    "Science & Streams",
    "Social Science",
    "Commerce",
    "Languages",
    "Skills & Foundation",
  ],

  facultyMembers: [
    { id: "angelin", initials: "AN", name: "Angelin", department: "Mathematics", subject: "Senior Math Faculty", isSample: false },
    { id: "naseeha", initials: "NA", name: "Naseeha", department: "Skills & Foundation", subject: "Abacus and Math Faculty", isSample: false },
    { id: "shabirnisha", initials: "SH", name: "Shabirnisha", department: "Science & Streams", subject: "Chemistry Faculty", isSample: false },
    { id: "swetha", initials: "SW", name: "Swetha", department: "Science & Streams", subject: "Physics Faculty", isSample: false },
    { id: "aisha", initials: "AI", name: "Aisha", department: "Science & Streams", subject: "Science Faculty", isSample: false },
  ],

  pages: {
    home: {
      title: "Home",
      stats: [
        { value: 4, suffix: "", label: "Boards Supported", icon: "GraduationCap" },
        { value: 4, suffix: "", label: "Language Courses", icon: "Globe" },
        { value: 6, suffix: "", label: "Special Courses", icon: "Trophy" },
        { value: 12, suffix: "", prefix: "4–", label: "Grades Covered", icon: "BookOpen" },
        { value: 20, suffix: "+", label: "Educators (Confirm)", icon: "Users" },
      ],
    },
    about: {
      title: "About",
      hero: {
        breadcrumb: "About",
        titleBefore: "About",
        titleAccent: "Alfath",
        titleAfter: "Online Academy",
        subtitle: "Empowering Students Through Quality Education.",
      },
    },
    courses: {
      title: "Courses",
      hero: {
        breadcrumb: "Courses",
        titleBefore: "Our",
        titleAccent: "Courses",
        titleAfter: "& Programmes",
        subtitle:
          "Online learning programmes for students from Grade 4 to Grade 12, along with specialised language and skill-development courses.",
      },
    },
    faculty: {
      title: "Faculty",
      hero: {
        breadcrumb: "Faculty",
        titleBefore: "Our",
        titleAccent: "Experienced",
        titleAfter: "Faculty",
        subtitle: "40+ dedicated mentors & educators delivering personalised academic support.",
      },
    },
    contact: {
      title: "Contact",
      hero: {
        breadcrumb: "Contact",
        titleBefore: "Enquire",
        titleAccent: "Online",
        titleAfter: "Today",
        subtitle: "Share your grade, board, or course interest and our team will contact you shortly.",
      },
    },
  },
};

/**
 * Unified course catalog built directly from subjects, languages, and specialCourses.
 */
export function getAllCatalogCourses() {
  const schoolCards = siteContent.subjects.map((s) => ({
    id: `tuition-${s.id}`,
    title: `${s.name} — Online Tuition`,
    category: "School Tuition",
    boardLabel: "CBSE · TN State · ICSE · IGCSE",
    grade: s.grades,
    duration: "Academic Year",
    fee: "Fee on enquiry",
    emoji: s.emoji,
    image: s.image,
    short: `Structured online ${s.name} tuition aligned with your school board.`,
    queryParams: `programme=School%20Tuition&subject=${encodeURIComponent(s.name)}`,
  }));

  const languageCards = siteContent.languages.map((l) => ({
    id: `lang-${l.id}`,
    title: `${l.name} (${l.nativeName})`,
    category: "Language Courses",
    boardLabel: "All Levels",
    grade: "Language Programme",
    duration: "On enquiry",
    fee: "Fee on enquiry",
    emoji: "🗣️",
    image: l.image,
    short: l.short,
    queryParams: `programme=Language%20Courses&course=${encodeURIComponent(l.name)}`,
  }));

  const specialCards = siteContent.specialCourses.map((c) => ({
    id: c.id,
    title: c.title,
    category: "Special Courses",
    boardLabel: "Skill Development",
    grade: c.levels || "Special Programme",
    duration: c.duration,
    fee: c.fee || "Fee on enquiry",
    emoji: c.emoji,
    image: c.image,
    short: c.short,
    queryParams: `programme=Special%20Courses&course=${encodeURIComponent(c.title)}`,
  }));

  return [...schoolCards, ...languageCards, ...specialCards];
}
