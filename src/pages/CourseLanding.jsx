import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  Star,
} from "lucide-react";
import { siteContent } from "../data/content";
import { LUXURY_EASE } from "../animations/easings";
import Button from "../components/Button";
import Card from "../components/Card";
import Reveal from "../components/Reveal";
import SmartImage from "../components/SmartImage";

const STUDENT_PHOTOS = [
  "/images/group-study.jpg",
  "/images/student-desk.jpg",
  "/images/hero-classroom.jpg",
  "/images/sunlit-class.jpg",
];

export default function CourseLanding() {
  const { slug } = useParams();
  const catalog = siteContent.pages.courses.catalog;
  const course = catalog.find((c) => c.id === slug) || catalog[0];
  const testimonials = siteContent.pages.home.testimonials.items.slice(0, 3);
  const endpoint = siteContent.pages.contact.formEndpoint;

  const [form, setForm] = useState({
    studentName: "",
    parentName: "",
    phone: "",
    email: "",
    mode: "Offline",
    botField: "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const scrollToForm = () => {
    document.getElementById("course-register")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.botField) return;

    const newErrors = {};
    if (!form.studentName.trim()) newErrors.studentName = "Required";
    if (!form.parentName.trim()) newErrors.parentName = "Required";
    if (!/^\+?\d{7,15}$/.test(form.phone.replace(/[\s\-()]/g, ""))) {
      newErrors.phone = "Enter a valid phone number";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Enter a valid email";
    }
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSubmitting(true);
    try {
      await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...form, course: course.title }),
      }).catch(() => {});
    } finally {
      setSubmitting(false);
      setSubmitted(true);
    }
  };

  const inputBase =
    "w-full min-h-[48px] rounded-[12px] border border-[rgba(217,150,43,0.28)] bg-[var(--bg)]/50 px-4 text-sm text-[var(--heading)] focus:border-[var(--primary)] focus:bg-[var(--surface)] focus:outline-none";

  return (
    <main id="main-content" className="relative w-full">
      {/* 1. Dark Course Hero */}
      <section className="relative flex min-h-[70dvh] min-h-[480px] w-full items-center overflow-hidden bg-[#1F1812] pt-32 pb-20 px-[clamp(16px,4vw,64px)]">
        <SmartImage
          src={course.image}
          alt={course.title}
          width="1600"
          height="900"
          loading="eager"
          className="absolute inset-0 h-full w-full opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1F1812]/95 via-[#1F1812]/80 to-[#1F1812]/50"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1680px]">
          <Link
            to="/courses"
            className="mb-6 inline-flex items-center gap-2 text-xs font-medium text-[var(--primary-light)] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Courses
          </Link>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-gold-gradient px-3.5 py-1 text-xs font-semibold text-white">
              {course.grade}
            </span>
            <span className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-medium text-white backdrop-blur-md">
              {course.fee}
            </span>
            <span className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-medium text-white backdrop-blur-md">
              {course.duration}
            </span>
          </div>

          <h1 className="mt-5 max-w-3xl font-serif text-3xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.08]">
            {course.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-[var(--on-dark-muted)]">
            {course.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button onClick={scrollToForm} variant="primary">
              Register for This Course
            </Button>
            <div className="flex items-center gap-2 text-sm text-white/90">
              <Star className="h-4 w-4 fill-[var(--primary)] text-[var(--primary)]" />
              <span>{course.rating} Parent Rating</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Light Curriculum & Mentor Section */}
      <section className="relative w-full bg-[var(--bg)] py-16 md:py-24 px-[clamp(16px,4vw,64px)]">
        <div className="mx-auto grid max-w-[1680px] grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--primary)]">
                📚 What You Will Learn
              </span>
              <h2 className="mt-2 font-serif text-[var(--heading)]">
                Course <span className="gold-italic">Curriculum</span>
              </h2>
              <ul className="mt-8 space-y-4">
                {course.syllabus.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-[18px] border border-[rgba(217,150,43,0.2)] bg-white p-5 shadow-[var(--shadow-sm)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--primary)]" />
                    <span className="text-sm sm:text-base text-[var(--heading)]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <Card className="p-8">
                <span className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--primary-light)]">
                  👩‍🏫 Lead Mentor &amp; Schedule
                </span>
                <div className="mt-5 flex items-center gap-4">
                  <SmartImage
                    src={course.tutorAvatar}
                    alt={course.tutorName}
                    width="64"
                    height="64"
                    className="h-16 w-16 rounded-full border-2 border-[var(--primary)]"
                  />
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-white">
                      {course.tutorName}
                    </h3>
                    <p className="text-xs text-[var(--on-dark-muted)]">
                      {course.category} Specialist
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-3 border-t border-[var(--dark-border)] pt-5 text-sm text-[var(--on-dark)]">
                  <div className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 text-[var(--primary)]" />
                    <span>Duration: {course.duration}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Calendar className="h-4 w-4 text-[var(--primary)]" />
                    <span>Batch Timing: {course.timing}</span>
                  </div>
                </div>
              </Card>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Dark Student Photos & Reviews */}
      <section
        className="relative w-full py-16 md:py-24 px-[clamp(16px,4vw,64px)] text-[var(--on-dark)]"
        style={{ background: "linear-gradient(180deg, #1F1812 0%, #2B2118 100%)" }}
      >
        <div className="mx-auto max-w-[1680px]">
          <div className="text-center">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--primary-light)]">
              ⭐ Student Results
            </span>
            <h2 className="mt-2 font-serif text-[var(--on-dark)]">
              Student Photos &amp;{" "}
              <span className="italic font-medium text-[var(--primary)]">Reviews</span>
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {STUDENT_PHOTOS.map((src, i) => (
              <div
                key={i}
                className="overflow-hidden rounded-[20px] border border-[var(--dark-border)]"
              >
                <SmartImage
                  src={src}
                  alt={`Alfatah Academy student ${i + 1}`}
                  width="400"
                  height="300"
                  className="aspect-[4/3] w-full"
                />
              </div>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <Card key={t.name} className="p-6">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-[var(--primary)] text-[var(--primary)]"
                    />
                  ))}
                </div>
                <p className="mt-4 font-serif italic text-base text-[var(--on-dark)]">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <p className="mt-4 text-xs font-semibold text-[var(--primary-light)]">
                  {t.name} · {t.grade}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Direct Registration Form (Light) */}
      <section
        id="course-register"
        className="relative w-full bg-[var(--bg)] py-16 md:py-24 px-[clamp(16px,4vw,64px)]"
      >
        <div className="mx-auto max-w-2xl rounded-[28px] border border-[rgba(217,150,43,0.25)] bg-[var(--surface)] p-6 shadow-[var(--shadow-lg)] sm:p-10">
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--primary)]">
            🎓 Direct Registration
          </span>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[var(--heading)]">
            Register for {course.title}
          </h2>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: LUXURY_EASE }}
              className="py-10 text-center"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold-gradient text-white">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h3 className="mt-5 font-serif text-2xl font-semibold text-[var(--heading)]">
                Registration Received, {form.studentName}!
              </h3>
              <p className="mt-2 text-sm text-[var(--text)]">
                Our academic counselor will call you within 24 hours to confirm your seat.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <input
                type="text"
                name="botField"
                value={form.botField}
                onChange={(e) => setForm({ ...form, botField: e.target.value })}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <input
                    type="text"
                    placeholder="Student Name *"
                    value={form.studentName}
                    onChange={(e) => setForm({ ...form, studentName: e.target.value })}
                    className={inputBase}
                  />
                  {errors.studentName && (
                    <p className="mt-1 text-xs text-red-600">{errors.studentName}</p>
                  )}
                </div>
                <div>
                  <input
                    type="text"
                    placeholder="Parent / Guardian Name *"
                    value={form.parentName}
                    onChange={(e) => setForm({ ...form, parentName: e.target.value })}
                    className={inputBase}
                  />
                  {errors.parentName && (
                    <p className="mt-1 text-xs text-red-600">{errors.parentName}</p>
                  )}
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <input
                    type="tel"
                    placeholder="Phone Number *"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className={inputBase}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                  )}
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Email Address *"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={inputBase}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                  )}
                </div>
              </div>
              <select
                value={form.mode}
                onChange={(e) => setForm({ ...form, mode: e.target.value })}
                className={inputBase}
              >
                <option value="Offline">Offline (Campus)</option>
                <option value="Online">Online (Live Cohort)</option>
              </select>

              <Button type="submit" variant="primary" disabled={submitting} className="w-full">
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Complete Registration"
                )}
              </Button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
