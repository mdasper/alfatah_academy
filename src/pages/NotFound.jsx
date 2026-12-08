import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import Button from "../components/Button";

export default function NotFound() {
  return (
    <main className="relative flex min-h-[85vh] flex-col items-center justify-center overflow-hidden px-4 pt-28 pb-20 text-center">
      <div className="pointer-events-none absolute h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(237,187,99,0.22)_0%,transparent_70%)] blur-3xl" />

      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gold-gradient text-white shadow-[var(--shadow-glow)]"
      >
        <GraduationCap className="h-8 w-8" />
      </motion.div>

      <h1 className="font-serif text-7xl sm:text-9xl font-bold text-[var(--heading)] tracking-[-0.03em]">
        4<span className="gold-italic">0</span>4
      </h1>

      <p className="mt-4 max-w-md text-base text-[var(--text)]">
        The page you are looking for seems to have wandered off the syllabus.
        Let&apos;s guide you back home.
      </p>

      <div className="mt-8">
        <Button to="/" variant="primary">
          Back to Home
        </Button>
      </div>
    </main>
  );
}
