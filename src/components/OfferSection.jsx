import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { offerIncludes } from '../data/content';
import { CompassMark, TopographicDivider } from './CartographicIcons';
import CtaButton from './CtaButton';

export default function OfferSection() {
  return (
    <section id="oferta" className="relative px-5 py-14 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <TopographicDivider />

        <div className="mt-8 text-center">
          <h2 className="title-accent font-display text-[1.7rem] leading-[1.2] font-bold tracking-[-0.015em] text-[#FAFAFA] sm:text-[2.2rem]">
            ¿Cuánto cuesta equivocarse de carrera…{' '}
            <span className="text-[#E9BA68]">
              versus darle hoy el mapa para elegir bien?
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[1rem] leading-[1.7] text-[#D2D9B9] sm:text-[1.075rem]">
            Un ciclo universitario perdido, un cambio de carrera a mitad de
            camino o años de frustración cuestan miles de soles y mucho desgaste
            emocional. Hoy puedes darle a tu hijo una guía estructurada por una
            fracción mínima:
          </p>
        </div>

        {/* Highlighted conversion card */}
        <div className="carto-frame-luminous carto-ticks mt-10 rounded-3xl p-6 sm:p-10">
          <div className="flex items-center justify-center gap-2.5 text-center">
            <CompassMark className="h-5 w-5 shrink-0 text-[#E9BA68]" />
            <h3 className="font-display text-[1.22rem] font-bold text-[#FAFAFA] sm:text-[1.4rem]">
              Todo esto recibes hoy con tu acceso inmediato:
            </h3>
          </div>

          <ul className="mt-7 space-y-4">
            {offerIncludes.map((item, idx) => (
              <li key={item} className="flex items-start gap-3.5">
                <CheckCircle2
                  className={`mt-0.5 h-5 w-5 shrink-0 ${
                    idx % 2 === 0 ? 'text-[#76BBA2]' : 'text-[#E9BA68]'
                  }`}
                  aria-hidden="true"
                />
                <span className="text-[1rem] leading-[1.6] text-[#FAFAFA]/95">
                  {item}
                </span>
              </li>
            ))}
          </ul>

          {/* Price block */}
          <div className="mt-8 rounded-2xl border border-[#76BBA2]/25 bg-[#111A2B]/80 px-5 py-6 text-center">
            <p className="font-display text-xs font-bold uppercase tracking-[0.16em] text-[#76BBA2]">
              Inversión única
            </p>
            <p className="mt-1 font-display text-[2.4rem] leading-none font-bold tracking-[-0.02em] text-[#E9BA68] sm:text-[2.95rem]">
              {siteConfig.PRICE_DISPLAY}
            </p>
            <p className="mt-2.5 text-[0.92rem] text-[#D2D9B9]">
              Pago único · Sin mensualidades ni cobros ocultos
            </p>
          </div>

          {/* Main CTA */}
          <div className="mt-7">
            <CtaButton>ADQUIRIR «DECIDE TU FUTURO» AHORA →</CtaButton>
          </div>

          {/* Guarantee seal */}
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#76BBA2]/20 bg-[#153F3C]/35 px-4 py-3.5 text-left">
            <ShieldCheck
              className="mt-0.5 h-5 w-5 shrink-0 text-[#76BBA2]"
              aria-hidden="true"
            />
            <p className="text-[0.88rem] leading-[1.6] text-[#D2D9B9]">
              <strong className="font-semibold text-[#FAFAFA]">
                Compra 100 % segura procesada por Hotmart
              </strong>{' '}
              · Garantía de satisfacción de 7 días: si sientes que el curso no
              es para tu hijo, puedes solicitar el reembolso total dentro de los
              primeros 7 días.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
