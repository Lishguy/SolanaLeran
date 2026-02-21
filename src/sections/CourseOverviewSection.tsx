import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, ArrowRight, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

export function CourseOverviewSection() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const modulesRef = useRef<HTMLDivElement>(null);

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
        { x: '60vw', rotateY: -18, opacity: 0 },
        { x: 0, rotateY: 0, opacity: 1, ease: 'none' },
        0
      );

      // Text entrance (6-30%)
      scrollTl.fromTo(
        textRef.current,
        { x: '-40vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0.06
      );

      // Modules entrance (14-30%)
      if (modulesRef.current) {
        const modules = modulesRef.current.querySelectorAll('.module-item');
        scrollTl.fromTo(
          modules,
          { y: '8vh', opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.02, ease: 'none' },
          0.14
        );
      }

      // Exit (70-100%)
      scrollTl.fromTo(
        imageRef.current,
        { x: 0, rotateY: 0, opacity: 1 },
        { x: '28vw', rotateY: 12, opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        textRef.current,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      if (modulesRef.current) {
        const modules = modulesRef.current.querySelectorAll('.module-item');
        scrollTl.fromTo(
          modules,
          { y: 0, opacity: 1 },
          { y: '6vh', opacity: 0, stagger: 0.01, ease: 'power2.in' },
          0.72
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const modules = [
    t('courseOverview.modules.accounts'),
    t('courseOverview.modules.instructions'),
    t('courseOverview.modules.token'),
    t('courseOverview.modules.testing'),
  ];

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden bg-[#070A29] z-40"
    >
      <div className="relative z-10 w-full h-full flex items-center">
        <div className="w-full px-6 lg:px-12 grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left Column - Text */}
          <div className="flex flex-col justify-center order-2 lg:order-1">
            <div ref={textRef}>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F7FF] mb-4 lg:mb-6 leading-tight">
                {t('courseOverview.headline')}
              </h2>
              <p className="text-base lg:text-lg text-[#A7B1D8] mb-6 lg:mb-8 max-w-lg leading-relaxed">
                {t('courseOverview.body')}
              </p>
            </div>

            <div ref={modulesRef} className="space-y-3 mb-6 lg:mb-8">
              {modules.map((module, i) => (
                <div
                  key={i}
                  className="module-item flex items-center gap-3 p-3 rounded-xl bg-[#0B0F3A] border border-[#2A3270] hover:border-[#B6FF2E]/30 transition-colors"
                >
                  <div className="w-6 h-6 rounded-full bg-[#B6FF2E]/20 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3.5 h-3.5 text-[#B6FF2E]" />
                  </div>
                  <span className="text-sm text-[#F5F7FF]">{module}</span>
                </div>
              ))}
            </div>

            <div ref={textRef}>
              <Button
                variant="outline"
                className="border-[#2A3270] text-[#F5F7FF] hover:bg-[#111755]"
              >
                <BookOpen className="w-4 h-4 mr-2" />
                {t('courseOverview.viewSyllabus')}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>

          {/* Right Column - Image */}
          <div ref={imageRef} className="flex justify-center lg:justify-end order-1 lg:order-2" style={{ perspective: '1000px' }}>
            <div className="relative w-full max-w-md lg:max-w-lg aspect-[3/4] rounded-[28px] overflow-hidden border border-[#2A3270]">
              <img
                src="/images/course_overview_workspace.jpg"
                alt="Course workspace"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070A29]/60 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}