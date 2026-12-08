import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { siteContent } from "../../data/content";
import { LUXURY_EASE } from "../../animations/easings";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import Button from "../../components/Button";

export default function MapSection() {
  const { mapEmbedUrl, mapDirectionsUrl } = siteContent.pages.contact;
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  return (
    <section className="relative bg-[var(--bg-soft)] py-[72px] md:py-[130px] px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1280px]">
        <motion.div
          initial={
            prefersReducedMotion
              ? { opacity: 1 }
              : { clipPath: "inset(100% 0% 0% 0%)" }
          }
          whileInView={
            prefersReducedMotion
              ? { opacity: 1 }
              : { clipPath: "inset(0% 0% 0% 0%)" }
          }
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: LUXURY_EASE }}
          className="relative h-[420px] w-full overflow-hidden rounded-[28px] border border-[rgba(217,150,43,0.3)] shadow-[var(--shadow-lg)] md:h-[480px]"
        >
          <iframe
            title="Alfatah Academy Campus Location"
            src={mapEmbedUrl}
            loading="lazy"
            className="h-full w-full border-0"
            style={{ filter: "sepia(0.15) saturate(1.05)" }}
            referrerPolicy="no-referrer-when-downgrade"
          />

          {/* Floating glass info card */}
          <div className="absolute bottom-5 left-5 right-5 sm:right-auto sm:max-w-sm rounded-[20px] border border-[rgba(217,150,43,0.28)] bg-white/85 p-5 shadow-[var(--shadow-md)] backdrop-blur-md">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[var(--primary-dark)]" />
              <div>
                <h3 className="font-serif text-lg font-semibold text-[var(--heading)]">
                  {siteContent.brand.name}
                </h3>
                <p className="mt-1 text-xs text-[var(--text)]">
                  {siteContent.contact.address}
                </p>
              </div>
            </div>
            <div className="mt-4">
              <Button href={mapDirectionsUrl} variant="primary" className="!px-5 !py-2 !text-xs">
                Get Directions
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
