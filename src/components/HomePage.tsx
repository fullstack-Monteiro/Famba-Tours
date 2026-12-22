import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Clock,
  Compass,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Star,
  User,
} from 'lucide-react';
import { useLanguage, type Language } from '../context/LanguageContext';
import { IMAGES } from '../data/fambaData';
import {
  getLocalizedCompany,
  getLocalizedCulturalEvents,
  getLocalizedExtraServices,
  getLocalizedPackages,
  getLocalizedSolutions,
  getLocalizedTeam,
  UI,
} from '../data/translations';
import { getPackageKey, getServiceKey } from '../lib/reviews';
import { useReveal } from '../hooks/useReveal';
import type {
  BookingPrefill,
  DetailTarget,
  PageId,
  ReviewServiceOption,
} from '../types/famba';
import { MediaFrame } from './MediaFrame';
import { TourCard } from './TourCard';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onOpenDetail: (target: DetailTarget) => void;
  onStartBooking: (prefill: BookingPrefill) => void;
  onWriteReview: (service: ReviewServiceOption) => void;
}

interface HeroSlide {
  src: string;
  objectPositionClass: string;
  alt: Record<Language, string>;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    src: '/assets/aistudio/image_80609233.png',
    objectPositionClass: 'object-center',
    alt: {
      pt: 'Vista aérea da costa e praias em Moçambique',
      en: 'Aerial view of the coast and beaches in Mozambique',
      fr: 'Vue aérienne de la côte et des plages au Mozambique',
      es: 'Vista aérea de la costa y playas en Mozambique',
      de: 'Luftaufnahme der Küste und Strände in Mosambik',
    },
  },
  {
    src: '/assets/aistudio/image_858bdd51.png',
    objectPositionClass: 'object-[center_30%]',
    alt: {
      pt: 'Dança cultural tradicional em Moçambique',
      en: 'Traditional cultural dance in Mozambique',
      fr: 'Danse culturelle traditionnelle au Mozambique',
      es: 'Danza cultural tradicional en Mozambique',
      de: 'Traditioneller Kulturtanz in Mosambik',
    },
  },
  {
    src: '/assets/aistudio/image_853fffe8.png',
    objectPositionClass: 'object-[center_25%]',
    alt: {
      pt: 'Expressão cultural tradicional em Moçambique',
      en: 'Traditional cultural expression in Mozambique',
      fr: 'Expression culturelle traditionnelle au Mozambique',
      es: 'Expresión cultural tradicional en Mozambique',
      de: 'Traditioneller Kulturausdruck in Mosambik',
    },
  },
  {
    src: '/assets/aistudio/image_b145f22e.png',
    objectPositionClass: 'object-[center_42%]',
    alt: {
      pt: 'Arquitectura histórica em Moçambique',
      en: 'Historic architecture in Mozambique',
      fr: 'Architecture historique au Mozambique',
      es: 'Arquitectura histórica en Mozambique',
      de: 'Historische Architektur in Mosambik',
    },
  },
  {
    src: '/assets/aistudio/image_b4c8352c.png',
    objectPositionClass: 'object-[center_35%]',
    alt: {
      pt: 'Equipa da Famba Tours junto a locomotiva histórica',
      en: 'Famba Tours team next to a historic locomotive',
      fr: 'Équipe de Famba Tours devant une locomotive historique',
      es: 'Equipo de Famba Tours junto a una locomotora histórica',
      de: 'Team von Famba Tours neben einer historischen Lokomotive',
    },
  },
  {
    src: '/assets/aistudio/image_9329182d.png',
    objectPositionClass: 'object-[center_30%]',
    alt: {
      pt: 'Famba Tours em visita guiada ao património histórico',
      en: 'Famba Tours on a guided heritage visit',
      fr: 'Famba Tours en visite guidée du patrimoine historique',
      es: 'Famba Tours en visita guiada al patrimonio histórico',
      de: 'Famba Tours bei einer Führung zum historischen Erbe',
    },
  },
];

const SLIDE_INTERVAL_MS = 6000;

export function HomePage({
  onNavigate,
  onOpenDetail,
  onStartBooking,
  onWriteReview,
}: HomePageProps) {
  const { lang } = useLanguage();
  const company = getLocalizedCompany(lang);
  const t = UI[lang].home;
  const nav = UI[lang].nav;
  const services = getLocalizedExtraServices(lang).slice(0, 6);
  const packages = getLocalizedPackages(lang);
  const solutions = getLocalizedSolutions(lang);
  const culturalEvents = getLocalizedCulturalEvents(lang);
  const team = getLocalizedTeam(lang);

  const servicesRef = useReveal<HTMLElement>();
  const pkgRef = useReveal<HTMLElement>();
  const cultureRef = useReveal<HTMLElement>();
  const teamRef = useReveal<HTMLElement>();

  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
      }
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [activeSlide]);

  const slideControlsLabel: Record<Language, { goTo: string; list: string }> = {
    pt: { goTo: 'Ver imagem', list: 'Galeria de fundo' },
    en: { goTo: 'View image', list: 'Background gallery' },
    fr: { goTo: 'Voir l’image', list: 'Galerie d’arrière-plan' },
    es: { goTo: 'Ver imagen', list: 'Galería de fondo' },
    de: { goTo: 'Bild ansehen', list: 'Hintergrundgalerie' },
  };
  const sc = slideControlsLabel[lang];

  const whatsappUrl = `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(
    UI[lang].footer.whatsappGreeting
  )}`;

  return (
    <div className="bg-white">
      <section className="relative min-h-[88svh] sm:min-h-[92svh] flex flex-col justify-center items-center overflow-hidden bg-[#132B27] text-white text-center">
        {/* Background crossfade slideshow */}
        <div className="absolute inset-0" aria-hidden="true">
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeSlide;
            return (
              <div
                key={slide.src}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                  isActive ? 'opacity-100 z-0' : 'opacity-0 z-0 pointer-events-none'
                }`}
              >
                <img
                  src={slide.src}
                  alt={isActive ? slide.alt[lang] : ''}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  className={`w-full h-full object-cover ${slide.objectPositionClass} ${
                    isActive ? 'hero-slide-zoom' : ''
                  }`}
                />
              </div>
            );
          })}
        </div>

        <div
          className="absolute inset-0 z-[1] bg-gradient-to-b from-[#0C1F1C]/62 via-[#0C1F1C]/48 to-[#0C1F1C]/78"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-14 sm:pb-16 animate-fade-up">
          <p className="text-[10.5px] sm:text-xs font-medium tracking-[0.18em] sm:tracking-[0.22em] uppercase text-white/90 mb-4 sm:mb-5">
            {company.legalName} · {company.subtitle}
          </p>

          <h1 className="font-display text-[clamp(1.85rem,5.2vw,4.15rem)] font-medium leading-[1.1] tracking-[-0.02em] text-balance break-words">
            <span className="block text-white">{t.heroLine1}</span>
            <span className="block italic text-[#E7B34C] font-normal mt-1">
              {t.heroLine2}
            </span>
          </h1>

          <p className="mt-5 sm:mt-6 text-sm sm:text-base text-white/90 leading-relaxed max-w-2xl mx-auto">
            {company.quemSomos}
          </p>

          <div className="mt-8 sm:mt-9 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-3.5 max-w-xs sm:max-w-none mx-auto">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#3E7F5B] text-white text-sm font-semibold hover:bg-[#316649] transition-colors whitespace-nowrap shrink-0 shadow-md"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              Whatsapp Business
            </a>
            <button
              type="button"
              onClick={() => onNavigate('experiencias')}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/35 text-white text-sm font-semibold hover:bg-white/25 transition-colors whitespace-nowrap shrink-0"
            >
              {nav.experiencias}
            </button>
          </div>

          <div className="mt-9 sm:mt-10 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-x-7 gap-y-2.5 sm:gap-y-3 text-xs sm:text-[13px] text-white/90">
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-[#E7B34C] shrink-0" />
              {t.trust1}
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-[#E7B34C] shrink-0" />
              {t.trust2}
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#E7B34C] shrink-0" />
              {company.location} · {company.founded}
            </span>
          </div>
        </div>

        {/* Minimal slideshow indicators */}
        <div
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2"
          role="tablist"
          aria-label={sc.list}
        >
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeSlide;
            return (
              <button
                key={slide.src}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`${sc.goTo} ${idx + 1}: ${slide.alt[lang]}`}
                onClick={() => setActiveSlide(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-7 bg-[#E7B34C]'
                    : 'w-2 bg-white/45 hover:bg-white/75'
                }`}
              />
            );
          })}
        </div>
      </section>

      <section
        ref={servicesRef}
        className="reveal-ready bg-[#F6F8F7] border-b border-[#DCE5E1]"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#3E7F5B] mb-2">
                {t.servicesEyebrow}
              </p>
              <h2 className="font-display text-[clamp(1.7rem,3.4vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.02em] text-[#132B27]">
                {t.servicesTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('experiencias')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3E7F5B] hover:text-[#316649] transition-colors self-start sm:self-auto whitespace-nowrap shrink-0"
            >
              {t.viewAll14}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5">
            {services.map((service) => (
              <TourCard
                key={service.index}
                image={service.image}
                imageAlt={service.imageAlt}
                title={service.title}
                location="Famba Tours"
                ratingBadge={
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onWriteReview({
                        serviceKey: getServiceKey(service.index),
                        serviceType: 'servico',
                        serviceName: service.title,
                      });
                    }}
                    className="inline-flex items-center gap-1 rounded-full border border-[#DCE5E1] bg-[#F6F8F7] hover:border-[#3E7F5B] hover:bg-white transition-colors self-start px-2 py-0.5 text-[10px] sm:text-[11px] font-medium text-[#4B5F5A] hover:text-[#132B27]"
                  >
                    <Star className="w-3 h-3 text-[#D99B2B] shrink-0" strokeWidth={1.7} />
                    {t.rate}
                  </button>
                }
                description={service.description}
                priceLabel={t.onRequest}
                actionLabel={t.request}
                onAction={() =>
                  onStartBooking({
                    mode: 'orcamento',
                    itemType: 'servico',
                    itemTitle: service.title,
                  })
                }
              />
            ))}
          </div>
        </div>
      </section>

      <section ref={pkgRef} className="reveal-ready bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#3E7F5B] mb-2">
                {t.packagesEyebrow}
              </p>
              <h2 className="font-display text-[clamp(1.7rem,3.4vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.02em] text-[#132B27]">
                {t.packagesTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('pacotes')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3E7F5B] hover:text-[#316649] transition-colors self-start sm:self-auto whitespace-nowrap shrink-0"
            >
              {t.viewPackages}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {packages.map((pkg) => (
              <TourCard
                key={pkg.id}
                image={pkg.image}
                imageAlt={pkg.imageAlt}
                title={pkg.name}
                location={t.country}
                ratingBadge={
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onWriteReview({
                        serviceKey: getPackageKey(pkg.id),
                        serviceType: 'pacote',
                        serviceName: pkg.name,
                      });
                    }}
                    className="inline-flex items-center gap-1 rounded-full border border-[#DCE5E1] bg-[#F6F8F7] hover:border-[#3E7F5B] hover:bg-white transition-colors self-start px-2 py-0.5 text-[10px] sm:text-[11px] font-medium text-[#4B5F5A] hover:text-[#132B27]"
                  >
                    <Star className="w-3 h-3 text-[#D99B2B] shrink-0" strokeWidth={1.7} />
                    {t.rate}
                  </button>
                }
                description={pkg.subtitle}
                priceLabel={pkg.priceLabel}
                actionLabel={t.seeMore}
                onAction={() => onOpenDetail({ type: 'pacote', id: pkg.id })}
              />
            ))}
          </div>
        </div>
      </section>

      <section
        ref={cultureRef}
        className="reveal-ready bg-[#F6F8F7] border-y border-[#DCE5E1]"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#D99B2B]">
              {t.cultureEyebrow}
            </p>
            <h2 className="font-display text-[clamp(1.7rem,3.4vw,2.6rem)] font-medium leading-[1.12] tracking-[-0.02em] text-[#132B27]">
              {t.cultureTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#4B5F5A] leading-relaxed">
              {solutions[2]}
            </p>
            <MediaFrame
              src={IMAGES.festival}
              alt={t.cultureTitle}
              label={t.cultureTitle}
              className="w-full aspect-[16/10] rounded-2xl mt-4"
            />
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 gap-3 sm:gap-4">
            {culturalEvents.map((ev) => (
              <div
                key={ev.name}
                className="p-3.5 sm:p-5 rounded-xl sm:rounded-2xl border border-[#DCE5E1] bg-white flex flex-col min-w-0"
              >
                <Compass
                  className="w-4 h-4 text-[#3E7F5B] mb-2 shrink-0"
                  strokeWidth={1.6}
                />
                <h3 className="font-display text-sm sm:text-lg font-medium text-[#132B27] leading-snug break-words">
                  {ev.name}
                </h3>
                <p className="text-[10.5px] sm:text-xs font-medium text-[#D99B2B] mt-0.5">
                  {ev.location}
                </p>
                <p className="mt-1.5 sm:mt-2 text-[11px] sm:text-xs text-[#4B5F5A] leading-relaxed">
                  {ev.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section ref={teamRef} className="reveal-ready bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#3E7F5B] mb-2">
                {t.teamEyebrow} · {company.founded}
              </p>
              <h2 className="font-display text-[clamp(1.7rem,3.4vw,2.6rem)] font-medium leading-[1.12] tracking-[-0.02em] text-[#132B27]">
                {t.teamTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('sobre')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3E7F5B] hover:text-[#316649] transition-colors self-start sm:self-auto whitespace-nowrap shrink-0"
            >
              {t.teamLink}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-5">
            {team.map((member) => (
              <article
                key={member.name}
                className="bg-white rounded-xl sm:rounded-2xl border border-[#DCE5E1] p-2.5 sm:p-4 flex flex-col min-w-0"
              >
                <div
                  className="w-full aspect-[4/3] rounded-lg sm:rounded-xl bg-[#EDF2F0] border border-dashed border-[#C7D6CF] flex items-center justify-center mb-2.5 sm:mb-3.5"
                  aria-hidden="true"
                >
                  <User
                    className="w-10 h-10 sm:w-12 sm:h-12 text-[#9BB0A7]"
                    strokeWidth={1.3}
                  />
                </div>
                <h3 className="font-display text-sm sm:text-base font-medium text-[#132B27] leading-snug break-words">
                  {member.name}
                </h3>
                <p className="mt-1 text-[11px] sm:text-xs font-medium text-[#3E7F5B] leading-snug">
                  {member.role}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#132B27] text-white border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-[clamp(1.5rem,3vw,2.45rem)] font-medium leading-[1.18] tracking-[-0.02em]">
              Famba Tours —{' '}
              <span className="italic text-[#E7B34C] font-normal">
                {company.slogan}
              </span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/75">
              {t.hoursLabel} {company.hours}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0 w-full sm:w-auto">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#3E7F5B] text-white text-sm font-semibold hover:bg-[#316649] transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              Whatsapp Business
            </a>
            <button
              type="button"
              onClick={() =>
                onStartBooking({ mode: 'orcamento', itemType: 'personalizado' })
              }
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-white/35 text-white text-sm font-semibold hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
            >
              {t.requestQuote}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
