import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code, Shield, Layers, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

export function LearningPathsSection() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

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

      // Header entrance (0-18%)
      scrollTl.fromTo(
        headerRef.current,
        { y: '-12vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0
      );

      // Cards entrance (8-30%)
      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll('.path-card');
        scrollTl.fromTo(
          cards,
          { y: '70vh', rotateX: 10, opacity: 0 },
          { y: 0, rotateX: 0, opacity: 1, stagger: 0.03, ease: 'none' },
          0.08
        );
      }

      // Exit (70-100%)
      scrollTl.fromTo(
        headerRef.current,
        { y: 0, opacity: 1 },
        { y: '-8vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll('.path-card');
        scrollTl.fromTo(
          cards,
          { y: 0, rotateX: 0, opacity: 1 },
          { y: '-22vh', rotateX: -8, opacity: 0, stagger: 0.02, ease: 'power2.in' },
          0.7
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const paths = [
    {
      icon: Code,
      title: t('learningPaths.tracks.developer.title'),
      description: t('learningPaths.tracks.developer.description'),
      color: '#B6FF2E',
    },
    {
      icon: Shield,
      title: t('learningPaths.tracks.security.title'),
      description: t('learningPaths.tracks.security.description'),
      color: '#2ED573',
    },
    {
      icon: Layers,
      title: t('learningPaths.tracks.product.title'),
      description: t('learningPaths.tracks.product.description'),
      color: '#A7B1D8',
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden bg-[#070A29] z-30"
    >
      <div className="relative z-10 w-full h-full flex flex-col justify-center">
        {/* Header */}
        <div ref={headerRef} className="px-6 lg:px-12 mb-8 lg:mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F7FF] mb-3 lg:mb-4">
            {t('learningPaths.headline')}
          </h2>
          <p className="text-base lg:text-lg text-[#A7B1D8] max-w-lg">
            {t('learningPaths.subheadline')}
          </p>
        </div>

        {/* Cards */}
        <div ref={cardsRef} className="px-6 lg:px-12" style={{ perspective: '1000px' }}>
          <div className="grid md:grid-cols-3 gap-4 lg:gap-6 max-w-6xl mx-auto">
            {paths.map((path, i) => (
              <div
                key={i}
                className="path-card group relative p-6 lg:p-8 rounded-[28px] bg-[#0B0F3A] border border-[#2A3270] hover:border-[#B6FF2E]/50 transition-all duration-300 hover:-translate-y-2"
              >
                {/* Glow Effect */}
                <div 
                  className="absolute -inset-px rounded-[28px] opacity-0 group-hover:opacity-100 transition-opacity blur-xl -z-10"
                  style={{ background: `radial-gradient(circle at center, ${path.color}20, transparent 70%)` }}
                />

                {/* Icon */}
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 lg:mb-6"
                  style={{ backgroundColor: `${path.color}20` }}
                >
                  <path.icon className="w-6 h-6" style={{ color: path.color }} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-[#F5F7FF] mb-2 lg:mb-3">
                  {path.title}
                </h3>
                <p className="text-sm text-[#A7B1D8] mb-4 lg:mb-6 leading-relaxed">
                  {path.description}
                </p>

                {/* Button */}
                <Button
                  variant="ghost"
                  className="p-0 h-auto text-[#A7B1D8] hover:text-[#B6FF2E] group/btn"
                >
                  {t('learningPaths.openButton')}
                  <ArrowUpRight className="w-4 h-4 ml-1 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}