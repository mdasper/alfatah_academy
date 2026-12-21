import { useEffect, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { CheckCircle2, Loader2, Plus } from "lucide-react";
import { getLandingConfig } from "../data/landings";
import { siteContent } from "../data/content";
import { buildWhatsAppEnquiryUrl } from "../utils/whatsapp";
import Button from "../components/Button";
import Card from "../components/Card";
import LandingLayout from "../components/LandingLayout";
import SplitText from "../components/SplitText";
import SmartImage from "../components/SmartImage";
import NotFound from "./NotFound";

const GRADES = Array.from({ length: 9 }, (_, i) => `Grade ${i + 4}`);

export default function LandingPage({ routeKey }) {
  const params = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const resolvedKey =
    routeKey === "board"
      ? `board/${params.board}`
      : routeKey === "language"
      ? `language/${params.lang}`
      : routeKey;

  const config = getLandingConfig(resolvedKey);

  const [form, setForm] = useState({
    studentName: "",
    phone: "",
    grade: "",
    email: "",
    consent: false,
    botField: "",
  });
  const [showMore, setShowMore] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  // Set SEO title, meta description & noindex, follow
  useEffect(() => {
    if (!config) return;
    document.title = config.seoTitle;
    let robots = document.querySelector('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement("meta");
      robots.name = "robots";
      document.head.appendChild(robots);
    }
    robots.content = "noindex, follow";
    return () => {
      if (robots) robots.content = "index, follow";
    };
  }, [config]);

  if (!config) {
    return <NotFound />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.botField) return;
    const errs = {};
    if (!form.studentName.trim()) errs.studentName = "Required";
    const digits = form.phone.replace(/\D/g, "");
    if (!(digits.length === 10 || (digits.length === 12 && digits.startsWith("91")))) {
      errs.phone = "Enter valid 10-digit phone (+91)";
    }
    if (!form.grade) errs.grade = "Select grade";
    if (!form.consent) errs.consent = "Please confirm consent before submitting";
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setSubmitting(true);
    const waUrl = buildWhatsAppEnquiryUrl({
      ...form,
      course: config.headline || config.slug,
      programme: config.formDefaults?.programme,
      board: config.formDefaults?.board,
      src: `LP: ${config.slug}`,
    });
    window.open(waUrl, "_blank", "noopener,noreferrer");

    setSubmitting(false);
    navigate(`/thank-you?src=${encodeURIComponent(config.slug)}`, { state: { waUrl } });
  };

  const inputCls =
    "w-full min-h-[48px] rounded-[12px] border border-[rgba(217,150,43,0.3)] bg-[var(--bg)]/50 px-4 text-base text-[var(--heading)] focus:border-[var(--primary)] focus:bg-white focus:outline-none";

  return (
    <LandingLayout>
      <main id="main-content" className="w-full pt-16">
        {/* a) HERO (DARK) with Above-the-Fold Form */}
        <section className="relative flex min-h-[90dvh] w-full items-center overflow-hidden bg-[#1F1812] py-14 px-[clamp(16px,4vw,64px)]">
          <SmartImage
            src={config.heroImage}
            alt={config.headline}
            width="1600"
            height="900"
            loading="eager"
            className="absolute inset-0 h-full w-full opacity-30"
          />
          <div className="relative z-10 mx-auto grid w-full max-w-[1680px] grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 text-center lg:text-left">
              <span className="inline-block rounded-full border border-white/25 bg-white/10 px-4 py-1 text-xs font-medium text-[var(--primary-light)] backdrop-blur-md">
                {config.eyebrow}
              </span>
              <h1 className="mt-4 font-serif text-[2.2rem] sm:text-5xl lg:text-[3.75rem] font-semibold leading-[1.08] text-white">
                <SplitText text={config.headline} mode="words" immediate />
              </h1>
              <p className="mx-auto mt-4 max-w-xl text-base text-[var(--on-dark-muted)] lg:mx-0">
                {config.subheadline}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-2 lg:justify-start">
                {config.chips.map((c) => (
                  <span key={c} className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs text-white">
                    {c}
                  </span>
                ))}
              </div>
            </div>

            {/* Above-the-fold Enquiry Form */}
            <div id="lp-form" className="lg:col-span-5">
              <div className="rounded-[24px] border border-[rgba(217,150,43,0.35)] bg-white p-6 shadow-[var(--shadow-lg)] sm:p-8">
                <h2 className="font-serif text-2xl font-semibold text-[var(--heading)]">
                  Enquire Now
                </h2>
                <p className="mt-1 text-xs text-[var(--muted)]">
                  Our team will contact you shortly with batch &amp; fee details.
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-3.5">
                  <input type="text" value={form.botField} onChange={(e) => setForm({ ...form, botField: e.target.value })} className="hidden" tabIndex={-1} autoComplete="off" />
                  <div>
                    <input type="text" maxLength={80} placeholder="Student Name *" autoComplete="name" value={form.studentName} onChange={(e) => setForm({ ...form, studentName: e.target.value })} className={inputCls} />
                    {errors.studentName && <p className="mt-1 text-xs text-red-700">{errors.studentName}</p>}
                  </div>
                  <div>
                    <input type="tel" inputMode="numeric" autoComplete="tel" maxLength={15} placeholder="Phone (+91 10-digit) *" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={inputCls} />
                    {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
                  </div>
                  <div>
                    <select value={form.grade} onChange={(e) => setForm({ ...form, grade: e.target.value })} className={inputCls}>
                      <option value="">Select Grade (4 to 12) *</option>
                      {GRADES.map((g) => <option key={g} value={g}>{g}</option>)}
                    </select>
                    {errors.grade && <p className="mt-1 text-xs text-red-700">{errors.grade}</p>}
                  </div>

                  {showMore && (
                    <input type="email" maxLength={120} placeholder="Email (Optional)" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputCls} />
                  )}
                  <button type="button" onClick={() => setShowMore((s) => !s)} className="text-xs font-medium text-[var(--primary-dark)] underline">
                    {showMore ? "Hide extra details" : "+ More details (Optional)"}
                  </button>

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

                  <Button type="submit" variant="primary" disabled={submitting} data-cta={`lp-submit-${config.slug}`} className="w-full">
                    {submitting ? <><Loader2 className="h-4 w-4 animate-spin" /> Submitting...</> : "Enquire Now"}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* b) TRUST STRIP (LIGHT) */}
        <section className="w-full bg-[var(--bg)] py-12 px-[clamp(16px,4vw,64px)]">
          <div className="mx-auto grid max-w-[1680px] grid-cols-2 gap-4 lg:grid-cols-4">
            {["Grade 4–12", "4 Major Boards", "20+ Educators", "100% Online"].map((item) => (
              <Card key={item} className="p-5 text-center">
                <p className="font-serif text-xl font-semibold text-white">{item}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* c) WHAT YOU GET (DARK) */}
        <section className="w-full bg-[#1F1812] py-16 px-[clamp(16px,4vw,64px)] text-[var(--on-dark)]">
          <div className="mx-auto max-w-[1680px]">
            <h2 className="text-center font-serif text-3xl sm:text-4xl text-white">What You Get</h2>
            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
              {config.benefits.map((b) => (
                <div key={b} className="flex items-start gap-3 rounded-[20px] border border-[var(--dark-border)] bg-[var(--dark-card)] p-6">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--primary)]" />
                  <span className="text-sm sm:text-base text-[var(--on-dark)]">{b}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* d) CURRICULUM (LIGHT) */}
        <section className="w-full bg-[var(--bg)] py-16 px-[clamp(16px,4vw,64px)]">
          <div className="mx-auto max-w-[1680px]">
            <h2 className="text-center font-serif text-3xl sm:text-4xl text-[var(--heading)]">What We Cover</h2>
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {config.curriculum.map((c) => (
                <Card key={c} className="p-6 text-center">
                  <p className="font-serif text-lg font-semibold text-white">{c}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* e) WHO IS IT FOR (DARK) */}
        <section className="w-full bg-[#1F1812] py-16 px-[clamp(16px,4vw,64px)] text-center text-[var(--on-dark)]">
          <h2 className="font-serif text-3xl sm:text-4xl text-white">Who Is It For</h2>
          <div className="mx-auto mt-8 flex max-w-4xl flex-wrap justify-center gap-3">
            {config.whoIsItFor.map((w) => (
              <span key={w} className="rounded-full border border-[var(--dark-border)] bg-[var(--dark-card)] px-5 py-2.5 text-sm text-[var(--primary-light)]">
                {w}
              </span>
            ))}
          </div>
        </section>

        {/* f) HOW IT WORKS (LIGHT) */}
        <section className="w-full bg-[var(--bg)] py-16 px-[clamp(16px,4vw,64px)]">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-6 md:grid-cols-3">
            {["01. Enquire Online", "02. Consultation & Batch Match", "03. Start Learning"].map((s) => (
              <Card key={s} className="p-7 text-center">
                <p className="font-serif text-xl font-semibold text-white">{s}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* g) FAQ (DARK) */}
        <section className="w-full bg-[#1F1812] py-16 px-[clamp(16px,4vw,64px)] text-[var(--on-dark)]">
          <div className="mx-auto max-w-3xl space-y-3">
            <h2 className="mb-8 text-center font-serif text-3xl text-white">Frequently Asked Questions</h2>
            {config.faqs.map((f, i) => (
              <div key={f.q} className="rounded-[18px] border border-[var(--dark-border)] bg-[var(--dark-card)]">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                  className="flex w-full items-center justify-between p-5 text-left font-serif text-lg text-white"
                >
                  <span>{f.q}</span>
                  <Plus className={`h-4 w-4 transition-transform ${openFaq === i ? "rotate-45" : ""}`} />
                </button>
                {openFaq === i && <p className="px-5 pb-5 text-sm text-[var(--on-dark-muted)]">{f.a}</p>}
              </div>
            ))}
          </div>
        </section>

        {/* h) FINAL CTA (LIGHT) */}
        <section className="w-full bg-[var(--bg-soft)] py-16 px-[clamp(16px,4vw,64px)] text-center">
          <h2 className="font-serif text-3xl text-[var(--heading)]">Ready to Start?</h2>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Button onClick={() => document.getElementById("lp-form")?.scrollIntoView({ behavior: "smooth" })} variant="primary">
              Enquire Now
            </Button>
            <Button href={siteContent.contact.whatsappUrl} variant="secondary">
              Chat on WhatsApp
            </Button>
          </div>
        </section>
      </main>
    </LandingLayout>
  );
}
