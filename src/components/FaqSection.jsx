import { ChevronDown, MessageCircle, MousePointerClick } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { faqItems } from '../data/content';
import { TopographicDivider } from './CartographicIcons';

export default function FaqSection() {
  return (
    <section id="preguntas" className="relative px-5 py-14 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <TopographicDivider />

        <div className="mt-8 text-center">
          <h2 className="title-accent font-display text-[1.7rem] leading-[1.2] font-bold tracking-[-0.015em] text-[#FAFAFA] sm:text-[2.2rem]">
            Preguntas frecuentes
          </h2>
        </div>

        <div className="mt-9 space-y-3.5">
          {faqItems.map((item, idx) => (
            <details
              key={item.id}
              name="faq-accordion"
              open={idx === 0}
              className="faq-item carto-panel rounded-2xl transition-colors"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4.5 text-left select-none sm:px-6 sm:py-5 focus-visible:outline-2 focus-visible:outline-[#76BBA2] focus-visible:rounded-2xl">
                <span className="font-display text-[1.03rem] font-bold leading-snug text-[#FAFAFA] sm:text-[1.1rem]">
                  {item.question}
                </span>
                <ChevronDown
                  className="faq-chevron h-5 w-5 shrink-0 text-[#76BBA2] transition-transform duration-200"
                  aria-hidden="true"
                />
              </summary>
              <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                <div className="border-t border-[#76BBA2]/15 pt-4 text-[0.98rem] leading-[1.7] text-[#D2D9B9]">
                  <p>
                    {item.answer}
                    {item.hasWhatsAppLink ? '.' : null}
                  </p>
                  {item.hasWhatsAppLink ? (
                    <a
                      href={siteConfig.WHATSAPP_SUPPORT_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group mt-3 inline-flex items-center gap-2 rounded-full border border-[#76BBA2]/40 bg-[#153F3C]/55 px-4 py-1.5 text-[0.9rem] font-semibold text-[#76BBA2] transition-colors hover:border-[#E9BA68]/60 hover:text-[#E9BA68]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Escribir por WhatsApp</span>
                      <MousePointerClick
                        className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110"
                        aria-hidden="true"
                      />
                    </a>
                  ) : null}
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
