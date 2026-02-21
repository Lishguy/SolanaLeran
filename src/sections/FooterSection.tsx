import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Code2, Github, Twitter, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

export function FooterSection() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ctaRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: ctaRef.current,
            start: 'top 85%',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const navLinks = [
    { label: t('footer.links.courses'), href: '#courses' },
    { label: t('footer.links.labs'), href: '#labs' },
    { label: t('footer.links.credentials'), href: '#credentials' },
    { label: t('footer.links.community'), href: '#community' },
  ];

  const socialLinks = [
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: MessageCircle, href: '#', label: 'Discord' },
  ];

  return (
    <footer
      ref={sectionRef}
      className="relative w-full bg-[#070A29] z-[120]"
    >
      {/* CTA Section */}
      <div ref={ctaRef} className="relative py-20 lg:py-32 px-6 lg:px-12">
        {/* Background Glow */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#B6FF2E]/5 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F7FF] mb-4 lg:mb-6">
            {t('footer.headline')}
          </h2>
          <p className="text-base lg:text-lg text-[#A7B1D8] mb-8 lg:mb-10 max-w-lg mx-auto">
            {t('footer.body')}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 lg:gap-4 justify-center">
            <Button
              size="lg"
              className="bg-[#B6FF2E] text-[#070A29] hover:bg-[#9ee029] font-semibold px-6 lg:px-8"
            >
              {t('footer.ctaPrimary')}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-[#2A3270] text-[#F5F7FF] hover:bg-[#111755]"
            >
              {t('footer.ctaSecondary')}
            </Button>
          </div>
        </div>
      </div>

      {/* Footer Links */}
      <div className="border-t border-[#2A3270]/50 px-6 lg:px-12 py-8 lg:py-12">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#B6FF2E] flex items-center justify-center">
                <Code2 className="w-5 h-5 text-[#070A29]" />
              </div>
              <span className="text-[#F5F7FF] font-bold text-lg">Solana Academy</span>
            </div>

            {/* Nav Links */}
            <nav className="flex flex-wrap justify-center gap-6">
              {navLinks.map((link, i) => (
                <a
                  key={i}
                  href={link.href}
                  className="text-[#A7B1D8] hover:text-[#F5F7FF] transition-colors text-sm"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-lg bg-[#0B0F3A] border border-[#2A3270] flex items-center justify-center text-[#A7B1D8] hover:text-[#B6FF2E] hover:border-[#B6FF2E]/50 transition-colors"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-8 pt-8 border-t border-[#2A3270]/30 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-[#A7B1D8]">{t('footer.copyright')}</p>
            <div className="flex gap-6">
              <a href="#" className="text-sm text-[#A7B1D8] hover:text-[#F5F7FF] transition-colors">
                {t('footer.links.privacy')}
              </a>
              <a href="#" className="text-sm text-[#A7B1D8] hover:text-[#F5F7FF] transition-colors">
                {t('footer.links.terms')}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}