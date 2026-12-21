import { Building2, ShieldCheck, UserCheck } from "lucide-react";
import SectionHeading from "../../components/SectionHeading";
import Reveal from "../../components/Reveal";

const DIRECTORS = [
  {
    name: "Kader Mohaideen Niyazi Asma Aheth",
    role: "Founder & Director",
  },
  {
    name: "Mohamed Farook Kader Mohaideen Niyazi",
    role: "Director",
  },
];

export default function FoundersAndLegal() {
  return (
    <section className="relative w-full overflow-hidden bg-[#1F1812] py-16 md:py-24 px-[clamp(16px,4vw,64px)] text-[var(--on-dark)]">
      <div className="mx-auto max-w-[1680px]">
        <SectionHeading
          eyebrow="Leadership & Registration"
          titleBefore="Founders &"
          titleHighlight="Corporate"
          titleAfter="Trust"
          subtitle="Officially incorporated in India under the Ministry of Corporate Affairs, led by dedicated directors committed to quality online education."
          dark
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Directors / Founders */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            {DIRECTORS.map((director, idx) => (
              <Reveal key={director.name} delay={idx * 0.1}>
                <div className="flex h-full flex-col justify-between rounded-[24px] border border-[var(--dark-border)] bg-[var(--dark-card)] p-6 shadow-[var(--shadow-lg)] sm:p-8">
                  <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-gradient text-white shadow-[var(--shadow-glow)]">
                      <UserCheck className="h-6 w-6" />
                    </div>
                    <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--primary-light)]">
                      {director.role}
                    </p>
                    <h3 className="mt-2 font-serif text-xl font-semibold text-white sm:text-2xl">
                      {director.name}
                    </h3>
                  </div>
                  <p className="mt-6 border-t border-[var(--dark-border)] pt-4 text-xs text-[var(--on-dark-muted)]">
                    AL-FATH ONLINE TUTORING PRIVATE LIMITED
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* MCA / Private Limited Registration Card */}
          <div className="lg:col-span-5">
            <Reveal delay={0.18}>
              <div className="flex h-full flex-col justify-between rounded-[24px] border border-[rgba(217,150,43,0.4)] bg-gradient-to-br from-[#2B2118] to-[#1F1812] p-6 shadow-[var(--shadow-lg)] sm:p-8">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(217,150,43,0.35)] bg-[rgba(217,150,43,0.12)] px-3.5 py-1.5 text-xs font-semibold text-[var(--primary-light)]">
                    <ShieldCheck className="h-4 w-4" />
                    Registered Private Limited Company
                  </div>

                  <h3 className="mt-5 font-serif text-2xl font-semibold text-white">
                    AL-FATH ONLINE TUTORING PRIVATE LIMITED
                  </h3>

                  <dl className="mt-6 space-y-3 text-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--dark-border)] pb-2.5">
                      <dt className="text-[var(--on-dark-muted)]">CIN Number</dt>
                      <dd className="font-mono font-semibold text-[var(--primary-light)]">
                        U85500TN2026PTC198249
                      </dd>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--dark-border)] pb-2.5">
                      <dt className="text-[var(--on-dark-muted)]">Registrar</dt>
                      <dd className="font-medium text-white">ROC Chennai (MCA, India)</dd>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <dt className="text-[var(--on-dark-muted)]">Incorporated</dt>
                      <dd className="font-medium text-white">23 September 2026</dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-6 flex items-center gap-2 text-xs text-[var(--on-dark-muted)]">
                  <Building2 className="h-4 w-4 shrink-0 text-[var(--primary)]" />
                  <span>Verified corporate entity for Indian &amp; international families.</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
