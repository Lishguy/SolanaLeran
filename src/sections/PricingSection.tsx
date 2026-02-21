import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Sparkles, Users, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

export function PricingSection() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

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

      // Cards animation
      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll('.pricing-card');
        gsap.fromTo(
          cards,
          { y: '10vh', rotateX: 8, opacity: 0 },
          {
            y: 0,
            rotateX: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 85%',
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const plans = [
    {
      name: t('pricing.plans.starter.name'),
      price: t('pricing.plans.starter.price'),
      description: t('pricing.plans.starter.description'),
      cta: t('pricing.plans.starter.cta'),
      icon: Zap,
      features: [
        'All beginner courses',
        'Community access',
        'Basic code labs',
        'Forum support',
      ],
    },
    {
      name: t('pricing.plans.pro.name'),
      price: t('pricing.plans.pro.price'),
      description: t('pricing.plans.pro.description'),
      cta: t('pricing.plans.pro.cta'),
      icon: Sparkles,
      highlighted: true,
      features: [
        'All courses & labs',
        'NFT certificates',
        'Priority mentor support',
        'Job placement help',
        'Early access to new content',
      ],
    },
    {
      name: t('pricing.plans.teams.name'),
      price: t('pricing.plans.teams.price'),
      description: t('pricing.plans.teams.description'),
      cta: t('pricing.plans.teams.cta'),
      icon: Users,
      features: [
        'Everything in Pro',
        'Team analytics',
        'Admin dashboard',
        'Custom curriculum',
        'Dedicated support',
      ],
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-20 lg:py-32 bg-[#070A29] z-[100]"
    >
      <div className="relative z-10 w-full px-6 lg:px-12">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F7FF] mb-4">
            {t('pricing.headline')}
          </h2>
          <p className="text-base lg:text-lg text-[#A7B1D8] max-w-lg mx-auto">
            {t('pricing.subheadline')}
          </p>
        </div>

        {/* Cards */}
        <div ref={cardsRef} className="flex flex-wrap justify-center gap-6 lg:gap-8 max-w-6xl mx-auto" style={{ perspective: '1000px' }}>
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`pricing-card relative w-full max-w-sm p-6 lg:p-8 rounded-[28px] ${
                plan.highlighted
                  ? 'bg-gradient-to-br from-[#111755] to-[#0B0F3A] border-2 border-[#B6FF2E]'
                  : 'bg-[#0B0F3A] border border-[#2A3270]'
              }`}
            >
              {/* Highlighted Badge */}
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#B6FF2E] text-[#070A29] text-xs font-semibold">
                  Most Popular
                </div>
              )}

              {/* Icon */}
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                plan.highlighted ? 'bg-[#B6FF2E]/20' : 'bg-[#111755]'
              }`}>
                <plan.icon className={`w-6 h-6 ${plan.highlighted ? 'text-[#B6FF2E]' : 'text-[#A7B1D8]'}`} />
              </div>

              {/* Plan Name */}
              <h3 className="text-xl font-bold text-[#F5F7FF] mb-2">{plan.name}</h3>

              {/* Price */}
              <div className="mb-4">
                <span className="text-3xl lg:text-4xl font-bold text-[#F5F7FF]">{plan.price}</span>
              </div>

              {/* Description */}
              <p className="text-sm text-[#A7B1D8] mb-6">{plan.description}</p>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-[#B6FF2E]/20 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-[#B6FF2E]" />
                    </div>
                    <span className="text-sm text-[#A7B1D8]">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button
                className={`w-full ${
                  plan.highlighted
                    ? 'bg-[#B6FF2E] text-[#070A29] hover:bg-[#9ee029]'
                    : 'bg-[#111755] text-[#F5F7FF] hover:bg-[#2A3270]'
                }`}
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}