import { ArrowDown, ArrowRight, Fingerprint, KeyRound, Map } from 'lucide-react';
import { methodSteps } from '../data/content';
import { TopographicDivider } from './CartographicIcons';

const stepIcons = {
  '01': Fingerprint,
  '02': Map,
  '03': KeyRound,
};

const accentStyles = {
  turquoise: {
    ring: 'border-[#76BBA2]/45 bg-[#153F3C]/75 text-[#76BBA2]',
    badge: 'text-[#76BBA2]',
    border: 'border-[#76BBA2]/30',
  },
  mixed: {
    ring: 'border-[#76BBA2]/40 bg-gradient-to-br from-[#153F3C]/80 to-[#E9BA68]/20 text-[#D2D9B9]',
    badge: 'text-[#D2D9B9]',
    border: 'border-[#76BBA2]/30',
  },
  gold: {
    ring: 'border-[#E9BA68]/50 bg-[#E9BA68]/15 text-[#E9BA68]',
    badge: 'text-[#E9BA68]',
    border: 'border-[#E9BA68]/38',
  },
};

export default function MethodSection() {
  return (
    <section id="metodo" className="relative px-5 py-14 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <TopographicDivider />

        <div className="mt-8 text-center">
          <h2 className="title-accent font-display text-[1.7rem] leading-[1.2] font-bold tracking-[-0.015em] text-[#FAFAFA] sm:text-[2.2rem]">
            El error de la orientación vocacional tradicional:{' '}
            <span className="text-[#76BBA2]">empezar por el final.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[1rem] leading-[1.7] text-[#D2D9B9] sm:text-[1.075rem]">
            Casi todos los tests y charlas empiezan preguntando: «¿Qué carrera
            quieres estudiar?». Pero un adolescente de 15 o 16 años no puede
            elegir una herramienta si todavía no sabe qué quiere construir.
          </p>
        </div>

        {/* Route pill overview */}
        <div
          className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
          aria-label="Ruta del método: Vocación, Ocupación, Profesión"
        >
          <span className="rounded-full border border-[#76BBA2]/40 bg-[#153F3C]/65 px-3.5 py-1 text-xs sm:text-sm font-semibold text-[#76BBA2]">
            Vocación
          </span>
          <ArrowRight className="h-4 w-4 text-[#D2D9B9]/60" aria-hidden="true" />
          <span className="rounded-full border border-[#D2D9B9]/35 bg-[#162238] px-3.5 py-1 text-xs sm:text-sm font-semibold text-[#D2D9B9]">
            Ocupación
          </span>
          <ArrowRight className="h-4 w-4 text-[#D2D9B9]/60" aria-hidden="true" />
          <span className="rounded-full border border-[#E9BA68]/45 bg-[#E9BA68]/15 px-3.5 py-1 text-xs sm:text-sm font-semibold text-[#E9BA68]">
            Profesión
          </span>
        </div>

        {/* Connected 3-step vertical route */}
        <div className="relative mt-9 space-y-5">
          {/* Vertical dashed route track */}
          <div
            className="pointer-events-none absolute top-8 bottom-8 left-[31px] hidden w-px border-l-2 border-dashed border-[#76BBA2]/30 sm:block"
            aria-hidden="true"
          />

          {methodSteps.map((item, idx) => {
            const Icon = stepIcons[item.step];
            const style = accentStyles[item.accent];
            return (
              <div key={item.step} className="relative">
                <article
                  className={`carto-panel rounded-2xl p-6 sm:p-7 ${style.border}`}
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
                    {/* Node */}
                    <div
                      className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${style.ring}`}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>

                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span
                          className={`font-display text-xs font-bold uppercase tracking-[0.14em] ${style.badge}`}
                        >
                          Paso {item.step} · {item.label}
                        </span>
                      </div>

                      <h3 className="mt-1.5 font-display text-[1.28rem] font-bold text-[#FAFAFA] sm:text-[1.4rem]">
                        {item.title}{' '}
                        <span className="font-semibold text-[#D2D9B9]">
                          ({item.question})
                        </span>
                      </h3>

                      <p className="mt-2.5 text-[1rem] leading-[1.7] text-[#D2D9B9]">
                        {item.body}
                        {item.highlights.map((h) => (
                          <span key={h.bold}>
                            <strong className="font-semibold text-[#FAFAFA]">
                              {h.bold}
                            </strong>
                            {h.text}
                          </span>
                        ))}
                        {item.example && (
                          <em className="italic text-[#D2D9B9]/95">
                            {item.example}
                          </em>
                        )}
                      </p>
                    </div>
                  </div>
                </article>

                {/* Mobile connector arrow between steps */}
                {idx < methodSteps.length - 1 && (
                  <div
                    className="flex justify-center py-1 text-[#76BBA2]/55 sm:hidden"
                    aria-hidden="true"
                  >
                    <ArrowDown className="h-4 w-4" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
