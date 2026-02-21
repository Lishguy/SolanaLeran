import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const useScrollAnimation = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const triggers: ScrollTrigger[] = [];

    const animateElements = section.querySelectorAll('[data-scroll-animate]');
    animateElements.forEach((el) => {
      const animationType = el.getAttribute('data-scroll-animate');
      const delay = parseFloat(el.getAttribute('data-scroll-delay') || '0');
      const duration = parseFloat(el.getAttribute('data-scroll-duration') || '0.8');

      let fromVars: gsap.TweenVars = { opacity: 0 };
      let toVars: gsap.TweenVars = { opacity: 1, duration, delay, ease: 'power3.out' };

      switch (animationType) {
        case 'fade-up':
          fromVars = { opacity: 0, y: 40 };
          toVars = { ...toVars, y: 0 };
          break;
        case 'fade-down':
          fromVars = { opacity: 0, y: -40 };
          toVars = { ...toVars, y: 0 };
          break;
        case 'fade-left':
          fromVars = { opacity: 0, x: 60 };
          toVars = { ...toVars, x: 0 };
          break;
        case 'fade-right':
          fromVars = { opacity: 0, x: -60 };
          toVars = { ...toVars, x: 0 };
          break;
        case 'scale':
          fromVars = { opacity: 0, scale: 0.9 };
          toVars = { ...toVars, scale: 1 };
          break;
        case 'rotate-x':
          fromVars = { opacity: 0, rotateX: 15 };
          toVars = { ...toVars, rotateX: 0 };
          break;
      }

      const trigger = ScrollTrigger.create({
        trigger: el,
        start: 'top 85%',
        onEnter: () => {
          gsap.fromTo(el, fromVars, toVars);
        },
        once: true,
      });
      triggers.push(trigger);
    });

    return () => {
      triggers.forEach(trigger => trigger.kill());
    };
  }, []);

  return sectionRef;
};

export const usePinnedSection = (
  entranceAnimation: (tl: gsap.core.Timeline) => void,
  exitAnimation: (tl: gsap.core.Timeline) => void,
  settleRatio: number = 0.5
) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            gsap.set(section.querySelectorAll('[data-pinned-element]'), {
              opacity: 1,
              x: 0,
              y: 0,
              scale: 1,
              rotateX: 0,
              rotateY: 0,
            });
          },
        },
      });

      if (tl.scrollTrigger) {
        triggersRef.current.push(tl.scrollTrigger);
      }

      // Entrance (0-30%)
      entranceAnimation(tl);

      // Settle (30-70%) - hold position

      // Exit (70-100%)
      exitAnimation(tl);
    }, section);

    return () => {
      triggersRef.current.forEach(trigger => trigger.kill());
      triggersRef.current = [];
      ctx.revert();
    };
  }, [entranceAnimation, exitAnimation, settleRatio]);

  return sectionRef;
};