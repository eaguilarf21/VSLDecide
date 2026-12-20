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
      className={`cta-gold inline-flex items-center justify-center text-center rounded-xl px-6 py-4 sm:px-8 sm:py-4.5 text-[15px] sm:text-base leading-snug tracking-[0.02em] ${
        fullWidth ? 'w-full' : 'w-full sm:w-auto'
      } ${className}`}
    >
      {children}
    </a>
  );
}
