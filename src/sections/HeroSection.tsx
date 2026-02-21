import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const chipsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Auto-play entrance animation
      const tl = gsap.timeline({ delay: 0.3 });

      // Image entrance
      tl.fromTo(
        imageRef.current,
        { x: '12vw', scale: 1.06, opacity: 0 },
        { x: 0, scale: 1, opacity: 1, duration: 0.9, ease: 'power3.out' },
        0
      );

      // Headline entrance (word by word)
      if (headlineRef.current) {
        const words = headlineRef.current.querySelectorAll('.word');
        tl.fromTo(
          words,
          { y: 40, rotateX: 18, opacity: 0 },
          { y: 0, rotateX: 0, opacity: 1, duration: 0.6, stagger: 0.06, ease: 'power3.out' },
          0.2
        );
      }

      // Subheadline
      tl.fromTo(
        subheadlineRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' },
        0.5
      );

      // CTAs
      if (ctaRef.current) {
        const buttons = ctaRef.current.querySelectorAll('button');
        tl.fromTo(
          buttons,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.12, ease: 'power3.out' },
          0.6
        );
      }

      // Chips
      if (chipsRef.current) {
        const chips = chipsRef.current.querySelectorAll('.chip');
        tl.fromTo(
          chips,
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, stagger: 0.08, ease: 'power3.out' },
          0.8
        );
      }

      // Scroll-driven exit animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=120%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset all elements when scrolling back to top
            gsap.set([headlineRef.current, subheadlineRef.current, ctaRef.current, imageRef.current, chipsRef.current], {
              opacity: 1,
              x: 0,
              y: 0,
              scale: 1,
            });
          },
        },
      });

      // Exit animations (70-100%)
      scrollTl.fromTo(
        headlineRef.current,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        subheadlineRef.current,
        { x: 0, opacity: 1 },
        { x: '-14vw', opacity: 0, ease: 'power2.in' },
        0.72
      );

      scrollTl.fromTo(
        ctaRef.current,
        { y: 0, opacity: 1 },
        { y: '10vh', opacity: 0, ease: 'power2.in' },
        0.74
      );

      scrollTl.fromTo(
        chipsRef.current,
        { y: 0, opacity: 1 },
        { y: '8vh', opacity: 0, ease: 'power2.in' },
        0.76
      );

      scrollTl.fromTo(
        imageRef.current,
        { x: 0, scale: 1, opacity: 1 },
        { x: '18vw', scale: 1.03, opacity: 0, ease: 'power2.in' },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden bg-[#070A29] z-10"
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-radial from-[#0B0F3A] via-[#070A29] to-[#070A29] opacity-80" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `linear-gradient(#B6FF2E 1px, transparent 1px), linear-gradient(90deg, #B6FF2E 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full h-full flex items-center">
        <div className="w-full px-6 lg:px-12 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Column - Text */}
          <div className="order-2 lg:order-1 pt-20 lg:pt-0">
            <h1
              ref={headlineRef}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-[#F5F7FF] mb-4 lg:mb-6 leading-[0.95] tracking-tight"
            >
              <span className="word inline-block">{t('hero.headline').split(' ')[0]}</span>{' '}
              <span className="word inline-block text-[#B6FF2E] relative">
                {t('hero.headline').split(' ')[1]}
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 200 8"
                  fill="none"
                >
                  <path
                    d="M0 4Q50 0 100 4T200 4"
                    stroke="#B6FF2E"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p
              ref={subheadlineRef}
              className="text-base lg:text-lg text-[#A7B1D8] mb-6 lg:mb-8 max-w-lg leading-relaxed"
            >
              {t('hero.subheadline')}
            </p>

            <div ref={ctaRef} className="flex flex-col sm:flex-row gap-3 lg:gap-4 mb-8">
              <Button
                size="lg"
                className="bg-[#B6FF2E] text-[#070A29] hover:bg-[#9ee029] font-semibold px-6 lg:px-8"
              >
                {t('hero.ctaPrimary')}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-[#2A3270] text-[#F5F7FF] hover:bg-[#111755] hover:border-[#2A3270]"
              >
                {t('hero.ctaSecondary')}
              </Button>
            </div>

            <div ref={chipsRef} className="flex flex-wrap gap-2 lg:gap-3">
              {[
                t('hero.chips.beginner'),
                t('hero.chips.languages'),
                t('hero.chips.credentials'),
              ].map((chip, i) => (
                <span
                  key={i}
                  className="chip inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#111755] border border-[#2A3270] text-xs lg:text-sm text-[#A7B1D8]"
                >
                  <Sparkles className="w-3 h-3 text-[#B6FF2E]" />
                  {chip}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column - Image */}
          <div ref={imageRef} className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md lg:max-w-lg xl:max-w-xl aspect-[3/4] rounded-[28px] overflow-hidden border border-[#2A3270]">
              <img
                src="/images/hero_student_laptop.jpg"
                alt="Developer learning"
                className="w-full h-full object-cover"
              />
              {/* Glow Effect */}
              <div className="absolute -inset-4 bg-[#B6FF2E]/10 blur-3xl -z-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}