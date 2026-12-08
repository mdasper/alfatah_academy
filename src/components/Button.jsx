import { Link } from "react-router-dom";
import Magnetic from "./Magnetic";

export default function Button({
  children,
  variant = "primary",
  to,
  href,
  onClick,
  className = "",
  type = "button",
  ...props
}) {
  const baseClasses =
    "btn-shine relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-all duration-300 select-none";

  const variants = {
    primary:
      "bg-gold-gradient text-white shadow-[var(--shadow-glow)] hover:shadow-[0_18px_48px_rgba(180,130,60,0.24)] hover:-translate-y-0.5",
    secondary:
      "bg-transparent border-[1.5px] border-[var(--primary)] text-[var(--primary)] hover:bg-[var(--primary)] hover:text-white hover:shadow-[var(--shadow-glow)] hover:-translate-y-0.5",
    white:
      "bg-white text-[var(--primary-dark)] shadow-[var(--shadow-md)] hover:shadow-[var(--shadow-lg)] hover:-translate-y-0.5",
  };

  const combinedClasses = `${baseClasses} ${variants[variant] || variants.primary} ${className}`;

  const content = (
    <Magnetic>
      {to ? (
        <Link to={to} className={combinedClasses} data-cursor="hover" {...props}>
          {children}
        </Link>
      ) : href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={combinedClasses}
          data-cursor="hover"
          {...props}
        >
          {children}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          className={combinedClasses}
          data-cursor="hover"
          {...props}
        >
          {children}
        </button>
      )}
    </Magnetic>
  );

  return content;
}
