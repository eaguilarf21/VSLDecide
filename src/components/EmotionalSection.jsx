import { Compass, GitBranch, HelpCircle, Scale } from 'lucide-react';
import { emotionalSigns } from '../data/content';
import { TopographicDivider } from './CartographicIcons';

const iconMap = {
  'compass-off': Compass,
  split: GitBranch,
  'shield-question': HelpCircle,
  weight: Scale,
};

export default function EmotionalSection() {
  return (
    <section
      id="identificacion"
      className="relative px-5 py-14 sm:px-8 sm:py-20"
    >
      <div className="mx-auto max-w-3xl">
        <TopographicDivider />

        <div className="mt-8 text-center">
          <h2 className="title-accent font-display text-[1.7rem] leading-[1.2] font-bold tracking-[-0.015em] text-[#FAFAFA] sm:text-[2.2rem]">
            Nadie nos enseñó a elegir carrera. Y hoy, el silencio o la duda de
            tu hijo pesan.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[1rem] leading-[1.7] text-[#D2D9B9] sm:text-[1.075rem]">
            Quizá lo ves a punto de terminar el colegio —o empezando a pensar en
            su futuro— y notas alguna de estas señales:
          </p>
        </div>

        {/* 4 Signal cards */}
        <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {emotionalSigns.map((sign) => {
            const Icon = iconMap[sign.icon];
            return (
              <article
                key={sign.id}
                className="carto-panel carto-panel-hover flex items-start gap-4 rounded-2xl p-5 sm:p-6"
              >
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#76BBA2]/35 bg-[#153F3C]/70 text-[#76BBA2]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="text-[1rem] leading-[1.6] text-[#D2D9B9]">
                  <strong className="font-semibold text-[#FAFAFA]">
                    {sign.title}
                  </strong>{' '}
                  {sign.text}
                </p>
              </article>
            );
          })}
        </div>

        {/* Connection paragraph */}
        <p className="mx-auto mt-9 max-w-2xl text-center text-[1.02rem] leading-[1.75] text-[#FAFAFA]/92 sm:text-[1.1rem]">
          Y tú, como papá o mamá, estás en el medio: quieres ayudarlo, pero no
          quieres imponerle nada. Sabes que decirle «estudia esto» no funciona,
          pero dejarlo solo frente a una decisión tan grande tampoco te deja
          tranquilo.
        </p>

        {/* Highlighted blockquote */}
        <blockquote className="carto-panel mt-8 rounded-2xl border-l-4 border-l-[#E9BA68] px-6 py-6 sm:px-8 sm:py-7">
          <p className="font-display text-[1.2rem] leading-[1.45] font-semibold text-[#FAFAFA] sm:text-[1.375rem]">
            «Porque acompañar a tu hijo no es elegir por él, sino darle las
            herramientas para que descubra su propio camino.»
          </p>
        </blockquote>
      </div>
    </section>
  );
}
