import { PlayCircle } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { TopographicDivider } from './CartographicIcons';
import CtaButton from './CtaButton';

export default function DemoVideoSection() {
  return (
    <section id="demo" className="relative px-5 py-14 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-3xl text-center">
        <TopographicDivider />

        <div className="mt-8">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E9BA68]/35 bg-[#E9BA68]/10 px-4 py-1">
            <PlayCircle className="h-4 w-4 text-[#E9BA68]" aria-hidden="true" />
            <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#E9BA68]">
              Prueba el curso por dentro
            </span>
          </div>

          <h2 className="title-accent font-display text-[1.7rem] leading-[1.2] font-bold tracking-[-0.015em] text-[#FAFAFA] sm:text-[2.2rem]">
            ¿Quieres ver cómo son las clases reales?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-[1rem] leading-[1.7] text-[#D2D9B9] sm:text-[1.075rem]">
            Mira gratis la{' '}
            <strong className="font-semibold text-[#FAFAFA]">
              Clase 1.1: ¿Qué es la vocación? (4 minutos)
            </strong>{' '}
            y compártela con tu hijo para que conozca la dinámica y calidad
            visual del curso.
          </p>
        </div>

        {/* Responsive 16:9 YouTube embed */}
        <div className="carto-frame-luminous carto-ticks mt-8 overflow-hidden rounded-2xl p-1.5 sm:p-2">
          <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#0b1220]">
            <iframe
              src={`https://www.youtube.com/embed/${siteConfig.DEMO_VIDEO_YOUTUBE_ID}?rel=0`}
              title="Clase 1.1: ¿Qué es la vocación? — Demo gratuita de Decide tu futuro"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-md">
          <CtaButton>
            QUIERO EL CURSO COMPLETO POR {siteConfig.PRICE_DISPLAY} →
          </CtaButton>
        </div>
      </div>
    </section>
  );
}
