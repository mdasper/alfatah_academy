import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, Copy, Globe, Loader2, Mail, MessageCircle, Phone } from "lucide-react";
import { siteContent } from "../../data/content";
import { buildWhatsAppEnquiryUrl } from "../../utils/whatsapp";
import { easings } from "../../lib/motion";
import Button from "../../components/Button";
import Card from "../../components/Card";

const GRADES = Array.from({ length: 9 }, (_, i) => `Grade ${i + 4}`);
const BOARDS = [...siteContent.boards.map((b) => b.name), "Not sure"];
const PROGRAMMES = ["School Tuition", "Language Course", "Special Course"];

function GoldConfetti() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const particles = Array.from({ length: 28 }, () => ({
      x: canvas.width / 2,
      y: canvas.height / 3,
      vx: (Math.random() - 0.5) * 7,
      vy: (Math.random() - 0.8) * 7,
      size: Math.random() * 5 + 3,
      color: Math.random() > 0.4 ? "#D9962B" : "#F3D9A4",
      alpha: 1,
    }));

    let frame;
    const start = performance.now();
    const render = (now) => {
      if (now - start > 1200) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.22;
        p.alpha = Math.max(0, 1 - (now - start) / 1200);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      });
      frame = requestAnimationFrame(render);
    };
    frame = requestAnimationFrame(render);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

export default function ContactFormSection() {
  const [searchParams] = useSearchParams();

  const [form, setForm] = useState({
    studentName: "",
    parentName: "",
    phone: "",
    email: "",
    grade: "",
    board: "",
    programme: "School Tuition",
    subjectOrCourse: "",
    message: "",
    consent: false,
    botField: "",
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [lastWaUrl, setLastWaUrl] = useState("");
  const [copiedToast, setCopiedToast] = useState("");

  useEffect(() => {
    const p = searchParams.get("programme");
    const b = searchParams.get("board");
    const s = searchParams.get("subject");
    const c = searchParams.get("course");
    setForm((prev) => ({
      ...prev,
      programme:
        p === "Language Courses"
          ? "Language Course"
          : p === "Special Courses"
          ? "Special Course"
          : prev.programme,
      board: siteContent.boards.find((x) => x.id === b)?.name || prev.board,
      subjectOrCourse: s || c || prev.subjectOrCourse,
    }));
  }, [searchParams]);

  const dependentOptions =
    form.programme === "Language Course"
      ? siteContent.languages.map((l) => l.name)
      : form.programme === "Special Course"
      ? siteContent.specialCourses.map((c) => c.title)
      : siteContent.subjects.map((s) => s.name);

  const handleCopy = (val, label) => {
    navigator.clipboard?.writeText(val);
    setCopiedToast(`${label} copied`);
    setTimeout(() => setCopiedToast(""), 2000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.botField) return;

    const newErrors = {};
    if (!form.studentName.trim()) newErrors.studentName = "Required";
    if (!form.parentName.trim()) newErrors.parentName = "Required";
    const digits = form.phone.replace(/\D/g, "");
    if (!(digits.length === 10 || (digits.length === 12 && digits.startsWith("91")))) {
      newErrors.phone = "Enter a valid 10-digit Indian phone number (+91)";
    }
    if (!form.grade) newErrors.grade = "Select a grade";
    if (!form.consent) newErrors.consent = "Please confirm consent before submitting";
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSubmitting(true);
    const subject = encodeURIComponent(`Admission Enquiry - ${form.studentName} (${form.grade})`);
    const bodyLines = [
      `Student Name: ${form.studentName}`,
      `Parent Name: ${form.parentName}`,
      `Phone: ${form.phone}`,
      form.email ? `Email: ${form.email}` : null,
      `Grade: ${form.grade}`,
      form.board ? `Board: ${form.board}` : null,
      form.programme ? `Programme: ${form.programme}` : null,
      form.message ? `Message: ${form.message}` : null,
      `Source: Contact Page`,
    ]
      .filter(Boolean)
      .join("\n");
    const mailtoUrl = `mailto:alfathonlinetutoring@gmail.com?subject=${subject}&body=${encodeURIComponent(bodyLines)}`;
    window.location.href = mailtoUrl;

    setLastWaUrl(mailtoUrl);
    setSubmitting(false);
    setSubmitted(true);
  };

  const inputBase =
    "w-full min-h-[48px] rounded-[12px] border border-[rgba(217,150,43,0.28)] bg-[var(--bg)]/40 px-4 text-base text-[var(--heading)] transition-all focus:border-[var(--primary)] focus:bg-[var(--surface)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20";

  return (
    <section className="relative w-full bg-[var(--bg)] py-16 md:py-24 px-[clamp(16px,4vw,64px)]">
      {copiedToast && (
        <div className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#1F1812] px-4 py-2 text-xs font-medium text-[var(--primary-light)] shadow-[var(--shadow-lg)]">
          {copiedToast}
        </div>
      )}

      <div className="mx-auto grid max-w-[1680px] grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        {/* Left: Form */}
        <div className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-[28px] border border-[rgba(217,150,43,0.2)] bg-[var(--surface)] p-6 shadow-[var(--shadow-lg)] sm:p-10">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gold-gradient" />
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--heading)]">
              Admission Enquiry
            </h2>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, ease: easings.premium }}
                className="relative py-12 text-center"
              >
                <GoldConfetti />
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold-gradient text-white shadow-[var(--shadow-glow)]">
                  <Check className="h-8 w-8" />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-semibold text-[var(--heading)]">
                  Press Send in your email app to complete your enquiry.
                </h3>
                <p className="mt-2 text-xs text-[var(--muted)]">
                  Next: 1. We review your grade &amp; board → 2. Share batch options → 3. Start learning
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-4">
                  <Button href={lastWaUrl || "mailto:alfathonlinetutoring@gmail.com"} variant="primary" data-cta="contact-success-email">
                    Open Email App
                  </Button>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-sm font-semibold text-[var(--primary-dark)] underline"
                  >
                    Send another enquiry
                  </button>
                </div>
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
                      maxLength={80}
                      placeholder="Student Name *"
                      value={form.studentName}
                      onChange={(e) => {
                        setForm({ ...form, studentName: e.target.value });
                        setErrors((prev) => ({ ...prev, studentName: "" }));
                      }}
                      className={inputBase}
                    />
                    {errors.studentName && <p className="mt-1 text-xs text-red-700">{errors.studentName}</p>}
                  </div>
                  <div>
                    <input
                      type="text"
                      maxLength={80}
                      placeholder="Parent / Guardian Name *"
                      value={form.parentName}
                      onChange={(e) => {
                        setForm({ ...form, parentName: e.target.value });
                        setErrors((prev) => ({ ...prev, parentName: "" }));
                      }}
                      className={inputBase}
                    />
                    {errors.parentName && <p className="mt-1 text-xs text-red-700">{errors.parentName}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <input
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel"
                      maxLength={15}
                      placeholder="Phone (+91 10-digit) *"
                      value={form.phone}
                      onChange={(e) => {
                        setForm({ ...form, phone: e.target.value });
                        setErrors((prev) => ({ ...prev, phone: "" }));
                      }}
                      className={inputBase}
                    />
                    {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
                  </div>
                  <div>
                    <input
                      type="email"
                      maxLength={120}
                      placeholder="Email (Optional)"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className={inputBase}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <select
                      value={form.grade}
                      onChange={(e) => {
                        setForm({ ...form, grade: e.target.value });
                        setErrors((prev) => ({ ...prev, grade: "" }));
                      }}
                      className={inputBase}
                    >
                      <option value="">Select Grade (4 to 12) *</option>
                      {GRADES.map((g) => (
                        <option key={g} value={g}>{g}</option>
                      ))}
                    </select>
                    {errors.grade && <p className="mt-1 text-xs text-red-700">{errors.grade}</p>}
                  </div>

                  <select
                    value={form.board}
                    onChange={(e) => setForm({ ...form, board: e.target.value })}
                    className={inputBase}
                  >
                    <option value="">Select Board</option>
                    {BOARDS.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <select
                    value={form.programme}
                    onChange={(e) => setForm({ ...form, programme: e.target.value, subjectOrCourse: "" })}
                    className={inputBase}
                  >
                    {PROGRAMMES.map((p) => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>

                  <select
                    key={form.programme}
                    value={form.subjectOrCourse}
                    onChange={(e) => setForm({ ...form, subjectOrCourse: e.target.value })}
                    className={`${inputBase} animate-[pulse_0.4s_ease-in-out_1]`}
                  >
                    <option value="">Select Subject / Course</option>
                    {dependentOptions.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

                <textarea
                  rows={3}
                  maxLength={500}
                  placeholder="Message (Optional)"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className={`${inputBase} py-3 resize-none`}
                />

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
                  {errors.consent && <p className="mt-1 text-xs text-red-700">{errors.consent}</p>}
                </div>

                <Button type="submit" variant="primary" disabled={submitting} data-cta="contact-submit" className="w-full">
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    "Enquire Now"
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>

        {/* Right: Stacked Contact Cards + What Happens Next + WhatsApp */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          <div className="space-y-3.5">
            {siteContent.contact.phone && (
              <Card className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--primary-light)]">Phone</p>
                    <a href={`tel:${siteContent.contact.phone}`} className="mt-1 block text-sm font-semibold text-white hover:underline">
                      {siteContent.contact.phone}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(siteContent.contact.phone, "Phone")}
                    aria-label="Copy phone"
                    className="rounded-full p-2 text-[var(--primary-light)] hover:bg-white/10"
                  >
                    <Copy className="h-4 w-4" />
                  </button>
                </div>
              </Card>
            )}

            {siteContent.contact.email && (
              <Card className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--primary-light)]">Email</p>
                    <a href={`mailto:${siteContent.contact.email}`} className="mt-1 block text-sm font-semibold text-white break-all hover:underline">
                      {siteContent.contact.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(siteContent.contact.email, "Email")}
                    aria-label="Copy email"
                    className="rounded-full p-2 text-[var(--primary-light)] hover:bg-white/10"
                  >
                    <Copy className="h-4 w-4" />
                  </button>
                </div>
              </Card>
            )}

            <Card className="p-5">
              <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--primary-light)]">Mode</p>
              <p className="mt-1 text-sm font-semibold text-white">{siteContent.contact.modeLabel}</p>
            </Card>
          </div>

          {/* What happens next? */}
          <div className="rounded-[24px] border border-[rgba(217,150,43,0.22)] bg-[var(--surface)] p-6 shadow-[var(--shadow-sm)]">
            <h3 className="font-serif text-xl font-semibold text-[var(--heading)]">
              What happens next?
            </h3>
            <ol className="mt-4 space-y-2.5 text-sm text-[var(--text)]">
              <li><span className="font-semibold text-[var(--primary-dark)]">1.</span> Send your enquiry</li>
              <li><span className="font-semibold text-[var(--primary-dark)]">2.</span> Our team calls you back</li>
              <li><span className="font-semibold text-[var(--primary-dark)]">3.</span> Pick subject and class time</li>
            </ol>
          </div>

          <a
            href={siteContent.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cta="contact-whatsapp-card"
            className="flex items-center justify-between rounded-[24px] border border-emerald-600/25 bg-emerald-50/90 p-5 shadow-[var(--shadow-sm)] transition-transform duration-300 hover:-translate-y-0.5"
          >
            <div>
              <p className="font-serif text-lg font-semibold text-[var(--heading)]">Chat on WhatsApp</p>
              <p className="text-xs text-emerald-800">Enquire directly with our team</p>
            </div>
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-600 text-white">
              <MessageCircle className="h-5 w-5" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
