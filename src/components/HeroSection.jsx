import { ShieldCheck } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { CompassMark } from './CartographicIcons';
import CtaButton from './CtaButton';

export default function HeroSection() {
  const heroVideoId = siteConfig.HERO_VSL_YOUTUBE_ID?.trim() || '';

  return (
    <section
      id="inicio"
      className="relative px-5 pt-10 pb-14 sm:px-8 sm:pt-14 sm:pb-20"
    >
      <div className="mx-auto max-w-3xl text-center">
        {/* Subtle badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#76BBA2]/35 bg-[#153F3C]/55 px-4 py-1.5 backdrop-blur-sm">
          <CompassMark className="h-4 w-4 text-[#76BBA2] shrink-0" />
          <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#D2D9B9]">
            Para padres de adolescentes de 14 a 17 años
          </span>
        </div>

        {/* H1 */}
        <h1 className="title-accent font-display text-[1.95rem] leading-[1.15] font-bold tracking-[-0.02em] text-[#FAFAFA] sm:text-[2.65rem] md:text-[2.95rem]">
          Si alguna vez te ha costado levantarte un lunes a las 7:00 a. m. porque
          no amas lo que haces…{' '}
          <span className="text-[#E9BA68]">
            regálale a tu hijo una historia distinta.
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mx-auto mt-6 max-w-2xl text-[1rem] leading-[1.7] text-[#D2D9B9] sm:text-[1.125rem]">
          Elegir una carrera a ciegas sale demasiado caro en tiempo, dinero y
          felicidad. <strong className="font-semibold text-[#FAFAFA]">Decide tu futuro</strong>{' '}
          es el curso online de coaching y orientación vocacional que le da a tu
          hijo las herramientas para conocerse, explorar carreras reales y
          construir su propio camino con seguridad, sin que tú tengas que elegir
          por él.
        </p>

        {/* Main Media Container: Course Cover OR YouTube VSL 16:9 */}
        <div className="mt-9 sm:mt-11">
          {heroVideoId ? (
            <div className="carto-frame-luminous carto-ticks mx-auto max-w-3xl overflow-hidden rounded-2xl p-1.5 sm:p-2">
              <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#0b1220]">
                <iframe
                  src={`https://www.youtube.com/embed/${heroVideoId}?rel=0&modestbranding=1`}
                  title="Video de presentación — Decide tu futuro"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full border-0"
                />
              </div>
            </div>
          ) : (
            <div className="carto-frame-luminous carto-ticks mx-auto max-w-[340px] sm:max-w-[420px] overflow-hidden rounded-2xl p-2 sm:p-2.5">
              <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-[#0e1626]">
                <img
                  src="/images/portada-curso.jpg"
                  alt="Decide tu futuro — Coaching y orientación vocacional para adolescentes por Coach Enrique Aguilar"
                  width="1080"
                  height="1080"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          )}
        </div>

        {/* Primary CTA */}
        <div className="mx-auto mt-9 max-w-lg sm:mt-10">
          <CtaButton>
            QUIERO REGALARLE ESTA HERRAMIENTA A MI HIJO →
          </CtaButton>
          <p className="mt-3.5 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-[13px] sm:text-sm leading-relaxed text-[#D2D9B9]/90">
            <ShieldCheck
              className="h-4 w-4 text-[#76BBA2] shrink-0"
              aria-hidden="true"
            />
            <span>
              Pago único de {siteConfig.PRICE_DISPLAY} · Acceso por 12 meses en
              Hotmart · Garantía de 7 días · 100 % online y a su ritmo.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
