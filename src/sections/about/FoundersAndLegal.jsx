import Reveal from "../../components/Reveal";
import SmartImage from "../../components/SmartImage";

const DIRECTORS = [
  {
    name: "Kader Mohaideen Niyazi Asma Aheth",
    role: "Founder & Director",
    image: "/images/founder-asma.jpg",
  },
  {
    name: "Mohamed Farook Kader Mohaideen Niyazi",
    role: "Director",
    image: "/images/director-farook.webp",
  },
];

const LEADERSHIP_TEAM = [
  {
    name: "Mr. Fasil",
    role: "Executive Director & Finance Head",
    image: "/images/team-fasil.jpg",
  },
  {
    name: "Cefana",
    role: "HR & Sales Head",
    image: "/images/team-cefana.jpg",
  },
  {
    name: "Mrs. Farwa Yasar",
    role: "Academic Coordinator & Monitor",
    image: "/images/team-farwa.jpg",
  },
];

export default function FoundersAndLegal() {
  return (
    <section className="relative w-full overflow-hidden bg-[#1F1812] py-16 md:py-24 px-[clamp(16px,4vw,64px)] text-[var(--on-dark)]">
      <div className="mx-auto max-w-4xl text-center">
        <Reveal>
          <h2 className="font-serif text-3xl font-semibold text-white sm:text-4xl md:text-5xl">
            The people behind Al-Fath
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-12">
          {DIRECTORS.map((director, idx) => (
            <Reveal key={director.name} delay={idx * 0.1}>
              <div className="flex flex-col items-center">
                <div className="aspect-square w-52 overflow-hidden rounded-[24px] border-2 border-[rgba(217,150,43,0.65)] bg-[#cbd3de] ring-4 ring-[rgba(217,150,43,0.15)] shadow-[0_14px_36px_rgba(0,0,0,0.45)] sm:w-60">
                  <SmartImage
                    src={director.image}
                    alt={director.name}
                    width="240"
                    height="240"
                    className="h-full w-full object-contain"
                  />
                </div>
                <h3 className="mt-6 max-w-xs font-serif text-xl font-semibold leading-snug text-white sm:text-2xl">
                  {director.name}
                </h3>
                <p className="mt-2 text-sm font-medium text-[var(--primary-light)]">
                  {director.role}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-8">
          {LEADERSHIP_TEAM.map((member, idx) => (
            <Reveal key={member.name} delay={idx * 0.1}>
              <div className="flex flex-col items-center">
                <div className="aspect-square w-44 overflow-hidden rounded-[24px] border-2 border-[rgba(217,150,43,0.65)] bg-[#cbd3de] ring-4 ring-[rgba(217,150,43,0.15)] shadow-[0_14px_36px_rgba(0,0,0,0.45)] sm:w-48">
                  <SmartImage
                    src={member.image}
                    alt={member.name}
                    width="192"
                    height="192"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <h3 className="mt-5 max-w-xs font-serif text-lg font-semibold leading-snug text-white sm:text-xl">
                  {member.name}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-[var(--primary-light)]">
                  {member.role}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.18}>
          <div className="mt-12 border-t border-[var(--dark-border)] pt-8">
            <dl className="grid grid-cols-1 gap-6 text-center sm:grid-cols-3">
              <div>
                <dt className="text-xs font-medium text-[var(--primary-light)]">CIN</dt>
                <dd className="mt-1 font-mono text-sm font-semibold text-white">
                  U85500TN2026PTC198249
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[var(--primary-light)]">Registrar</dt>
                <dd className="mt-1 text-sm font-semibold text-white">
                  ROC Chennai (MCA, India)
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[var(--primary-light)]">Incorporated</dt>
                <dd className="mt-1 text-sm font-semibold text-white">
                  23 September 2026
                </dd>
              </div>
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
