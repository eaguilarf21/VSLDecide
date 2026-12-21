import { MousePointerClick } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function CtaButton({
  children,
  className = '',
  fullWidth = true,
  href = siteConfig.HOTMART_CHECKOUT_URL,
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`cta-gold group inline-flex items-center justify-center gap-2.5 text-center rounded-xl px-6 py-4 sm:px-8 sm:py-4.5 text-[15px] sm:text-base leading-snug tracking-[0.02em] ${
        fullWidth ? 'w-full' : 'w-full sm:w-auto'
      } ${className}`}
    >
      <span>{children}</span>
      <MousePointerClick
        className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:scale-110"
        strokeWidth={2.25}
        aria-hidden="true"
      />
    </a>
  );
}
