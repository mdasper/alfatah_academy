import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Clock, Loader2 } from "lucide-react";
import { getAllCatalogCourses, siteContent } from "../data/content";
import { buildWhatsAppEnquiryUrl } from "../utils/whatsapp";
import Button from "../components/Button";
import SmartImage from "../components/SmartImage";
import NotFound from "./NotFound";

export default function CourseLanding() {
  const { slug } = useParams();
  const catalog = getAllCatalogCourses();
  const course = catalog.find((c) => c.id === slug);

  if (!course) {
    return <NotFound />;
  }

  const [form, setForm] = useState({
    studentName: "",
    parentName: "",
    phone: "",
    email: "",
    consent: false,
    botField: "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [lastWaUrl, setLastWaUrl] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.botField) return;
    const newErrors = {};
    if (!form.studentName.trim()) newErrors.studentName = "Required";
    if (!form.parentName.trim()) newErrors.parentName = "Required";
    const digits = form.phone.replace(/\D/g, "");
    if (!(digits.length === 10 || (digits.length === 12 && digits.startsWith("91")))) {
      newErrors.phone = "Enter a valid 10-digit phone number";
    }
    if (!form.consent) newErrors.consent = "Please confirm consent before submitting";
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setSubmitting(true);
    const waUrl = buildWhatsAppEnquiryUrl({
      ...form,
      course: course.title,
      src: `Course: ${course.id}`,
    });
    window.open(waUrl, "_blank", "noopener,noreferrer");

    setLastWaUrl(waUrl);
    setSubmitting(false);
    setSubmitted(true);
  };

  const inputBase =
    "w-full min-h-[48px] rounded-[12px] border border-[rgba(217,150,43,0.28)] bg-[var(--bg)]/50 px-4 text-base text-[var(--heading)] focus:border-[var(--primary)] focus:bg-[var(--surface)] focus:outline-none";

  return (
    <main id="main-content" className="relative w-full">
      <section className="relative flex min-h-[65dvh] min-h-[440px] w-full items-center overflow-hidden bg-[#1F1812] pt-32 pb-20 px-[clamp(16px,4vw,64px)]">
        <SmartImage
          src={course.image}
          alt={course.title}
          width="1600"
          height="900"
          loading="eager"
          className="absolute inset-0 h-full w-full opacity-35"
        />
        <div className="relative z-10 mx-auto w-full max-w-[1680px]">
          <Link to="/courses" className="mb-6 inline-flex items-center gap-2 text-xs font-medium text-[var(--primary-light)] hover:underline">
            <ArrowLeft className="h-3.5 w-3.5" /> All Courses
          </Link>
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-gold-gradient px-3.5 py-1 text-xs font-semibold text-white">{course.category}</span>
            <span className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs text-white">{course.duration}</span>
            <span className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs text-white">{course.fee}</span>
          </div>
          <h1 className="mt-5 max-w-3xl font-serif text-3xl sm:text-5xl font-semibold text-white">{course.title}</h1>
          <p className="mt-4 max-w-2xl text-base text-[var(--on-dark-muted)]">{course.short}</p>
        </div>
      </section>

      <section className="w-full bg-[var(--bg)] py-16 md:py-24 px-[clamp(16px,4vw,64px)]">
        <div className="mx-auto max-w-2xl rounded-[28px] border border-[rgba(217,150,43,0.25)] bg-[var(--surface)] p-6 shadow-[var(--shadow-lg)] sm:p-10">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--heading)]">
            Enquire for {course.title}
          </h2>
          <p className="mt-2 flex items-center gap-2 text-xs text-[var(--muted)]">
            <Clock className="h-4 w-4 text-[var(--primary)]" /> Syllabus, schedule &amp; fee details shared on enquiry.
          </p>

          {submitted ? (
            <div className="py-10 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-[var(--primary)]" />
              <h3 className="mt-4 font-serif text-2xl font-semibold text-[var(--heading)]">
                Press Send in WhatsApp to complete your enquiry.
              </h3>
              <div className="mt-6 flex justify-center">
                <Button href={lastWaUrl || siteContent.contact.whatsappUrl} variant="primary" data-cta="course-landing-whatsapp">
                  Open WhatsApp
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <input type="text" maxLength={80} placeholder="Student Name *" value={form.studentName} onChange={(e) => setForm({ ...form, studentName: e.target.value })} className={inputBase} />
              {errors.studentName && <p className="text-xs text-red-600">{errors.studentName}</p>}
              <input type="text" maxLength={80} placeholder="Parent / Guardian Name *" value={form.parentName} onChange={(e) => setForm({ ...form, parentName: e.target.value })} className={inputBase} />
              {errors.parentName && <p className="text-xs text-red-600">{errors.parentName}</p>}
              <input type="tel" inputMode="numeric" autoComplete="tel" maxLength={15} placeholder="Phone (+91 10-digit) *" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={inputBase} />
              {errors.phone && <p className="text-xs text-red-600">{errors.phone}</p>}
              <input type="email" maxLength={120} placeholder="Email (Optional)" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputBase} />
              <div>
                <label className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--text)] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.consent}
                    onChange={(e) => {
                      setForm({ ...form, consent: e.target.checked });
                      setErrors((prev) => ({ ...prev, consent: "" }));
                    }}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--primary)]"
                  />
                  <span>
                    I am the parent or legal guardian, or a student aged 18 or above, and I consent to Alfath Online Tutoring using these details to respond to my enquiry (
                    <a
                      href="/privacy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[var(--primary-dark)] underline underline-offset-2"
                    >
                      Privacy Policy
                    </a>
                    ).
                  </span>
                </label>
                {errors.consent && <p className="mt-1 text-xs text-red-600">{errors.consent}</p>}
              </div>
              <Button type="submit" variant="primary" disabled={submitting} data-cta="course-landing-submit" className="w-full">
                {submitting ? <><Loader2 className="h-4 w-4 animate-spin" /> Submitting...</> : "Enquire Now"}
              </Button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
