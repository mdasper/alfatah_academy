export const siteContent = {
  brand: {
    name: "Alfatah Academy",
    shortName: "ALFATAH",
    tagline: "Learn. Grow. Lead.",
    description:
      "A premier tuition academy nurturing academic excellence from Class 1 to 12 with 20+ dedicated mentors and curated online programs.",
    copyright: `© ${new Date().getFullYear()} Alfatah Academy. All rights reserved.`,
  },

  navLinks: [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Courses", path: "/courses" },
    { label: "Faculty", path: "/faculty" },
    { label: "Contact", path: "/contact" },
  ],

  navCta: {
    label: "Book Free Demo",
    path: "/contact",
  },

  footerCta: {
    eyebrow: "Begin Your Journey",
    heading: "Ready to Achieve Academic Excellence?",
    subtext:
      "Book a free demo class and get personalised guidance from our expert tutors.",
    buttonLabel: "Book Your Free Demo",
    buttonPath: "/contact",
  },

  footerColumns: {
    courses: [
      { label: "Primary Foundation (Class 1–5)", path: "/courses" },
      { label: "Middle School Mastery (Class 6–8)", path: "/courses" },
      { label: "Matric & O-Level Prep (Class 9–10)", path: "/courses" },
      { label: "FSc & A-Level Track (Class 11–12)", path: "/courses" },
      { label: "Live Online Cohorts", path: "/courses" },
    ],
  },

  contact: {
    address: "14-B Knowledge Avenue, Gulberg III, Lahore",
    phone: "+92 300 1234567",
    email: "admissions@alfatahacademy.edu.pk",
    timings: "Mon – Sat: 8:00 AM – 8:00 PM",
    whatsappUrl: "https://wa.me/923001234567?text=Hello%20Alfatah%20Academy%2C%20I%20would%20like%20to%20book%20a%20free%20demo%20class.",
  },

  socials: [
    { name: "Instagram", href: "https://instagram.com", icon: "instagram" },
    { name: "Facebook", href: "https://facebook.com", icon: "facebook" },
    { name: "YouTube", href: "https://youtube.com", icon: "youtube" },
    { name: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" },
  ],

  pages: {
    home: {
      title: "Home",
      hero: {
        badge: "Class 1–12  |  Online and Offline Tuition",
        headlineBefore: "Empower Your Learning Journey with",
        headlineAccent: "Expert Tutoring",
        headlineAfter: "and Guaranteed Student Success",
        subtitle:
          "Personalised coaching for students from Class 1 to 12, led by 20+ experienced educators and backed by proven results.",
        primaryCta: "Enroll Now",
        secondaryCta: "Explore Courses",
        heroImage:
          "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80",
        heroImageAlt: "Smiling teacher guiding students around a study table",
        avatars: [
          "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=160&q=80",
          "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=160&q=80",
          "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=160&q=80",
          "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80",
        ],
        trustItems: ["20+ Expert Teachers", "3+ Online Courses"],
        floatingCards: {
          teachers: "20+ Expert Teachers",
          online: "Online Classes Available",
        },
      },
      subjects: {
        eyebrow: "What We Teach",
        title: "Subjects and",
        accent: "Courses",
        items: [
          { name: "Mathematics", grade: "Class 1–12", icon: "Calculator" },
          { name: "Science", grade: "Class 1–12", icon: "FlaskConical" },
          { name: "English", grade: "Class 1–12", icon: "BookOpen" },
          { name: "Tamil", grade: "Class 1–12", icon: "Languages" },
          { name: "Social Science", grade: "Class 1–12", icon: "Globe" },
          { name: "Computer", grade: "Class 1–12", icon: "Laptop" },
        ],
      },
      popularCourses: {
        eyebrow: "Our Programs",
        title: "Popular",
        accent: "Courses",
        ctaLabel: "View All Courses",
        items: [
          {
            id: "math-mastery",
            title: "Mathematics Mastery, Class 9–10",
            grade: "Class 9–10",
            image:
              "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80",
            tutorName: "Prof. Tariq Mahmood",
            tutorSubject: "Senior Mathematics",
            tutorAvatar:
              "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=160&q=80",
            rating: "4.9",
            duration: "10 Months",
            timing: "Mon–Fri · 4:00 PM",
          },
          {
            id: "science-foundations",
            title: "Science Foundations, Class 6–8",
            grade: "Class 6–8",
            image:
              "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80",
            tutorName: "Ms. Ayesha Siddiqui",
            tutorSubject: "Physics & Chemistry",
            tutorAvatar:
              "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=160&q=80",
            rating: "4.9",
            duration: "9 Months",
            timing: "Mon–Fri · 5:30 PM",
          },
          {
            id: "spoken-english",
            title: "Spoken English and Grammar, Class 1–12",
            grade: "Class 1–12",
            image:
              "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=800&q=80",
            tutorName: "Mrs. Nadia Farooq",
            tutorSubject: "English & Rhetoric",
            tutorAvatar:
              "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=160&q=80",
            rating: "5.0",
            duration: "6 Months",
            timing: "Sat–Sun · 11:00 AM",
          },
        ],
      },
      whyChooseUs: {
        eyebrow: "The Alfatah Difference",
        title: "Why Parents",
        accent: "Trust",
        titleAfter: "Alfatah Academy",
        description:
          "We combine structured academic rigor with warm, individual mentorship so every student feels seen, supported, and inspired to excel.",
        ctaLabel: "About Our Academy",
        ratingBadge: "4.9/5",
        ratingLabel: "Parent Satisfaction",
        features: [
          {
            number: "01",
            title: "Experienced Faculty",
            description:
              "20+ vetted subject specialists who simplify complex concepts and nurture genuine curiosity.",
            icon: "GraduationCap",
          },
          {
            number: "02",
            title: "Small Batches",
            description:
              "Intimate class sizes ensure every student receives direct attention, feedback, and encouragement.",
            icon: "Users",
          },
          {
            number: "03",
            title: "Regular Tests & Progress Reports",
            description:
              "Weekly assessments and transparent parent updates keep learning measurable and stress-free.",
            icon: "ClipboardCheck",
          },
          {
            number: "04",
            title: "Online and Offline Modes",
            description:
              "Flexible in-campus classrooms and interactive live online cohorts built to the same high standard.",
            icon: "Laptop",
          },
        ],
      },
      stats: [
        { value: 20, suffix: "+", label: "Expert Staff", icon: "GraduationCap", decimals: 0 },
        { value: 3, suffix: "+", label: "Online Courses", icon: "Video", decimals: 0 },
        { value: 10000, suffix: "+", label: "Students Taught", icon: "Users", decimals: 0 },
        { value: 95, suffix: "%", label: "Success Rate", icon: "Trophy", decimals: 0 },
        { value: 4.9, suffix: "/5", label: "Average Rating", icon: "Star", decimals: 1 },
      ],
      marquee: [
        "Mathematics",
        "Science",
        "English",
        "Tamil",
        "Social Science",
        "Computer",
      ],
      testimonials: {
        eyebrow: "Success Stories",
        title: "What Our",
        accent: "Students Say",
        items: [
          {
            name: "Zoya Tariq",
            grade: "Class 10 · Matriculation",
            rating: 5,
            photo:
              "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=500&q=80",
            quote:
              "Before joining Alfatah Academy, Mathematics felt overwhelming. My mentor broke every chapter down into clear steps, and I scored 98% in my board exams.",
            thumbs: [
              "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=300&q=80",
              "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=300&q=80",
            ],
          },
          {
            name: "Hamza Raza",
            grade: "Class 12 · FSc Pre-Engineering",
            rating: 5,
            photo:
              "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=500&q=80",
            quote:
              "The small batch size made all the difference. I could ask questions freely without hesitation, and the weekly tests kept me ahead all year.",
            thumbs: [
              "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=300&q=80",
              "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=300&q=80",
            ],
          },
          {
            name: "Amina Khalid",
            grade: "Class 8 · Science & English",
            rating: 5,
            photo:
              "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80",
            quote:
              "The online classes feel just as warm and interactive as being in the classroom. My confidence in Spoken English grew within the first month.",
            thumbs: [
              "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=300&q=80",
              "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=300&q=80",
            ],
          },
          {
            name: "Bilal Ahmed",
            grade: "Class 11 · Computer Science",
            rating: 5,
            photo:
              "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80",
            quote:
              "Every teacher here genuinely cares about your progress. The monthly parent-teacher feedback sessions kept my family completely informed.",
            thumbs: [
              "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80",
              "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=300&q=80",
            ],
          },
        ],
      },
    },
    about: {
      title: "About",
      hero: {
        breadcrumb: "About",
        titleBefore: "About",
        titleAccent: "Alfatah",
        titleAfter: "Academy",
        subtitle: "Nurturing young minds with discipline, care and excellence.",
      },
      story: {
        eyebrow: "Our Story",
        title: "A Legacy of",
        accent: "Learning",
        since: "Since 2014",
        mainImage:
          "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=900&q=80",
        mainImageAlt: "Teacher mentoring students in a warm classroom",
        secondaryImage:
          "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=600&q=80",
        secondaryImageAlt: "Focused student studying with books",
        paragraphs: [
          "Founded with a singular conviction—that every child deserves patient, structured, and inspiring mentorship—Alfatah Academy has grown from a single classroom into a trusted academic home for families across the city.",
          "Our 20+ educators don't just cover syllabi; they diagnose learning gaps, build foundational confidence, and cultivate habits of independent thinking from Class 1 through Class 12.",
          "Whether in our sunlit campus rooms or our live online cohorts, we maintain small batch sizes so no question goes unheard and every milestone is celebrated.",
        ],
        founderQuote:
          "“Education is not the filling of a vessel, but the lighting of a steady, lifelong flame.”",
        founderName: "Prof. Abdul Rehman",
        founderRole: "Founder & Principal, Alfatah Academy",
        stats: ["20+ Staff", "Class 1–12", "3+ Online Courses"],
      },
      visionMission: {
        eyebrow: "Purpose & Direction",
        title: "Vision &",
        accent: "Mission",
        items: [
          {
            number: "01",
            title: "Our Vision",
            icon: "Eye",
            text: "To be the most trusted editorial-grade learning institution where academic rigor meets genuine warmth—shaping confident, curious, and principled young leaders.",
          },
          {
            number: "02",
            title: "Our Mission",
            icon: "Target",
            text: "To deliver personalised Class 1–12 tuition through vetted subject specialists, small-group attention, weekly progress tracking, and accessible live online programs.",
          },
        ],
      },
      timeline: {
        eyebrow: "Milestones",
        title: "Our",
        accent: "Journey",
        milestones: [
          {
            year: "2014",
            title: "The First Classroom",
            text: "Opened our doors with 18 students and 3 dedicated teachers committed to concept-first tuition.",
          },
          {
            year: "2017",
            title: "Expanded to Class 1–12",
            text: "Introduced dedicated Matric, O-Level, and FSc/A-Level tracks with specialized science and math faculty.",
          },
          {
            year: "2020",
            title: "Live Online Cohorts",
            text: "Launched interactive online courses, bringing Alfatah's structured mentorship to students beyond campus.",
          },
          {
            year: "2023",
            title: "20+ Expert Educators",
            text: "Grew our academic team to over 20 subject specialists and crossed 10,000+ students mentored.",
          },
          {
            year: "2025",
            title: "Modern Learning Campus",
            text: "Upgraded our Gulberg III campus with smart classrooms, a quiet study library, and parent progress portals.",
          },
        ],
      },
      values: {
        eyebrow: "Core Principles",
        title: "Our",
        accent: "Values",
        items: [
          {
            title: "Discipline",
            icon: "Compass",
            text: "Consistent study routines, punctual feedback, and structured exam preparation.",
          },
          {
            title: "Excellence",
            icon: "Award",
            text: "High academic standards paired with clear, step-by-step conceptual mastery.",
          },
          {
            title: "Care",
            icon: "Heart",
            text: "A safe, encouraging environment where every student's pace is respected.",
          },
          {
            title: "Integrity",
            icon: "ShieldCheck",
            text: "Honest progress reporting to parents and genuine mentorship without shortcuts.",
          },
        ],
      },
      gallery: {
        eyebrow: "Campus Life",
        title: "Facilities",
        accent: "Gallery",
        images: [
          {
            src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80",
            caption: "Collaborative Study Tables",
            aspect: "aspect-[4/5]",
          },
          {
            src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80",
            caption: "Interactive Math Sessions",
            aspect: "aspect-[4/3]",
          },
          {
            src: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=900&q=80",
            caption: "Science & Lab Demonstrations",
            aspect: "aspect-[1/1]",
          },
          {
            src: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=900&q=80",
            caption: "Quiet Reading & Library Corner",
            aspect: "aspect-[4/5]",
          },
          {
            src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80",
            caption: "Small-Group Mentorship",
            aspect: "aspect-[4/3]",
          },
          {
            src: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=900&q=80",
            caption: "Bright Sunlit Classrooms",
            aspect: "aspect-[1/1]",
          },
          {
            src: "https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=900&q=80",
            caption: "Live Online Studio Setup",
            aspect: "aspect-[4/3]",
          },
          {
            src: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=900&q=80",
            caption: "Weekly Assessment Hall",
            aspect: "aspect-[4/5]",
          },
        ],
      },
    },
    courses: {
      title: "Courses",
      hero: {
        breadcrumb: "Courses",
        titleBefore: "Our",
        titleAccent: "Courses",
        titleAfter: "",
        subtitle: "Structured programs for every grade, in class and online.",
      },
      categories: [
        "All",
        "Primary (1–5)",
        "Middle (6–8)",
        "High (9–10)",
        "Higher Secondary (11–12)",
        "Online",
      ],
      catalog: [
        {
          id: "primary-foundation",
          title: "Primary All-Subjects Foundation",
          grade: "Class 1–5",
          category: "Primary (1–5)",
          subjects: ["English", "Mathematics", "Science"],
          duration: "10 Months",
          timing: "Mon–Fri · 3:30 PM",
          fee: "?8,500 / mo",
          rating: "4.9",
          image:
            "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80",
          tutorName: "Ms. Sana Javed",
          tutorAvatar:
            "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=160&q=80",
          description:
            "A warm, structured foundation building reading fluency, mental math, and scientific curiosity for young learners.",
          syllabus: [
            "Phonics, reading comprehension & neat handwriting",
            "Core arithmetic, fractions & word-problem logic",
            "Activity-based general science & environmental studies",
            "Monthly parent progress briefings",
          ],
        },
        {
          id: "primary-english-tamil",
          title: "Language & Reading Fluency",
          grade: "Class 1–5",
          category: "Primary (1–5)",
          subjects: ["English", "Tamil"],
          duration: "6 Months",
          timing: "Sat–Sun · 10:00 AM",
          fee: "?6,000 / mo",
          rating: "5.0",
          image:
            "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=800&q=80",
          tutorName: "Mrs. Nadia Farooq",
          tutorAvatar:
            "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=160&q=80",
          description:
            "Builds confident speaking, vocabulary, and grammar in both English and Tamil through storytelling and guided practice.",
          syllabus: [
            "Pronunciation, vocabulary & sentence structure",
            "Guided reading & creative paragraph writing",
            "Interactive speaking circles",
          ],
        },
        {
          id: "middle-science",
          title: "Science Foundations, Class 6–8",
          grade: "Class 6–8",
          category: "Middle (6–8)",
          subjects: ["Science", "Mathematics"],
          duration: "9 Months",
          timing: "Mon–Fri · 5:30 PM",
          fee: "?10,000 / mo",
          rating: "4.9",
          image:
            "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80",
          tutorName: "Ms. Ayesha Siddiqui",
          tutorAvatar:
            "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=160&q=80",
          description:
            "Bridges primary learning to high-school rigor with hands-on physics, chemistry, biology, and algebra.",
          syllabus: [
            "Pre-algebra, geometry & linear equations",
            "Force, motion, matter & cell biology",
            "Bi-weekly lab-style concept demonstrations",
          ],
        },
        {
          id: "middle-computer",
          title: "Computer & Coding Essentials",
          grade: "Class 6–8",
          category: "Middle (6–8)",
          subjects: ["Computer", "Mathematics"],
          duration: "6 Months",
          timing: "Tue–Thu · 4:30 PM",
          fee: "?9,000 / mo",
          rating: "4.8",
          image:
            "https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=800&q=80",
          tutorName: "Mr. Bilal Qureshi",
          tutorAvatar:
            "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=160&q=80",
          description:
            "Introduces algorithmic thinking, HTML/CSS, and Python basics alongside school computer science.",
          syllabus: [
            "Logic building & flowcharts",
            "Web fundamentals (HTML & CSS)",
            "Introduction to Python programming",
          ],
        },
        {
          id: "high-math-mastery",
          title: "Mathematics Mastery, Class 9–10",
          grade: "Class 9–10",
          category: "High (9–10)",
          subjects: ["Mathematics"],
          duration: "10 Months",
          timing: "Mon–Fri · 4:00 PM",
          fee: "?12,000 / mo",
          rating: "4.9",
          image:
            "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80",
          tutorName: "Prof. Tariq Mahmood",
          tutorAvatar:
            "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=160&q=80",
          description:
            "Intensive board & O-Level preparation covering algebra, trigonometry, matrices, and past-paper mastery.",
          syllabus: [
            "Complete Matric & O-Level syllabus coverage",
            "Weekly timed past-paper drills",
            "1-on-1 doubt-clearing clinics before exams",
          ],
        },
        {
          id: "high-sciences",
          title: "Physics & Chemistry Track",
          grade: "Class 9–10",
          category: "High (9–10)",
          subjects: ["Science", "Physics", "Chemistry"],
          duration: "10 Months",
          timing: "Mon–Fri · 6:00 PM",
          fee: "?12,500 / mo",
          rating: "4.9",
          image:
            "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
          tutorName: "Dr. Kamran Ali",
          tutorAvatar:
            "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=160&q=80",
          description:
            "Deep conceptual clarity in mechanics, electricity, stoichiometry, and organic chemistry for top board grades.",
          syllabus: [
            "Numerical problem-solving workshops",
            "Chemical equations & mole-concept mastery",
            "Full mock board examinations",
          ],
        },
        {
          id: "higher-fsc-math",
          title: "FSc & A-Level Mathematics",
          grade: "Class 11–12",
          category: "Higher Secondary (11–12)",
          subjects: ["Mathematics", "Calculus"],
          duration: "10 Months",
          timing: "Mon–Fri · 5:00 PM",
          fee: "?15,000 / mo",
          rating: "5.0",
          image:
            "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=800&q=80",
          tutorName: "Prof. Tariq Mahmood",
          tutorAvatar:
            "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=160&q=80",
          description:
            "Rigorous preparation in calculus, vectors, conic sections, and probability for university-bound students.",
          syllabus: [
            "Differentiation, integration & differential equations",
            "Analytical geometry & vectors",
            "University entry-test problem sets",
          ],
        },
        {
          id: "higher-premed",
          title: "FSc Pre-Medical & Biology",
          grade: "Class 11–12",
          category: "Higher Secondary (11–12)",
          subjects: ["Biology", "Chemistry", "Physics"],
          duration: "10 Months",
          timing: "Mon–Fri · 6:30 PM",
          fee: "?16,000 / mo",
          rating: "4.9",
          image:
            "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=800&q=80",
          tutorName: "Dr. Hina Salman",
          tutorAvatar:
            "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=160&q=80",
          description:
            "Comprehensive coaching for Class 11–12 Pre-Medical students aiming for distinction and MDCAT readiness.",
          syllabus: [
            "Detailed diagrams, physiology & genetics",
            "Organic & inorganic chemistry drills",
            "Weekly MCQ & structured-question tests",
          ],
        },
        {
          id: "online-spoken-english",
          title: "Spoken English & Grammar (Live)",
          grade: "Class 1–12",
          category: "Online",
          subjects: ["English"],
          duration: "6 Months",
          timing: "Sat–Sun · 11:00 AM",
          fee: "?7,500 / mo",
          rating: "5.0",
          image:
            "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
          tutorName: "Mrs. Nadia Farooq",
          tutorAvatar:
            "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=160&q=80",
          description:
            "Interactive live online cohort focused on fluent speaking, essay writing, and confident presentation.",
          syllabus: [
            "Live speaking & pronunciation practice",
            "Grammar mastery & academic writing",
            "Recorded session replays included",
          ],
        },
      ],
      onlineDark: {
        eyebrow: "Learn From Anywhere",
        title: "Live",
        accent: "Online",
        titleAfter: "Courses",
        subtitle:
          "The same editorial-grade mentorship, small batches, and weekly testing—delivered live to your home.",
        features: [
          "Live Interactive Classes",
          "Recorded Lesson Replays",
          "1-on-1 Doubt Clearing",
          "Weekly Online Tests",
          "Parent Progress Reports",
        ],
        previews: [
          {
            badge: "Live Cohort 01",
            title: "Mathematics Mastery",
            subtitle: "Class 9–10 · Interactive Whiteboard",
          },
          {
            badge: "Live Cohort 02",
            title: "Spoken English & Grammar",
            subtitle: "Class 1–12 · Small Speaking Circles",
          },
          {
            badge: "Live Cohort 03",
            title: "Coding & Computer Science",
            subtitle: "Class 6–12 · Live Code-Along",
          },
        ],
        plans: [
          {
            name: "Foundation Online",
            grade: "Class 1–5",
            price: "?6,500",
            period: "/ month",
            popular: false,
            features: [
              "3 live classes per week",
              "Recorded lesson access",
              "Monthly progress report",
            ],
          },
          {
            name: "Board & O-Level Pro",
            grade: "Class 6–10",
            price: "?9,500",
            period: "/ month",
            popular: true,
            features: [
              "5 live classes per week",
              "Weekly timed tests & grading",
              "1-on-1 doubt-clearing clinics",
              "Recorded replays + notes PDF",
            ],
          },
          {
            name: "Senior Track Online",
            grade: "Class 11–12",
            price: "?12,500",
            period: "/ month",
            popular: false,
            features: [
              "5 live classes per week",
              "Past-paper & entry-test drills",
              "Direct mentor WhatsApp support",
            ],
          },
        ],
      },
      howItWorks: {
        eyebrow: "Simple Process",
        title: "How Learning",
        accent: "Works",
        steps: [
          {
            number: "01",
            title: "Enroll & Assess",
            text: "Book a free demo class and let our academic counselor assess your child's current level and goals.",
            icon: "UserPlus",
          },
          {
            number: "02",
            title: "Learn in Small Batches",
            text: "Join a focused classroom or live online cohort led by an experienced subject specialist.",
            icon: "BookOpen",
          },
          {
            number: "03",
            title: "Practice & Test Weekly",
            text: "Reinforce every concept with guided worksheets, weekly assessments, and instant doubt clearing.",
            icon: "ClipboardCheck",
          },
          {
            number: "04",
            title: "Excel with Confidence",
            text: "Track measurable improvement through parent reports and walk into exams fully prepared.",
            icon: "Trophy",
          },
        ],
      },
      faq: {
        eyebrow: "Common Questions",
        title: "Frequently Asked",
        accent: "Questions",
        cardTitle: "Still have questions?",
        cardText:
          "Our academic counselors are happy to help you choose the right batch and schedule a free demo.",
        cardCta: "Contact Us",
        items: [
          {
            q: "Can my child attend a free demo class before enrolling?",
            a: "Yes! Every new student is welcome to attend a complimentary demo session—either on campus or live online—before committing.",
          },
          {
            q: "What is the typical batch size?",
            a: "We keep batches intentionally small (typically 8–14 students) so every learner receives personal attention.",
          },
          {
            q: "How do parents track their child's progress?",
            a: "We conduct weekly topic tests and share structured monthly progress reports with parents, alongside scheduled feedback calls.",
          },
          {
            q: "Are recorded lectures available for online students?",
            a: "Yes, all live online sessions are recorded and shared with enrolled students for revision.",
          },
          {
            q: "Can a student switch between online and offline modes?",
            a: "Yes, subject to seat availability, students can transition smoothly between campus and online cohorts.",
          },
          {
            q: "Which curricula do you cover?",
            a: "We offer dedicated tracks for Matriculation, FSc, O-Levels, and A-Levels across Classes 1 to 12.",
          },
        ],
      },
    },
    faculty: {
      title: "Faculty",
      hero: {
        breadcrumb: "Faculty",
        titleBefore: "Meet Our",
        titleAccent: "Expert",
        titleAfter: "Educators",
        subtitle: "20+ dedicated teachers, one shared goal: your child's success.",
      },
      spotlight: {
        eyebrow: "Head of Academy",
        name: "Prof. Abdul Rehman",
        role: "Founder & Principal · 22 Years Experience",
        photo:
          "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80",
        quote:
          "“When a student feels genuinely understood, hesitation turns into curiosity—and curiosity turns into excellence.”",
        credentials: ["M.Phil. Mathematics", "22+ Years Teaching", "Board Paper Examiner"],
        signature: "Abdul Rehman",
      },
      subjects: [
        "All",
        "Mathematics",
        "Science",
        "English",
        "Tamil",
        "Social Science",
        "Computer",
        "Commerce",
      ],
      members: [
        {
          id: "tariq-mahmood",
          name: "Prof. Tariq Mahmood",
          subject: "Mathematics",
          qualification: "M.Sc. Mathematics",
          experience: "14 years experience",
          photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=500&q=80",
          bio: "Specializes in O-Level, Matric, and FSc calculus and algebra with a calm, step-by-step problem-solving method.",
          subjectsHandled: ["Mathematics", "Calculus", "Algebra"],
          achievements: ["Mentored 40+ board position holders", "14 years of senior-secondary teaching", "Author of Alfatah Formula Handbook"],
        },
        {
          id: "ayesha-siddiqui",
          name: "Ms. Ayesha Siddiqui",
          subject: "Science",
          qualification: "M.Phil. Physics",
          experience: "10 years experience",
          photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=80",
          bio: "Brings physics and chemistry to life through visual demonstrations and structured numerical drills.",
          subjectsHandled: ["Physics", "General Science"],
          achievements: ["98% student distinction rate in Class 9–10", "Curriculum lead for Middle School Science", "10 years teaching experience"],
        },
        {
          id: "nadia-farooq",
          name: "Mrs. Nadia Farooq",
          subject: "English",
          qualification: "M.A. English Literature",
          experience: "12 years experience",
          photo: "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=500&q=80",
          bio: "Passionate about spoken fluency, grammar precision, and persuasive academic writing for Classes 1–12.",
          subjectsHandled: ["English", "Spoken English", "Literature"],
          achievements: ["Designed Alfatah Spoken English Cohort", "12 years coaching O/A-Level English", "Debate & rhetoric mentor"],
        },
        {
          id: "kamran-ali",
          name: "Dr. Kamran Ali",
          subject: "Science",
          qualification: "Ph.D. Chemistry",
          experience: "16 years experience",
          photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=500&q=80",
          bio: "Turns organic and inorganic chemistry into intuitive, memorable concepts for Matric and FSc students.",
          subjectsHandled: ["Chemistry", "Science"],
          achievements: ["16 years higher-secondary teaching", "Published researcher in chemical education", "MDCAT chemistry specialist"],
        },
        {
          id: "bilal-qureshi",
          name: "Mr. Bilal Qureshi",
          subject: "Computer",
          qualification: "BSCS (Hons), MS Data Science",
          experience: "7 years experience",
          photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80",
          bio: "Teaches programming logic, Python, and web fundamentals with hands-on mini-projects.",
          subjectsHandled: ["Computer", "Python", "Web Basics"],
          achievements: ["Built Alfatah's coding curriculum", "7 years industry & teaching experience", "Mentored national coding finalists"],
        },
        {
          id: "sana-javed",
          name: "Ms. Sana Javed",
          subject: "English",
          qualification: "B.Ed., M.A. Education",
          experience: "8 years experience",
          photo: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=500&q=80",
          bio: "Warm, patient primary-school specialist focusing on phonics, reading, and foundational confidence.",
          subjectsHandled: ["English", "Primary Foundation"],
          achievements: ["Primary Wing Coordinator", "8 years early-grade mentorship", "Certified phonics specialist"],
        },
        {
          id: "hina-salman",
          name: "Dr. Hina Salman",
          subject: "Science",
          qualification: "M.B.B.S., M.Phil. Biology",
          experience: "11 years experience",
          photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80",
          bio: "Guides Pre-Medical students through complex biology diagrams, physiology, and exam technique.",
          subjectsHandled: ["Biology", "Science"],
          achievements: ["11 years Pre-Medical mentoring", "95%+ A-grade track record", "MDCAT biology coach"],
        },
        {
          id: "usman-ghani",
          name: "Mr. Usman Ghani",
          subject: "Commerce",
          qualification: "ACCA, M.Com.",
          experience: "9 years experience",
          photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=500&q=80",
          bio: "Simplifies accounting, economics, and business studies for I.Com and A-Level Commerce students.",
          subjectsHandled: ["Commerce", "Accounting", "Economics"],
          achievements: ["9 years commerce coaching", "ACCA qualified mentor", "Practical case-study approach"],
        },
        {
          id: "kavitha-rajan",
          name: "Mrs. Kavitha Rajan",
          subject: "Tamil",
          qualification: "M.A. Tamil Literature",
          experience: "13 years experience",
          photo: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=500&q=80",
          bio: "Nurtures fluency, grammar, and appreciation of Tamil literature across Classes 1–12.",
          subjectsHandled: ["Tamil", "Literature"],
          achievements: ["13 years language instruction", "100% board pass rate", "Storytelling & poetry lead"],
        },
        {
          id: "farhan-akhtar",
          name: "Mr. Farhan Akhtar",
          subject: "Social Science",
          qualification: "M.A. History & Civics",
          experience: "9 years experience",
          photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=500&q=80",
          bio: "Makes history, geography, and civics engaging through timelines, maps, and structured essay frameworks.",
          subjectsHandled: ["Social Science", "History", "Geography"],
          achievements: ["9 years humanities teaching", "Model UN faculty advisor", "Structured answer-writing coach"],
        },
        {
          id: "zainab-mirza",
          name: "Ms. Zainab Mirza",
          subject: "Mathematics",
          qualification: "M.Sc. Applied Math",
          experience: "6 years experience",
          photo: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=500&q=80",
          bio: "Specializes in Middle School mathematics, building speed, accuracy, and love for geometry.",
          subjectsHandled: ["Mathematics"],
          achievements: ["6 years middle-school math", "Math Olympiad mentor", "Visual geometry workshops"],
        },
        {
          id: "omar-farooq",
          name: "Mr. Omar Farooq",
          subject: "Computer",
          qualification: "MS Software Engineering",
          experience: "8 years experience",
          photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80",
          bio: "Coaches Class 9–12 Computer Science, databases, and C++/Python exam preparation.",
          subjectsHandled: ["Computer", "Databases"],
          achievements: ["8 years CS board coaching", "Full-stack project mentor", "100% practical exam pass rate"],
        },
        {
          id: "rabia-basri",
          name: "Ms. Rabia Basri",
          subject: "Science",
          qualification: "M.Sc. Chemistry",
          experience: "7 years experience",
          photo: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=500&q=80",
          bio: "Dedicated to Class 6–9 general science and chemistry fundamentals with weekly lab-style quizzes.",
          subjectsHandled: ["Science", "Chemistry"],
          achievements: ["7 years science teaching", "Weekly concept-check pioneer", "High parent satisfaction"],
        },
        {
          id: "hassan-raza",
          name: "Mr. Hassan Raza",
          subject: "Mathematics",
          qualification: "B.S. Mathematics, B.Ed.",
          experience: "8 years experience",
          photo: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=500&q=80",
          bio: "Patiently guides primary and middle-school learners from arithmetic basics to confident algebra.",
          subjectsHandled: ["Mathematics"],
          achievements: ["8 years foundation math", "Small-batch specialist", "Zero-fear math approach"],
        },
        {
          id: "mehwish-hayat",
          name: "Mrs. Mehwish Khan",
          subject: "English",
          qualification: "M.Phil. Applied Linguistics",
          experience: "10 years experience",
          photo: "https://images.unsplash.com/photo-1548142813-c348350df52b?auto=format&fit=crop&w=500&q=80",
          bio: "Focuses on comprehension, essay structure, and O-Level English Paper 1 & 2 mastery.",
          subjectsHandled: ["English"],
          achievements: ["10 years O-Level English", "Cambridge-aligned rubrics", "Creative writing mentor"],
        },
        {
          id: "salman-haider",
          name: "Mr. Salman Haider",
          subject: "Commerce",
          qualification: "MBA Finance",
          experience: "11 years experience",
          photo: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=500&q=80",
          bio: "Teaches Business Studies, Principles of Commerce, and Economics with real-world examples.",
          subjectsHandled: ["Commerce", "Business Studies"],
          achievements: ["11 years commerce faculty", "96% board pass rate", "Case-study workshops"],
        },
        {
          id: "ananya-sundar",
          name: "Ms. Ananya Sundar",
          subject: "Tamil",
          qualification: "B.A., B.Ed. Tamil",
          experience: "6 years experience",
          photo: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=500&q=80",
          bio: "Helps primary and middle-school students master Tamil reading, spelling, and conversational confidence.",
          subjectsHandled: ["Tamil"],
          achievements: ["6 years language teaching", "Interactive flashcard methods", "Parent-recommended mentor"],
        },
        {
          id: "saad-mansoor",
          name: "Mr. Saad Mansoor",
          subject: "Social Science",
          qualification: "M.Phil. Pakistan Studies",
          experience: "10 years experience",
          photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=500&q=80",
          bio: "Guides Class 9–12 students in History, Geography, and Pakistan Studies with crisp revision notes.",
          subjectsHandled: ["Social Science", "History"],
          achievements: ["10 years board preparation", "Concise timeline notes", "94% A/A+ rate"],
        },
        {
          id: "maria-asim",
          name: "Ms. Maria Asim",
          subject: "Science",
          qualification: "M.Sc. Physics",
          experience: "7 years experience",
          photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=500&q=80",
          bio: "Specializes in Class 9–10 Physics numericals, optics, and electricity.",
          subjectsHandled: ["Science", "Physics"],
          achievements: ["7 years physics coaching", "Concept-map revision sheets", "Weekly lab quizzes"],
        },
        {
          id: "daniyal-sheikh",
          name: "Mr. Daniyal Sheikh",
          subject: "Mathematics",
          qualification: "M.Sc. Statistics",
          experience: "9 years experience",
          photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80",
          bio: "Coaches statistics, probability, and Class 11–12 Mathematics with clarity and patience.",
          subjectsHandled: ["Mathematics", "Statistics"],
          achievements: ["9 years senior math", "A-Level S1/P1 specialist", "Exam-strategy mentor"],
        },
      ],
      approach: {
        eyebrow: "Pedagogy",
        title: "Our Teaching",
        accent: "Approach",
        items: [
          {
            number: "01",
            title: "Concept First",
            text: "We never rush to memorization. Every topic begins with why it works.",
            icon: "Lightbulb",
          },
          {
            number: "02",
            title: "Practice Daily",
            text: "Guided worksheets and targeted drills turn understanding into lasting skill.",
            icon: "PenTool",
          },
          {
            number: "03",
            title: "Test & Track",
            text: "Weekly assessments pinpoint gaps early and keep exam confidence high.",
            icon: "ClipboardCheck",
          },
          {
            number: "04",
            title: "Personal Mentoring",
            text: "Small batches allow our 20+ educators to support each student individually.",
            icon: "HeartHandshake",
          },
        ],
      },
      stats: [
        { value: 20, suffix: "+", label: "Educators", icon: "GraduationCap", decimals: 0 },
        { value: 180, suffix: "+", label: "Combined Years Exp.", icon: "Trophy", decimals: 0 },
        { value: 8, suffix: "+", label: "Subjects Covered", icon: "BookOpen", decimals: 0 },
        { value: 15, suffix: ":1", label: "Student-Teacher Ratio", icon: "Users", decimals: 0 },
      ],
      joinTeam: {
        eyebrow: "Careers at Alfatah",
        title: "Passionate about teaching? Join Alfatah Academy",
        text: "We are always looking for dedicated subject specialists who care deeply about student growth.",
        ctaLabel: "Apply Now",
        image:
          "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80",
      },
    },
    contact: {
      title: "Contact",
      hero: {
        breadcrumb: "Contact",
        titleBefore: "Get in",
        titleAccent: "Touch",
        titleAfter: "",
        subtitle: "Book a free demo class or ask us anything. We reply within 24 hours.",
      },
      formEndpoint: "https://formspree.io/f/placeholder",
      mapEmbedUrl:
        "https://www.google.com/maps?q=Gulberg+III+Lahore&output=embed",
      mapDirectionsUrl: "https://maps.google.com/?q=Gulberg+III+Lahore",
      quickFaq: [
        {
          q: "Is the demo class really free?",
          a: "Yes, every new student can attend one complimentary demo session before enrolling.",
        },
        {
          q: "What are the batch timings?",
          a: "Morning, afternoon, and evening batches run Monday to Saturday between 8:00 AM and 8:00 PM.",
        },
        {
          q: "How does the fee structure work?",
          a: "Fees are monthly and vary by grade level (Class 1–12) and mode (online/offline).",
        },
      ],
    },
  },
};
