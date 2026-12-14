import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Globe, Loader2, Mail, MessageCircle, Phone } from "lucide-react";
import { siteContent } from "../../data/content";
import { LUXURY_EASE } from "../../animations/easings";
import Button from "../../components/Button";
import Card from "../../components/Card";

const GRADES = Array.from({ length: 9 }, (_, i) => `Grade ${i + 4}`);
const BOARDS = [...siteContent.boards.map((b) => b.name), "Not sure"];
const PROGRAMMES = ["School Tuition", "Language Course", "Special Course"];

export default function ContactFormSection() {
  const [searchParams] = useSearchParams();
  const endpoint = siteContent.pages.contact.formEndpoint;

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
    botField: "",
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Prefill from query params
  useEffect(() => {
    const p = searchParams.get("programme");
    const b = searchParams.get("board");
    const s = searchParams.get("subject");
    const c = searchParams.get("course");
    setForm((prev) => ({
      ...prev,
      programme: p === "Language Courses" ? "Language Course" : p === "Special Courses" ? "Special Course" : prev.programme,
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
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSubmitting(true);
    try {
      await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      }).catch(() => {});
    } finally {
      setSubmitting(false);
      setSubmitted(true);
    }
  };

  const inputBase =
    "w-full min-h-[48px] rounded-[12px] border border-[rgba(217,150,43,0.28)] bg-[var(--bg)]/40 px-4 text-sm text-[var(--heading)] focus:border-[var(--primary)] focus:bg-[var(--surface)] focus:outline-none";

  return (
    <section className="relative w-full bg-[var(--bg)] py-16 md:py-24 px-[clamp(16px,4vw,64px)]">
      <div className="mx-auto grid max-w-[1680px] grid-cols-1 gap-12 lg:grid-cols-12">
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
                transition={{ duration: 0.45, ease: LUXURY_EASE }}
                className="py-12 text-center"
              >
                <h3 className="font-serif text-2xl font-semibold text-[var(--heading)]">
                  Thank you. Our team will contact you shortly.
                </h3>
                <div className="mt-6 flex flex-wrap justify-center gap-4">
                  <Button href={siteContent.contact.whatsappUrl} variant="primary">
                    Follow up on WhatsApp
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
                      placeholder="Student Name *"
                      value={form.studentName}
                      onChange={(e) => setForm({ ...form, studentName: e.target.value })}
                      className={inputBase}
                    />
                    {errors.studentName && <p className="mt-1 text-xs text-red-600">{errors.studentName}</p>}
                  </div>
                  <div>
                    <input
                      type="text"
                      placeholder="Parent / Guardian Name *"
                      value={form.parentName}
                      onChange={(e) => setForm({ ...form, parentName: e.target.value })}
                      className={inputBase}
                    />
                    {errors.parentName && <p className="mt-1 text-xs text-red-600">{errors.parentName}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <input
                      type="tel"
                      placeholder="Phone (+91 10-digit) *"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className={inputBase}
                    />
                    {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                  </div>
                  <div>
                    <input
                      type="email"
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
                      onChange={(e) => setForm({ ...form, grade: e.target.value })}
                      className={inputBase}
                    >
                      <option value="">Select Grade (4 to 12) *</option>
                      {GRADES.map((g) => (
                        <option key={g} value={g}>{g}</option>
                      ))}
                    </select>
                    {errors.grade && <p className="mt-1 text-xs text-red-600">{errors.grade}</p>}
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
                    value={form.subjectOrCourse}
                    onChange={(e) => setForm({ ...form, subjectOrCourse: e.target.value })}
                    className={inputBase}
                  >
                    <option value="">Select Subject / Course</option>
                    {dependentOptions.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

                <textarea
                  rows={3}
                  placeholder="Message (Optional)"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className={`${inputBase} py-3 resize-none`}
                />

                <Button type="submit" variant="primary" disabled={submitting} className="w-full">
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

        {/* Right: Contact Cards */}
        <div className="lg:col-span-5 space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {siteContent.contact.phone && (
              <a href={`tel:${siteContent.contact.phone}`} className="block">
                <Card className="h-full p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-gradient text-white">
                    <Phone className="h-5 w-5" />
                  </div>
                  <p className="mt-3 text-[11px] uppercase tracking-[0.14em] text-[var(--on-dark-muted)]">Phone</p>
                  <p className="mt-1 text-sm font-medium text-[var(--on-dark)]">{siteContent.contact.phone}</p>
                </Card>
              </a>
            )}

            {siteContent.contact.email && (
              <a href={`mailto:${siteContent.contact.email}`} className="block">
                <Card className="h-full p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-gradient text-white">
                    <Mail className="h-5 w-5" />
                  </div>
                  <p className="mt-3 text-[11px] uppercase tracking-[0.14em] text-[var(--on-dark-muted)]">Email</p>
                  <p className="mt-1 text-xs sm:text-sm font-medium text-[var(--on-dark)] break-all">{siteContent.contact.email}</p>
                </Card>
              </a>
            )}

            <Card className="sm:col-span-2 p-5 flex items-center gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-gradient text-white">
                <Globe className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--on-dark-muted)]">Mode</p>
                <p className="mt-0.5 text-sm font-medium text-[var(--on-dark)]">{siteContent.contact.modeLabel}</p>
              </div>
            </Card>
          </div>

          <a
            href={siteContent.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-[24px] border border-emerald-600/25 bg-emerald-50/90 p-6 shadow-[var(--shadow-sm)]"
          >
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white">
                <MessageCircle className="h-6 w-6" />
              </span>
              <div>
                <p className="font-serif text-lg font-semibold text-[var(--heading)]">Chat on WhatsApp</p>
                <p className="text-xs text-emerald-800">Enquire directly with our team</p>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
