import { FileCheck2, Info } from 'lucide-react';
import { missions } from '../data/content';
import { TopographicDivider } from './CartographicIcons';

export default function MissionsSection() {
  return (
    <section id="misiones" className="relative px-5 py-14 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-4xl">
        <TopographicDivider />

        <div className="mx-auto mt-8 max-w-3xl text-center">
          <h2 className="title-accent font-display text-[1.7rem] leading-[1.2] font-bold tracking-[-0.015em] text-[#FAFAFA] sm:text-[2.2rem]">
            Una experiencia diseñada para que tu hijo quiera terminarla{' '}
            <span className="text-[#E9BA68]">
              (no otra clase aburrida del colegio).
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[1rem] leading-[1.7] text-[#D2D9B9] sm:text-[1.075rem]">
            El curso está estructurado como una aventura de descubrimiento en{' '}
            <strong className="font-semibold text-[#FAFAFA]">
              15 videoclases prácticas
            </strong>{' '}
            (más las sesiones de bienvenida y cierre), divididas en{' '}
            <strong className="font-semibold text-[#FAFAFA]">5 misiones</strong>,
            que tu hijo avanza a su propio ritmo desde su celular o computadora:
          </p>
        </div>

        {/* Mission cover cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {missions.map((mission, index) => {
            const isLastOdd = index === missions.length - 1;
            return (
              <article
                key={mission.id}
                className={`carto-panel carto-panel-hover flex flex-col overflow-hidden rounded-2xl ${
                  isLastOdd ? 'sm:col-span-2 sm:mx-auto sm:w-full sm:max-w-[calc(50%-0.625rem)]' : ''
                }`}
              >
                <div className="relative aspect-video w-full overflow-hidden border-b border-[#76BBA2]/20 bg-[#0d1524]">
                  <img
                    src={mission.image}
                    alt={mission.alt}
                    width="960"
                    height="540"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <span className="inline-flex w-fit items-center rounded-md border border-[#76BBA2]/35 bg-[#153F3C]/65 px-2.5 py-0.5 font-display text-[11px] font-bold uppercase tracking-[0.12em] text-[#76BBA2]">
                    {mission.badge}
                  </span>
                  <h3 className="mt-2.5 font-display text-[1.2rem] font-bold text-[#FAFAFA]">
                    {mission.badge === mission.title
                      ? mission.title
                      : `${mission.badge} · ${mission.title}`}
                  </h3>
                  <p className="mt-2 text-[0.98rem] leading-[1.65] text-[#D2D9B9]">
                    {mission.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Tangible outcome highlight box */}
        <div className="carto-frame-luminous carto-ticks mx-auto mt-10 max-w-3xl rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E9BA68]/45 bg-[#E9BA68]/15 text-[#E9BA68]">
              <FileCheck2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="space-y-3">
              <p className="text-[1.02rem] leading-[1.7] text-[#FAFAFA]">
                <strong className="font-display font-bold text-[#E9BA68]">
                  Resultado tangible:
                </strong>{' '}
                Al terminar, tu hijo habrá construido su propia{' '}
                <strong className="font-semibold text-[#FAFAFA]">
                  Ruta Vocacional Personal
                </strong>
                , un registro privado con sus descubrimientos, alternativas
                investigadas y su próximo paso concreto.
              </p>

              <p className="flex items-start gap-2 rounded-xl border border-[#76BBA2]/20 bg-[#111A2B]/65 px-4 py-3 text-[0.92rem] leading-[1.6] text-[#D2D9B9]">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#76BBA2]"
                  aria-hidden="true"
                />
                <span>
                  <em className="italic">Nota transparente:</em> Este es un
                  curso 100 % autoasistido; no incluye sesiones 1 a 1 ni
                  informes personalizados, precisamente para mantenerlo
                  accesible para cualquier familia y fomentar la autonomía de tu
                  hijo.
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
