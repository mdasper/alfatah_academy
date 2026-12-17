import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { REVEAL_EASE } from "../animations/easings";
import { useMediaQuery } from "../hooks/useMediaQuery";
import Button from "./Button";
import SplitText from "./SplitText";

const PAGE_HERO_CONFIG = {
  About: {
    image:
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1600&q=80",
    align: "left",
    emoji: "🏛️",
  },
  Courses: {
    image:
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1600&q=80",
    align: "center",
    emoji: "📚",
  },
  Faculty: {
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80",
    align: "left",
    emoji: "👩‍🏫",
  },
  Contact: {
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1600&q=80",
    align: "center",
    emoji: "💬",
  },
};

export default function PageHero({
  breadcrumb,
  titleBefore,
  titleAccent,
  titleAfter,
  subtitle,
  image,
  align,
}) {
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const config = PAGE_HERO_CONFIG[breadcrumb] || PAGE_HERO_CONFIG.About;
  const bgImage = image || config.image;
  const textAlign = align || config.align;
  const isLeft = textAlign === "left";

  return (
    <section className="relative flex min-h-[65dvh] min-h-[460px] w-full items-center overflow-hidden bg-[#2B2118] pt-36 pb-24">
      {/* Full-bleed background image */}
      <motion.img
        src={bgImage}
        alt={`${breadcrumb} — Alfatah Academy`}
        width="1600"
        height="900"
        initial={prefersReducedMotion ? false : { scale: 1.06 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.1, ease: REVEAL_EASE }}
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Warm-brown gradient overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background: isLeft
            ? "linear-gradient(90deg, rgba(43,33,24,0.88) 0%, rgba(43,33,24,0.58) 60%, rgba(43,33,24,0.32) 100%)"
            : "linear-gradient(180deg, rgba(43,33,24,0.72) 0%, rgba(43,33,24,0.68) 100%)",
        }}
      />

      <div
        className={`relative z-10 mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12 ${
          isLeft ? "text-center md:text-left" : "text-center"
        }`}
      >
        {/* Breadcrumb Pill */}
        <motion.nav
          aria-label="Breadcrumb"
          initial={prefersReducedMotion ? false : { opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35, ease: REVEAL_EASE }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-md"
        >
          <span>{config.emoji}</span>
          <Link to="/" className="transition-colors hover:text-[var(--primary-light)]">
            Home
          </Link>
          <span className="text-[var(--primary-light)]">/</span>
          <span className="text-[var(--primary-light)]">{breadcrumb}</span>
        </motion.nav>

        {/* Title */}
        <h1
          className={`font-serif text-[2.25rem] sm:text-5xl lg:text-[4rem] font-semibold leading-[1.08] tracking-[-0.02em] text-white ${
            isLeft ? "max-w-3xl" : "mx-auto max-w-4xl"
          }`}
        >
          {titleBefore && (
            <>
              <SplitText text={titleBefore} mode="words" immediate delay={0.42} />{" "}
            </>
          )}
          {titleAccent && (
            <span className="italic font-medium text-[var(--primary-light)]">
              <SplitText text={titleAccent} mode="words" immediate delay={0.5} />
            </span>
          )}
          {titleAfter && (
            <>
              {" "}
              <SplitText text={titleAfter} mode="words" immediate delay={0.58} />
            </>
          )}
        </h1>

        {/* Gold line drawing under title */}
        <motion.div
          initial={prefersReducedMotion ? false : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.75, delay: 0.6, ease: REVEAL_EASE }}
          className={`mt-4 h-[2px] w-24 origin-left bg-gold-gradient ${
            isLeft ? "mx-auto md:mx-0" : "mx-auto"
          }`}
        />

        {/* Subtitle */}
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65, ease: REVEAL_EASE }}
          className={`mt-5 max-w-2xl text-base sm:text-lg text-[var(--bg-deep)]/95 ${
            isLeft ? "mx-auto md:mx-0" : "mx-auto"
          }`}
        >
          {subtitle}
        </motion.p>

        {breadcrumb !== "Contact" && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.75, ease: REVEAL_EASE }}
            className={`mt-8 ${isLeft ? "flex justify-center md:justify-start" : "flex justify-center"}`}
          >
            <Button to="/contact" variant="primary">
              Book Free Demo
            </Button>
          </motion.div>
        )}
      </div>

      {/* Organic Wave Divider */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 overflow-hidden leading-none"
        aria-hidden="true"
      >
        <svg
          className="relative block h-10 w-full text-[var(--bg)] md:h-14"
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          fill="currentColor"
        >
          <path d="M0,32 C360,80 1080,0 1440,48 L1440,80 L0,80 Z" />
        </svg>
      </div>
    </section>
  );
}
