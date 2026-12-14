import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { siteContent } from "../data/content";
import Reveal from "../components/Reveal";

export default function BoardsWeTeachDark() {
  return (
    <section
      className="relative w-full overflow-hidden py-16 md:py-24 px-[clamp(16px,4vw,64px)] text-[var(--on-dark)]"
      style={{ background: "linear-gradient(180deg, #1F1812 0%, #2B2118 100%)" }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: "radial-gradient(#D9962B 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1680px]">
        <div className="text-center">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--primary-light)]">
            📘 Curricula Supported
          </span>
          <h2 className="mt-2 font-serif text-[var(--on-dark)]">
            Boards We{" "}
            <span className="italic font-medium text-[var(--primary)]">Teach</span>
          </h2>
        </div>

        <div className="mt-12 flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory lg:grid lg:grid-cols-5 lg:overflow-visible">
          {siteContent.boards.map((board, idx) => (
            <Reveal
              key={board.id}
              delay={idx * 0.06}
              className="min-w-[240px] snap-center lg:min-w-0"
            >
              <div className="flex h-full flex-col justify-between rounded-[24px] border border-[var(--dark-border)] bg-[var(--dark-card)] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:bg-[var(--dark-card-hover)] hover:shadow-[var(--shadow-glow)]">
                <div>
                  <span className="font-serif text-3xl font-bold text-[var(--primary)]">
                    {board.short}
                  </span>
                  <h3 className="mt-3 font-serif text-lg font-semibold text-white">
                    {board.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--on-dark-muted)]">
                    {board.description}
                  </p>
                </div>

                <Link
                  to={`/contact?programme=School%20Tuition&board=${encodeURIComponent(board.id)}`}
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--primary-light)] hover:underline"
                >
                  Enquire <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
