import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe, Menu, MessageCircle, X } from 'lucide-react';
import { LANGUAGES, useLanguage, type Language } from '../context/LanguageContext';
import { UI } from '../data/translations';
import { BrandLockup } from './BrandLockup';
import type { PageId } from '../types/famba';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  hasOverlayHero: boolean;
}

const NAV_IDS: PageId[] = [
  'inicio',
  'experiencias',
  'pacotes',
  'sobre',
  'contactos',
];

function LanguageDropdown({
  lang,
  onChange,
  isTransparent,
}: {
  lang: Language;
  onChange: (next: Language) => void;
  isTransparent: boolean;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const current = LANGUAGES.find((item) => item.code === lang) ?? LANGUAGES[0];

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={UI[lang].nav.language}
        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
          isTransparent
            ? 'bg-white/15 border-white/25 text-white hover:bg-white/25 backdrop-blur-sm'
            : 'bg-[#F6F8F7] border-[#DCE5E1] text-[#132B27] hover:bg-[#EDF2F0]'
        }`}
      >
        <Globe
          className={`w-3.5 h-3.5 shrink-0 ${
            isTransparent ? 'text-[#E7B34C]' : 'text-[#3E7F5B]'
          }`}
          strokeWidth={1.8}
        />
        <span>{current.short}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={UI[lang].nav.language}
          className="absolute right-0 mt-2 w-40 rounded-xl bg-white border border-[#DCE5E1] shadow-lg py-1 z-50 text-[#132B27]"
        >
          {LANGUAGES.map((item) => {
            const active = item.code === lang;
            return (
              <li key={item.code} role="option" aria-selected={active}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(item.code);
                    setOpen(false);
                  }}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-2 text-left text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[#F2F6F4] text-[#3E7F5B] font-semibold'
                      : 'text-[#132B27] hover:bg-[#F6F8F7]'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="font-mono text-[10px] uppercase text-[#4B5F5A] w-5">
                      {item.short}
                    </span>
                    <span>{item.label}</span>
                  </span>
                  {active && <Check className="w-3.5 h-3.5 text-[#3E7F5B] shrink-0" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export function Header({ activePage, onNavigate, hasOverlayHero }: HeaderProps) {
  const { lang, setLang } = useLanguage();
  const t = UI[lang].nav;
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoClicks, setLogoClicks] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const isTransparent = hasOverlayHero && !scrolled && !menuOpen;

  const handleGo = (page: PageId) => {
    setMenuOpen(false);
    onNavigate(page);
  };

  const handleLogoClick = () => {
    const newCount = logoClicks + 1;
    setLogoClicks(newCount);
    
    // 3 cliques no logo = acessa admin
    if (newCount === 3) {
      handleGo('admin');
      setLogoClicks(0);
    }
    
    // Reset contador após 2 segundos
    setTimeout(() => setLogoClicks(0), 2000);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        isTransparent
          ? 'bg-gradient-to-b from-[#0C1F1C]/65 to-transparent text-white'
          : 'bg-white/95 backdrop-blur-md text-[#132B27] border-b border-[#DCE5E1]'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[76px] flex items-center justify-between gap-2 sm:gap-4 lg:gap-6">
        {/* Zone 1: Official logo + colored wordmark & tagline */}
        <button
          type="button"
          onClick={() => {
            handleGo('inicio');
            handleLogoClick(); // Detectar cliques para admin
          }}
          className="whitespace-nowrap shrink-0 focus-visible:rounded-full"
          aria-label="Famba Tours — Tourism and Culture Agency"
          title={logoClicks > 0 ? `Admin: ${logoClicks}/3 cliques` : ''}
        >
          <BrandLockup size="sm" pill={isTransparent} />
        </button>

        {/* Zone 2: Clean navigation links */}
        <nav
          className="hidden lg:flex items-center gap-4 xl:gap-6 text-[13px] xl:text-sm font-medium"
          aria-label="Navegação principal"
        >
          {NAV_IDS.map((id) => {
            const isActive = activePage === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleGo(id)}
                data-active={isActive ? 'true' : 'false'}
                className={`nav-link-line py-1 whitespace-nowrap shrink-0 transition-opacity ${
                  isActive ? 'opacity-100' : 'opacity-85 hover:opacity-100'
                }`}
              >
                {t[id as keyof typeof t]}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language switcher + Primary CTA */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <div className="hidden sm:flex">
            <LanguageDropdown
              lang={lang}
              onChange={setLang}
              isTransparent={isTransparent}
            />
          </div>

          <button
            type="button"
            onClick={() => handleGo('reservar')}
            className="hidden sm:inline-flex items-center justify-center gap-2 px-4 xl:px-5 py-2 xl:py-2.5 text-[13px] xl:text-sm font-semibold rounded-full bg-[#3E7F5B] text-white hover:bg-[#316649] transition-colors duration-200 whitespace-nowrap shrink-0 shadow-sm"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            {t.reservar}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className={`lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors ${
              isTransparent
                ? 'bg-white/15 backdrop-blur-sm hover:bg-white/25'
                : 'hover:bg-black/5'
            }`}
            aria-label={menuOpen ? t.closeMenu : t.openMenu}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <div className="lg:hidden bg-white text-[#132B27] border-t border-[#DCE5E1] max-h-[calc(100svh-4rem)] sm:max-h-[calc(100svh-4.75rem)] overflow-y-auto shadow-lg">
          <nav
            className="max-w-[1280px] mx-auto px-4 sm:px-6 py-4 flex flex-col divide-y divide-[#E8EEEB]"
            aria-label="Menu móvel"
          >
            {NAV_IDS.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => handleGo(id)}
                className={`py-3.5 text-left text-base font-medium ${
                  activePage === id ? 'text-[#3E7F5B]' : 'text-[#132B27]'
                }`}
              >
                {t[id as keyof typeof t]}
              </button>
            ))}

            <div className="py-3.5 space-y-2.5 sm:hidden">
              <div className="flex items-center gap-1.5 text-sm font-medium text-[#4B5F5A]">
                <Globe className="w-4 h-4 text-[#3E7F5B]" strokeWidth={1.8} />
                <span>{t.language}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {LANGUAGES.map((item) => {
                  const active = lang === item.code;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => setLang(item.code)}
                      aria-pressed={active}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                        active
                          ? 'bg-[#132B27] border-[#132B27] text-white'
                          : 'bg-[#F6F8F7] border-[#DCE5E1] text-[#4B5F5A] hover:text-[#132B27]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 pb-2 sm:hidden">
              <button
                type="button"
                onClick={() => handleGo('reservar')}
                className="w-full py-3 px-5 rounded-full bg-[#3E7F5B] text-white text-sm font-semibold hover:bg-[#316649] transition-colors"
              >
                {t.reservar}
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
