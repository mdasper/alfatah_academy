import { Link } from "react-router-dom";
import { siteContent } from "../data/content";

export default function Privacy() {
  return (
    <main id="main-content" className="w-full bg-[var(--bg)] px-[clamp(16px,4vw,64px)] pt-32 pb-20">
      <article className="mx-auto max-w-3xl rounded-[28px] border border-[rgba(217,150,43,0.2)] bg-[var(--surface)] p-6 shadow-[var(--shadow-lg)] sm:p-12">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--primary-dark)]">
          Legal &amp; Privacy
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-[var(--heading)] sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-2 text-xs text-[var(--muted)]">
          Last updated: 21 December 2026
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[var(--text)]">
          <section>
            <h2 className="font-serif text-xl font-semibold text-[var(--heading)]">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you submit an admission enquiry on our website, we collect only the details you
              enter: student name, parent/guardian name, phone number, email address (optional),
              grade, board, programme/course interest, course, the page the enquiry came from, and
              any optional message.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-semibold text-[var(--heading)]">
              2. Why We Collect It
            </h2>
            <p className="mt-2">
              We use this information solely to respond to your admission enquiry, share course,
              batch, and fee details, and schedule a free consultation or demo class.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-semibold text-[var(--heading)]">
              3. Where Your Information Goes
            </h2>
            <p className="mt-2">
              Our website does not store your enquiry in a database or{" "}
              <code className="rounded bg-[var(--bg)] px-1.5 py-0.5 text-xs">localStorage</code>.
              Submitting an enquiry opens WhatsApp (<code className="rounded bg-[var(--bg)] px-1.5 py-0.5 text-xs">wa.me</code>)
              on your device with your message pre-filled so you can send it directly to our
              admissions team ({siteContent.contact.phone}). WhatsApp is run by Meta under its own
              privacy policy. Our hosting provider (Vercel) and Google Fonts may also receive your
              IP address and browser details when serving the site. Our enquiry details are not sold.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-semibold text-[var(--heading)]">
              4. Children&apos;s Privacy
            </h2>
            <p className="mt-2">
              Enquiries for students under 18 must be submitted by a parent or legal guardian, or by
              a student aged 18 or above.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-semibold text-[var(--heading)]">
              5. Data Retention
            </h2>
            <p className="mt-2">
              Enquiry chats are deleted after 12 months if the student does not enrol.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-semibold text-[var(--heading)]">
              6. Data Deletion &amp; Contact
            </h2>
            <p className="mt-2">
              To request deletion or correction of your enquiry details from our WhatsApp chat
              records, contact us at{" "}
              <a
                href={`mailto:${siteContent.contact.email}`}
                className="font-medium text-[var(--primary-dark)] underline underline-offset-4"
              >
                {siteContent.contact.email}
              </a>{" "}
              or{" "}
              <a
                href={`tel:${siteContent.contact.phoneRaw}`}
                className="font-medium text-[var(--primary-dark)] underline underline-offset-4"
              >
                {siteContent.contact.phone}
              </a>
              .
            </p>
          </section>
        </div>

        <div className="mt-10 border-t border-[rgba(217,150,43,0.2)] pt-6">
          <Link
            to="/"
            className="text-sm font-semibold text-[var(--primary-dark)] underline underline-offset-4"
          >
            &larr; Back to Home
          </Link>
        </div>
      </article>
    </main>
  );
}
