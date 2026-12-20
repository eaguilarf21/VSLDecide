import { MessageCircle } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { CompassMark } from './CartographicIcons';
import CtaButton from './CtaButton';

export default function ClosingFooter() {
  return (
    <section className="relative px-5 pt-10 pb-12 sm:px-8 sm:pt-14 sm:pb-16">
      <div className="mx-auto max-w-3xl">
        {/* Emotional closing card */}
        <div className="carto-panel carto-ticks rounded-3xl px-6 py-10 text-center sm:px-10 sm:py-12">
          <div className="mx-auto mb-5 flex justify-center">
            <CompassMark className="h-10 w-10 text-[#76BBA2]" />
          </div>

          <h2 className="title-accent mx-auto max-w-2xl font-display text-[1.5rem] leading-[1.3] font-bold text-[#FAFAFA] sm:text-[2rem]">
            El mejor regalo que puedes darle a tu hijo antes de que termine el
            colegio no es una respuesta:{' '}
            <span className="text-[#E9BA68]">
              es el criterio para encontrar la suya.
            </span>
          </h2>

          <div className="mx-auto mt-8 max-w-md">
            <CtaButton>
              QUIERO ACCEDER AL CURSO POR {siteConfig.PRICE_DISPLAY} →
            </CtaButton>
          </div>
        </div>

        {/* Discreet footer (no legal links) */}
        <footer className="mt-12 border-t border-[#76BBA2]/18 pt-7 text-center">
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-5">
            <p className="text-[0.9rem] text-[#D2D9B9]/85">
              © Decide tu futuro · Por Coach Enrique Aguilar
            </p>
            <span
              className="hidden h-4 w-px bg-[#76BBA2]/30 sm:inline-block"
              aria-hidden="true"
            />
            <a
              href={siteConfig.WHATSAPP_SUPPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#76BBA2]/35 bg-[#153F3C]/45 px-4 py-1.5 text-[0.88rem] font-medium text-[#76BBA2] transition-colors hover:border-[#E9BA68]/55 hover:text-[#E9BA68]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              ¿Consultas? Escríbeme por WhatsApp
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
