import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Zap, DollarSign, TrendingUp } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function WhyLearnSection() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const chipsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });

      // Image entrance (0-30%)
      scrollTl.fromTo(
        imageRef.current,
        { x: '-60vw', rotateY: 18, opacity: 0 },
        { x: 0, rotateY: 0, opacity: 1, ease: 'none' },
        0
      );

      // Text entrance (5-30%)
      scrollTl.fromTo(
        textRef.current,
        { x: '40vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0.05
      );

      // Chips entrance (12-30%)
      if (chipsRef.current) {
        const chips = chipsRef.current.querySelectorAll('.chip');
        scrollTl.fromTo(
          chips,
          { y: '10vh', scale: 0.92, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, stagger: 0.02, ease: 'none' },
          0.12
        );
      }

      // Exit (70-100%)
      scrollTl.fromTo(
        imageRef.current,
        { x: 0, rotateY: 0, opacity: 1 },
        { x: '-28vw', rotateY: -10, opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        textRef.current,
        { x: 0, opacity: 1 },
        { x: '18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      if (chipsRef.current) {
        const chips = chipsRef.current.querySelectorAll('.chip');
        scrollTl.fromTo(
          chips,
          { y: 0, opacity: 1 },
          { y: '8vh', opacity: 0, stagger: 0.01, ease: 'power2.in' },
          0.72
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const stats = [
    { icon: Zap, label: t('whyLearn.chips.finality') },
    { icon: DollarSign, label: t('whyLearn.chips.fees') },
    { icon: TrendingUp, label: t('whyLearn.chips.hiring') },
  ];

  return (
    <section
      ref={sectionRef}
      id="courses"
      className="relative w-full h-screen overflow-hidden bg-[#070A29] z-20"
    >
      <div className="relative z-10 w-full h-full flex items-center">
        <div className="w-full px-6 lg:px-12 grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left Column - Image */}
          <div ref={imageRef} className="flex justify-center lg:justify-start" style={{ perspective: '1000px' }}>
            <div className="relative w-full max-w-md lg:max-w-lg aspect-[3/4] rounded-[28px] overflow-hidden border border-[#2A3270]">
              <img
                src="/images/why_learn_collaboration.jpg"
                alt="Team collaboration"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070A29]/60 via-transparent to-transparent" />
            </div>
          </div>

          {/* Right Column - Text */}
          <div ref={textRef} className="flex flex-col justify-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F7FF] mb-4 lg:mb-6 leading-tight">
              {t('whyLearn.headline')}
            </h2>

            <p className="text-base lg:text-lg text-[#A7B1D8] mb-8 lg:mb-10 max-w-lg leading-relaxed">
              {t('whyLearn.body')}
            </p>

            <div ref={chipsRef} className="flex flex-wrap gap-3">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className="chip flex items-center gap-2 px-4 py-3 rounded-xl bg-[#0B0F3A] border border-[#2A3270] hover:border-[#B6FF2E]/50 transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#B6FF2E]/10 flex items-center justify-center">
                    <stat.icon className="w-4 h-4 text-[#B6FF2E]" />
                  </div>
                  <span className="text-sm font-medium text-[#F5F7FF]">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}