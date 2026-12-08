import { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Clock,
  Copy,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { siteContent } from "../../data/content";
import { LUXURY_EASE } from "../../animations/easings";
import Button from "../../components/Button";
import Card from "../../components/Card";

const CLASS_OPTIONS = Array.from({ length: 12 }, (_, i) => `Class ${i + 1}`);
const MODE_OPTIONS = ["Offline", "Online", "Both"];

export default function ContactFormSection() {
  const endpoint = siteContent.pages.contact.formEndpoint;
  const [form, setForm] = useState({
    studentName: "",
    parentName: "",
    phone: "",
    email: "",
    studentClass: "",
    courseMode: "",
    demoDate: "",
    message: "",
    botField: "",
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const requiredKeys = [
    "studentName",
    "parentName",
    "phone",
    "email",
    "studentClass",
    "courseMode",
  ];
  const filledCount = requiredKeys.filter((k) => form[k].trim().length > 0).length;
  const progress = Math.round((filledCount / requiredKeys.length) * 100);

  const validateField = (name, value) => {
    if (name === "phone") {
      const cleaned = value.replace(/[\s\-()]/g, "");
      if (value && !/^\+?\d{7,15}$/.test(cleaned)) {
        return "Please enter a valid phone number.";
      }
    }
    if (name === "email") {
      if (value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        return "Please enter a valid email address.";
      }
    }
    return "";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    const err = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: err }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.botField) return; // Honeypot

    const newErrors = {};
    requiredKeys.forEach((k) => {
      if (!form[k].trim()) newErrors[k] = "This field is required.";
    });
    const phoneErr = validateField("phone", form.phone);
    if (phoneErr) newErrors.phone = phoneErr;
    const emailErr = validateField("email", form.email);
    if (emailErr) newErrors.email = emailErr;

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

  const copyAddress = () => {
    navigator.clipboard?.writeText(siteContent.contact.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const inputBase =
    "peer w-full rounded-[12px] border border-[rgba(217,150,43,0.28)] bg-[var(--bg)]/40 px-4 pt-5 pb-2.5 text-sm text-[var(--heading)] placeholder-transparent transition-all focus:border-[var(--primary)] focus:bg-[var(--surface)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 min-h-[48px]";
  const labelBase =
    "pointer-events-none absolute left-4 top-2 text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--muted)] transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-xs peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-2 peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-[0.12em] peer-focus:text-[var(--primary-dark)]";

  return (
    <section className="relative bg-[var(--bg)] py-[72px] md:py-[140px] px-4 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
        {/* Left: Admission Enquiry Form (7 cols) */}
        <div className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-[28px] border border-[rgba(217,150,43,0.2)] bg-[var(--surface)] p-6 shadow-[var(--shadow-lg)] sm:p-10">
            {/* Gold gradient top border */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gold-gradient" />

            {/* Progress indicator */}
            <div className="mb-6 flex items-center justify-between text-xs text-[var(--muted)]">
              <span className="font-medium uppercase tracking-[0.14em] text-[var(--primary-dark)]">
                Admission Enquiry
              </span>
              <span className="tabular-nums">{progress}% Complete</span>
            </div>
            <div className="mb-8 h-1 w-full overflow-hidden rounded-full bg-[rgba(217,150,43,0.14)]">
              <div
                className="h-full bg-gold-gradient transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: LUXURY_EASE }}
                aria-live="polite"
                className="relative py-12 text-center"
              >
                {/* Animated SVG Checkmark inside gold circle */}
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gold-gradient text-white shadow-[var(--shadow-glow)]">
                  <svg
                    className="h-10 w-10"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <motion.path
                      d="M5 13l4 4L19 7"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.6, delay: 0.15 }}
                    />
                  </svg>
                </div>

                <h3 className="mt-6 font-serif text-3xl font-semibold text-[var(--heading)]">
                  Thank you, {form.parentName || form.studentName}!
                </h3>
                <p className="mt-3 text-base text-[var(--text)]">
                  We will call you within 24 hours to confirm your free demo class.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      studentName: "",
                      parentName: "",
                      phone: "",
                      email: "",
                      studentClass: "",
                      courseMode: "",
                      demoDate: "",
                      message: "",
                      botField: "",
                    });
                    setErrors({});
                  }}
                  className="mt-8 text-sm font-semibold text-[var(--primary-dark)] underline underline-offset-4 hover:text-[var(--heading)]"
                >
                  Send another enquiry
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Honeypot */}
                <input
                  type="text"
                  name="botField"
                  value={form.botField}
                  onChange={handleChange}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                />

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="relative">
                    <input
                      id="studentName"
                      name="studentName"
                      type="text"
                      required
                      value={form.studentName}
                      onChange={handleChange}
                      placeholder="Student Name"
                      autoComplete="name"
                      className={inputBase}
                    />
                    <label htmlFor="studentName" className={labelBase}>
                      Student Name *
                    </label>
                    {errors.studentName && (
                      <p aria-live="polite" className="mt-1 text-xs text-red-600">
                        {errors.studentName}
                      </p>
                    )}
                  </div>

                  <div className="relative">
                    <input
                      id="parentName"
                      name="parentName"
                      type="text"
                      required
                      value={form.parentName}
                      onChange={handleChange}
                      placeholder="Parent / Guardian Name"
                      className={inputBase}
                    />
                    <label htmlFor="parentName" className={labelBase}>
                      Parent / Guardian Name *
                    </label>
                    {errors.parentName && (
                      <p aria-live="polite" className="mt-1 text-xs text-red-600">
                        {errors.parentName}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="relative">
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="Phone"
                      autoComplete="tel"
                      className={inputBase}
                    />
                    <label htmlFor="phone" className={labelBase}>
                      Phone Number *
                    </label>
                    {errors.phone && (
                      <p aria-live="polite" className="mt-1 text-xs text-red-600">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div className="relative">
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Email"
                      autoComplete="email"
                      className={inputBase}
                    />
                    <label htmlFor="email" className={labelBase}>
                      Email Address *
                    </label>
                    {errors.email && (
                      <p aria-live="polite" className="mt-1 text-xs text-red-600">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="studentClass"
                      className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--muted)]"
                    >
                      Class *
                    </label>
                    <select
                      id="studentClass"
                      name="studentClass"
                      value={form.studentClass}
                      onChange={handleChange}
                      className="w-full min-h-[48px] rounded-[12px] border border-[rgba(217,150,43,0.28)] bg-[var(--bg)]/40 px-3.5 text-sm text-[var(--heading)] focus:border-[var(--primary)] focus:bg-[var(--surface)] focus:outline-none"
                    >
                      <option value="">Select Class</option>
                      {CLASS_OPTIONS.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    {errors.studentClass && (
                      <p aria-live="polite" className="mt-1 text-xs text-red-600">
                        {errors.studentClass}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="courseMode"
                      className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--muted)]"
                    >
                      Course Interest *
                    </label>
                    <select
                      id="courseMode"
                      name="courseMode"
                      value={form.courseMode}
                      onChange={handleChange}
                      className="w-full min-h-[48px] rounded-[12px] border border-[rgba(217,150,43,0.28)] bg-[var(--bg)]/40 px-3.5 text-sm text-[var(--heading)] focus:border-[var(--primary)] focus:bg-[var(--surface)] focus:outline-none"
                    >
                      <option value="">Select Mode</option>
                      {MODE_OPTIONS.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                    {errors.courseMode && (
                      <p aria-live="polite" className="mt-1 text-xs text-red-600">
                        {errors.courseMode}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="demoDate"
                      className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--muted)]"
                    >
                      Preferred Demo Date
                    </label>
                    <input
                      id="demoDate"
                      name="demoDate"
                      type="date"
                      value={form.demoDate}
                      onChange={handleChange}
                      className="w-full min-h-[48px] rounded-[12px] border border-[rgba(217,150,43,0.28)] bg-[var(--bg)]/40 px-3.5 text-sm text-[var(--heading)] focus:border-[var(--primary)] focus:bg-[var(--surface)] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="relative">
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Message"
                    className={`${inputBase} resize-none`}
                  />
                  <label htmlFor="message" className={labelBase}>
                    Subjects or Questions (Optional)
                  </label>
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  disabled={submitting}
                  className="w-full"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending Enquiry...
                    </>
                  ) : (
                    "Book Free Demo Class"
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>

        {/* Right: 2x2 Contact Cards Grid + WhatsApp Card (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Card className="p-5 flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-gradient text-white">
                  <MapPin className="h-5 w-5" />
                </div>
                <button
                  type="button"
                  onClick={copyAddress}
                  aria-label="Copy address"
                  className="rounded-full p-2 text-[var(--primary-light)] hover:bg-white/10"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--on-dark-muted)]">
                  Campus Address
                </p>
                <p className="mt-1 text-sm font-medium text-[var(--on-dark)]">
                  {siteContent.contact.address}
                </p>
              </div>
            </Card>

            <a href={`tel:${siteContent.contact.phone}`} className="block h-full">
              <Card className="h-full p-5 flex flex-col justify-between gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-gradient text-white">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--on-dark-muted)]">
                    Phone
                  </p>
                  <p className="mt-1 text-sm font-medium text-[var(--on-dark)]">
                    {siteContent.contact.phone}
                  </p>
                </div>
              </Card>
            </a>

            <a href={`mailto:${siteContent.contact.email}`} className="block h-full">
              <Card className="h-full p-5 flex flex-col justify-between gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-gradient text-white">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--on-dark-muted)]">
                    Email
                  </p>
                  <p className="mt-1 text-xs sm:text-sm font-medium text-[var(--on-dark)] break-all">
                    {siteContent.contact.email}
                  </p>
                </div>
              </Card>
            </a>

            <Card className="p-5 flex flex-col justify-between gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-gradient text-white">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--on-dark-muted)]">
                  Timings
                </p>
                <p className="mt-1 text-sm font-medium text-[var(--on-dark)]">
                  {siteContent.contact.timings}
                </p>
              </div>
            </Card>
          </div>

          {/* Chat on WhatsApp Card */}
          <a
            href={siteContent.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="hover"
            className="flex items-center justify-between rounded-[24px] border border-emerald-600/25 bg-emerald-50/80 p-6 shadow-[var(--shadow-sm)] transition-transform duration-300 hover:-translate-y-1"
          >
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white">
                <MessageCircle className="h-6 w-6" />
              </span>
              <div>
                <p className="font-serif text-lg font-semibold text-[var(--heading)]">
                  Chat on WhatsApp
                </p>
                <p className="text-xs text-emerald-800">
                  Instant replies for admissions &amp; demo bookings
                </p>
              </div>
            </div>
            <span className="relative flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-600" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
