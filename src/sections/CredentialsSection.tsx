import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Link2, Share2 } from 'lucide-react';
import { CertificateCard } from '@/components/CertificateCard';

gsap.registerPlugin(ScrollTrigger);

export function CredentialsSection() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const certRef = useRef<HTMLDivElement>(null);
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

      // Certificate entrance (0-30%)
      scrollTl.fromTo(
        certRef.current,
        { x: '-60vw', rotateY: 18, opacity: 0 },
        { x: 0, rotateY: 0, opacity: 1, ease: 'none' },
        0
      );

      // Text entrance (6-30%)
      scrollTl.fromTo(
        textRef.current,
        { x: '40vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0.06
      );

      // Chips entrance (14-30%)
      if (chipsRef.current) {
        const chips = chipsRef.current.querySelectorAll('.cred-chip');
        scrollTl.fromTo(
          chips,
          { y: '10vh', opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.02, ease: 'none' },
          0.14
        );
      }

      // Exit (70-100%)
      scrollTl.fromTo(
        certRef.current,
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
        const chips = chipsRef.current.querySelectorAll('.cred-chip');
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

  const creds = [
    { icon: Award, label: t('credentials.chips.nft') },
    { icon: Link2, label: t('credentials.chips.verify') },
    { icon: Share2, label: t('credentials.chips.shareable') },
  ];

  return (
    <section
      ref={sectionRef}
      id="credentials"
      className="relative w-full h-screen overflow-hidden bg-[#070A29] z-[60]"
    >
      <div className="relative z-10 w-full h-full flex items-center">
        <div className="w-full px-6 lg:px-12 grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left Column - Certificate */}
          <div ref={certRef} className="flex justify-center lg:justify-start" style={{ perspective: '1000px' }}>
            <CertificateCard className="w-full max-w-md" />
          </div>

          {/* Right Column - Text */}
          <div className="flex flex-col justify-center">
            <div ref={textRef}>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F7FF] mb-4 lg:mb-6 leading-tight">
                {t('credentials.headline')}
              </h2>
              <p className="text-base lg:text-lg text-[#A7B1D8] mb-6 lg:mb-8 max-w-lg leading-relaxed">
                {t('credentials.body')}
              </p>
            </div>

            <div ref={chipsRef} className="flex flex-wrap gap-3">
              {creds.map((cred, i) => (
                <div
                  key={i}
                  className="cred-chip flex items-center gap-2 px-4 py-3 rounded-xl bg-[#0B0F3A] border border-[#2A3270] hover:border-[#B6FF2E]/50 transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#B6FF2E]/10 flex items-center justify-center">
                    <cred.icon className="w-4 h-4 text-[#B6FF2E]" />
                  </div>
                  <span className="text-sm font-medium text-[#F5F7FF]">{cred.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}