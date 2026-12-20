import { TopographicDivider } from './CartographicIcons';

export default function CreatorSection() {
  return (
    <section id="creador" className="relative px-5 py-14 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <TopographicDivider />

        <div className="carto-panel carto-ticks mt-8 rounded-2xl p-6 sm:p-9">
          <div className="flex flex-col items-center gap-7 sm:flex-row sm:items-start sm:gap-8">
            {/* Coach portrait with double turquoise/gold ring */}
            <div className="relative shrink-0">
              <div className="rounded-full bg-gradient-to-br from-[#E9BA68] via-[#76BBA2] to-[#153F3C] p-[3px] shadow-[0_0_32px_-8px_rgba(233,186,104,0.45)]">
                <div className="h-36 w-36 overflow-hidden rounded-full border-4 border-[#111A2B] bg-[#111A2B] sm:h-44 sm:w-44">
                  <img
                    src="/images/coach-enrique.jpg"
                    alt="Coach Enrique Aguilar, creador de Decide tu futuro"
                    width="800"
                    height="800"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            {/* Bio & credentials */}
            <div className="text-center sm:text-left">
              <span className="inline-flex items-center rounded-full border border-[#76BBA2]/35 bg-[#153F3C]/65 px-3.5 py-1 font-display text-[11px] font-bold uppercase tracking-[0.14em] text-[#76BBA2]">
                Por Coach Enrique Aguilar
              </span>

              <blockquote className="mt-4 font-display text-[1.12rem] leading-[1.55] font-semibold text-[#FAFAFA] sm:text-[1.22rem]">
                «Soy ingeniero de profesión y coach por vocación. Yo también
                elegí una carrera que no estaba alineada con lo que realmente
                quería hacer, y años después tuve que encontrar la valentía para
                cambiar de rumbo y dedicarme a acompañar a jóvenes a descubrir
                su camino.»
              </blockquote>

              <p className="mt-4 text-[0.98rem] leading-[1.7] text-[#D2D9B9]">
                Con formación en Coaching por Valores y PNL, y más de 7 años
                dictando talleres de habilidades blandas para jóvenes, Enrique
                diseñó este curso para que tu hijo tenga hoy la claridad, el
                método y las preguntas correctas que a muchos adultos nos tomó
                años descubrir.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
