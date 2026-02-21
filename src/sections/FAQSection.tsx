import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown, HelpCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function FAQSection() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        headerRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 80%',
          },
        }
      );

      // Items animation
      if (itemsRef.current) {
        const items = itemsRef.current.querySelectorAll('.faq-item');
        gsap.fromTo(
          items,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: itemsRef.current,
              start: 'top 85%',
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const faqs = [
    { question: t('faq.items.experience.question'), answer: t('faq.items.experience.answer') },
    { question: t('faq.items.languages.question'), answer: t('faq.items.languages.answer') },
    { question: t('faq.items.duration.question'), answer: t('faq.items.duration.answer') },
    { question: t('faq.items.certificates.question'), answer: t('faq.items.certificates.answer') },
    { question: t('faq.items.jobs.question'), answer: t('faq.items.jobs.answer') },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-20 lg:py-32 bg-[#070A29] z-[110]"
    >
      <div className="relative z-10 w-full px-6 lg:px-12">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div ref={headerRef} className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#B6FF2E]/20 mb-4">
              <HelpCircle className="w-6 h-6 text-[#B6FF2E]" />
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F7FF]">
              {t('faq.headline')}
            </h2>
          </div>

          {/* FAQ Items */}
          <div ref={itemsRef} className="space-y-4">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="faq-item rounded-[18px] bg-[#0B0F3A] border border-[#2A3270] overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 lg:p-6 text-left hover:bg-[#111755]/50 transition-colors"
                >
                  <span className="text-[#F5F7FF] font-medium pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#A7B1D8] flex-shrink-0 transition-transform ${
                      openIndex === i ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openIndex === i && (
                  <div className="px-5 lg:px-6 pb-5 lg:pb-6">
                    <p className="text-[#A7B1D8] leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}