import Card from "../../components/Card";
import Reveal from "../../components/Reveal";
import SectionHeading from "../../components/SectionHeading";

const PLEDGES = [
  {
    name: "Prof. Tariq Mahmood",
    role: "Senior Mathematics",
    photo:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
    quote: "I pledge to never move to the next chapter until every student in my batch feels confident.",
  },
  {
    name: "Ms. Ayesha Siddiqui",
    role: "Physics & Science",
    photo:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
    quote: "I pledge to turn every formula into a real-world story students can visualize.",
  },
  {
    name: "Mrs. Nadia Farooq",
    role: "English & Rhetoric",
    photo:
      "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=200&q=80",
    quote: "I pledge to give every quiet student a safe voice and steady encouragement.",
  },
  {
    name: "Dr. Kamran Ali",
    role: "Chemistry",
    photo:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80",
    quote: "I pledge to test early, guide patiently, and celebrate every small breakthrough.",
  },
];

export default function TeachingPledge() {
  return (
    <section className="relative w-full bg-[var(--bg)] py-16 md:py-24 px-5 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading
          eyebrow="💛 Our Promise"
          title="Our Teaching"
          accent="Pledge"
        />

        <div className="mt-12 flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory lg:grid lg:grid-cols-4 lg:overflow-visible">
          {PLEDGES.map((p, idx) => (
            <Reveal
              key={p.name}
              delay={idx * 0.06}
              className="min-w-[270px] snap-center lg:min-w-0"
            >
              <Card className="flex h-full flex-col justify-between p-6">
                <p className="font-serif italic text-base leading-relaxed text-[var(--on-dark)]">
                  &ldquo;{p.quote}&rdquo;
                </p>
                <div className="mt-6 flex items-center gap-3 border-t border-[var(--dark-border)] pt-4">
                  <img
                    src={p.photo}
                    alt={p.name}
                    loading="lazy"
                    width="48"
                    height="48"
                    className="h-11 w-11 rounded-full object-cover border border-[var(--primary)]/40"
                  />
                  <div>
                    <p className="font-serif text-sm font-semibold text-[var(--on-dark)]">
                      {p.name}
                    </p>
                    <p className="text-[11px] text-[var(--on-dark-muted)]">{p.role}</p>
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
