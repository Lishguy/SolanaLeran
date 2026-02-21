import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Menu, X, Globe, Code2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { Language } from '@/types';

const languages: { code: Language; label: string; flag: string }[] = [
  { code: 'en', label: 'English', flag: '🇺🇸' },
  { code: 'pt', label: 'Português', flag: '🇧🇷' },
  { code: 'es', label: 'Español', flag: '🇪🇸' },
];

export function Navigation() {
  const { t, i18n } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState<Language>(i18n.language as Language || 'en');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const changeLanguage = (lang: Language) => {
    i18n.changeLanguage(lang);
    setCurrentLang(lang);
  };

  const navItems = [
    { label: t('nav.courses'), href: '#courses' },
    { label: t('nav.labs'), href: '#labs' },
    { label: t('nav.credentials'), href: '#credentials' },
    { label: t('nav.community'), href: '#community' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#070A29]/90 backdrop-blur-md border-b border-[#2A3270]/50'
            : 'bg-transparent'
        }`}
      >
        <div className="w-full px-6 lg:px-12">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-[#B6FF2E] flex items-center justify-center group-hover:scale-110 transition-transform">
                <Code2 className="w-5 h-5 text-[#070A29]" />
              </div>
              <span className="text-[#F5F7FF] font-bold text-lg lg:text-xl tracking-tight">
                Solana Academy
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => scrollToSection(item.href)}
                  className="text-[#A7B1D8] hover:text-[#F5F7FF] transition-colors text-sm font-medium"
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Right Side */}
            <div className="flex items-center gap-3 lg:gap-4">
              {/* Language Selector */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-[#A7B1D8] hover:text-[#F5F7FF] hover:bg-[#111755]"
                  >
                    <Globe className="w-4 h-4 mr-1" />
                    <span className="hidden sm:inline">
                      {languages.find((l) => l.code === currentLang)?.flag}
                    </span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="bg-[#0B0F3A] border-[#2A3270]">
                  {languages.map((lang) => (
                    <DropdownMenuItem
                      key={lang.code}
                      onClick={() => changeLanguage(lang.code)}
                      className="text-[#F5F7FF] hover:bg-[#111755] cursor-pointer"
                    >
                      <span className="mr-2">{lang.flag}</span>
                      {lang.label}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* CTA Button */}
              <Button
                variant="outline"
                className="hidden sm:inline-flex border-[#B6FF2E] text-[#B6FF2E] hover:bg-[#B6FF2E] hover:text-[#070A29] text-sm"
              >
                {t('nav.startLearning')}
              </Button>

              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden text-[#F5F7FF]"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#070A29]/98 backdrop-blur-lg lg:hidden">
          <div className="flex flex-col items-center justify-center h-full gap-8">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className="text-[#F5F7FF] text-2xl font-medium hover:text-[#B6FF2E] transition-colors"
              >
                {item.label}
              </button>
            ))}
            <Button
              className="mt-4 bg-[#B6FF2E] text-[#070A29] hover:bg-[#9ee029]"
            >
              {t('nav.startLearning')}
            </Button>
          </div>
        </div>
      )}
    </>
  );
}