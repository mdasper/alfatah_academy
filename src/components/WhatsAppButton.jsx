import { siteContent } from "../data/content";

export default function WhatsAppButton() {
  const instagram = siteContent.socials.find((s) => s.icon === "instagram");
  const facebook = siteContent.socials.find((s) => s.icon === "facebook");

  return (
    <div className="fixed right-6 bottom-6 z-40 hidden lg:flex flex-col items-center gap-3">
      {instagram && (
        <a
          href={instagram.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Follow us on Instagram"
          className="group relative flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white shadow-[0_8px_22px_rgba(220,39,67,0.35)] transition-transform duration-300 hover:scale-110"
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
          </svg>
          <span className="pointer-events-none absolute right-14 whitespace-nowrap rounded-full bg-[var(--heading)] px-3 py-1 text-xs font-medium text-[var(--bg)] opacity-0 shadow-[var(--shadow-md)] transition-all duration-300 translate-x-2 group-hover:translate-x-0 group-hover:opacity-100">
            Instagram
          </span>
        </a>
      )}

      {facebook && (
        <a
          href={facebook.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Follow us on Facebook"
          className="group relative flex h-11 w-11 items-center justify-center rounded-full bg-[#1877F2] text-white shadow-[0_8px_22px_rgba(24,119,242,0.35)] transition-transform duration-300 hover:scale-110"
        >
          <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15.12 5.32H17V2.14A26.11 26.11 0 0 0 14.26 2c-2.72 0-4.58 1.66-4.58 4.7v2.62H6.61v3.56h3.07V22h3.68v-9.12h3.06l.46-3.56h-3.52V7.05c0-1.05.29-1.73 1.76-1.73Z" />
          </svg>
          <span className="pointer-events-none absolute right-14 whitespace-nowrap rounded-full bg-[var(--heading)] px-3 py-1 text-xs font-medium text-[var(--bg)] opacity-0 shadow-[var(--shadow-md)] transition-all duration-300 translate-x-2 group-hover:translate-x-0 group-hover:opacity-100">
            Facebook
          </span>
        </a>
      )}

      <a
        href={siteContent.contact.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(37,211,102,0.38)] transition-transform duration-300 hover:scale-105"
      >
      {/* Pulse ring */}
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-[#25D366] opacity-35 animate-ping"
      />
      {/* Original WhatsApp SVG Logo */}
      <svg
        className="relative z-10 h-7 w-7 fill-current"
        viewBox="0 0 32 32"
        aria-hidden="true"
      >
        <path d="M16.002 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.59 4.46 1.71 6.4L3.2 28.8l6.56-1.72a12.74 12.74 0 0 0 6.24 1.62h.005c7.058 0 12.797-5.74 12.797-12.8 0-3.42-1.332-6.634-3.75-9.052A12.72 12.72 0 0 0 16.002 3.2Zm7.46 18.17c-.315.887-1.836 1.696-2.538 1.8-.65.097-1.473.138-2.378-.15-.55-.174-1.255-.406-2.16-.796-3.8-1.64-6.28-5.47-6.47-5.724-.19-.254-1.545-2.055-1.545-3.92 0-1.865.977-2.78 1.324-3.16.347-.38.758-.475 1.01-.475.252 0 .505.002.726.013.233.012.545-.088.853.652.315.76 1.073 2.62 1.168 2.81.095.19.158.412.032.665-.126.254-.19.412-.38.634-.19.222-.4.496-.57.665-.19.19-.388.396-.166.776.22.38.983 1.622 2.11 2.627 1.45 1.292 2.67 1.693 3.05 1.883.38.19.6.158.82-.095.22-.254.947-1.106 1.2-1.486.253-.38.505-.317.853-.19.347.127 2.21 1.043 2.59 1.233.38.19.632.285.726.444.095.158.095.918-.22 1.805Z" />
      </svg>

      {/* Tooltip on hover */}
      <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded-full bg-[var(--heading)] px-3.5 py-1.5 text-xs font-medium text-[var(--bg)] opacity-0 shadow-[var(--shadow-md)] transition-all duration-300 translate-x-2 group-hover:translate-x-0 group-hover:opacity-100">
        Chat with us
      </span>
      </a>
    </div>
  );
}
