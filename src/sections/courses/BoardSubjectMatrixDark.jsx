import { useState } from "react";
import { siteContent } from "../../data/content";
import Button from "../../components/Button";

export default function BoardSubjectMatrixDark() {
  const [boardId, setBoardId] = useState(siteContent.boards[0].id);
  const [gradeId, setGradeId] = useState(siteContent.gradeBands[0].id);

  return (
    <section
      className="relative w-full py-16 md:py-24 px-[clamp(16px,4vw,64px)] text-[var(--on-dark)]"
      style={{ background: "linear-gradient(180deg, #1F1812 0%, #2B2118 100%)" }}
    >
      <div className="mx-auto max-w-[1680px]">
        <div className="text-center">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--primary-light)]">
            🎯 Interactive Explorer
          </span>
          <h2 className="mt-2 font-serif text-[var(--on-dark)]">
            Board &times; Subject{" "}
            <span className="italic font-medium text-[var(--primary)]">Matrix</span>
          </h2>
          <p className="mt-3 text-sm text-[var(--on-dark-muted)]">
            Select a board and grade band. Subject availability is confirmed on enquiry.
          </p>
        </div>

        {/* Board Pills */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {siteContent.boards.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setBoardId(b.id)}
              className={`rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                boardId === b.id
                  ? "bg-gold-gradient text-white"
                  : "border border-[var(--dark-border)] bg-[var(--dark-card)] text-[var(--on-dark)]"
              }`}
            >
              {b.name}
            </button>
          ))}
        </div>

        {/* Grade Band Pills */}
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {siteContent.gradeBands.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setGradeId(g.id)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                gradeId === g.id
                  ? "bg-white text-[var(--heading)]"
                  : "border border-white/20 bg-white/5 text-[var(--on-dark-muted)]"
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>

        {/* Subjects Grid */}
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {siteContent.subjects.map((s) => (
            <div
              key={s.id}
              className="rounded-[20px] border border-[var(--dark-border)] bg-[var(--dark-card)] p-5 text-center"
            >
              <span className="text-2xl">{s.emoji}</span>
              <h3 className="mt-2 font-serif text-base font-semibold text-white">
                {s.name}
              </h3>
              <p className="mt-1 text-[11px] text-[var(--on-dark-muted)]">
                Availability confirmed on enquiry
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button
            to={`/contact?programme=School%20Tuition&board=${encodeURIComponent(boardId)}`}
            variant="primary"
          >
            Enquire for This Combination
          </Button>
        </div>
      </div>
    </section>
  );
}
