import { ArrowLeft, ArrowRight, Check, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  getLocalizedCompany,
  getLocalizedExperiences,
  getLocalizedExtraServices,
  getLocalizedPackages,
  UI,
} from '../data/translations';
import { getPackageKey, getServiceKey } from '../lib/reviews';
import type {
  BookingPrefill,
  DetailTarget,
  PageId,
  ReviewServiceOption,
} from '../types/famba';
import { MediaFrame } from './MediaFrame';
import { TourCard } from './TourCard';

interface CatalogCommonProps {
  onOpenDetail: (target: DetailTarget) => void;
  onStartBooking: (prefill: BookingPrefill) => void;
  onNavigate: (page: PageId) => void;
  onWriteReview: (service: ReviewServiceOption) => void;
}

export function ExperiencesPage({
  onNavigate,
  onStartBooking,
  onWriteReview,
}: CatalogCommonProps) {
  const { lang } = useLanguage();
  const company = getLocalizedCompany(lang);
  const services = getLocalizedExtraServices(lang);
  const t = UI[lang].catalog;
  const h = UI[lang].home;

  return (
    <div className="bg-[#F6F8F7] min-h-screen pt-24 sm:pt-28 pb-16 sm:pb-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => onNavigate('inicio')}
          className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full border border-[#DCE5E1] text-[#132B27] text-sm font-medium hover:bg-white/50 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar
        </button>
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 sm:pb-10 border-b border-[#DCE5E1]">
          <div className="max-w-3xl">
            <h1 className="font-display text-[clamp(1.85rem,4vw,3.25rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[#132B27] break-words">
              {t.servicesHeading}
            </h1>
          </div>
          <button
            type="button"
            onClick={() =>
              onStartBooking({ mode: 'orcamento', itemType: 'personalizado' })
            }
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#3E7F5B] text-white text-sm font-semibold hover:bg-[#316649] transition-colors self-start lg:self-auto whitespace-nowrap shrink-0"
          >
            {t.requestQuote}
            <ArrowRight className="w-4 h-4" />
          </button>
        </header>

        <div className="mt-7 sm:mt-9 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
          {services.map((service) => (
            <article
              key={service.index}
              onClick={() =>
                onStartBooking({
                  mode: 'orcamento',
                  itemType: 'servico',
                  itemTitle: service.title,
                })
              }
              className="group cursor-pointer flex flex-col bg-white rounded-xl sm:rounded-2xl p-2.5 sm:p-3.5 border border-[#E2EAE6] shadow-[0_6px_20px_-14px_rgba(19,43,39,0.18)] hover:shadow-[0_12px_28px_-14px_rgba(19,43,39,0.22)] hover:border-[#BFD1C9] transition-[box-shadow,border-color] duration-200 min-w-0"
            >
              <MediaFrame
                src={service.image}
                alt={service.imageAlt}
                label={service.title}
                className="w-full aspect-[16/10] rounded-lg sm:rounded-xl"
                imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />

              <div className="pt-2.5 sm:pt-3.5 flex-1 flex flex-col min-w-0">
                <span className="font-mono text-[10px] sm:text-xs text-[#D99B2B]">
                  {service.index}.
                </span>
                <h2 className="mt-0.5 sm:mt-1 font-display text-[13px] sm:text-base font-medium leading-snug text-[#132B27] group-hover:text-[#3E7F5B] transition-colors break-words line-clamp-3">
                  {service.title}
                </h2>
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
                  className="mt-1.5 inline-flex items-center gap-1 rounded-full border border-[#DCE5E1] bg-[#F6F8F7] hover:border-[#3E7F5B] hover:bg-white transition-colors self-start px-2 py-0.5 text-[10px] sm:text-[11px] font-medium text-[#4B5F5A] hover:text-[#132B27]"
                >
                  <Star className="w-3 h-3 text-[#D99B2B] shrink-0" strokeWidth={1.7} />
                  {h.rate}
                </button>
                <p className="mt-1.5 text-[11px] sm:text-xs text-[#4B5F5A] leading-relaxed flex-1 line-clamp-2">
                  {service.description}
                </p>

                <div className="mt-auto pt-2.5 sm:pt-3.5">
                  <div className="pt-2.5 sm:pt-3 border-t border-[#EBF0EE] flex flex-col items-stretch gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
                    <span className="text-[11px] sm:text-xs font-semibold text-[#132B27]">
                      {h.onRequest}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onStartBooking({
                          mode: 'orcamento',
                          itemType: 'servico',
                          itemTitle: service.title,
                        });
                      }}
                      className="px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full bg-[#3E7F5B] text-white text-[11px] sm:text-xs font-semibold hover:bg-[#316649] transition-colors whitespace-nowrap shrink-0 text-center"
                    >
                      {h.request}
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </div>
  );
}

export function PackagesPage({
  onNavigate,
  onOpenDetail,
  onStartBooking,
  onWriteReview,
}: CatalogCommonProps) {
  const { lang } = useLanguage();
  const company = getLocalizedCompany(lang);
  const packages = getLocalizedPackages(lang);
  const t = UI[lang].catalog;
  const h = UI[lang].home;

  return (
    <div className="bg-[#F6F8F7] min-h-screen pt-24 sm:pt-28 pb-16 sm:pb-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => onNavigate('inicio')}
          className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full border border-[#DCE5E1] text-[#132B27] text-sm font-medium hover:bg-white/50 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar
        </button>
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div className="max-w-3xl">
            <h1 className="font-display text-[clamp(1.85rem,4vw,3.25rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[#132B27] break-words">
              {t.packagesHeading}
            </h1>
          </div>
          <button
            type="button"
            onClick={() =>
              onStartBooking({ mode: 'orcamento', itemType: 'personalizado' })
            }
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#3E7F5B] text-white text-sm font-semibold hover:bg-[#316649] transition-colors self-start sm:self-auto whitespace-nowrap shrink-0"
          >
            {t.requestQuote}
            <ArrowRight className="w-4 h-4" />
          </button>
        </header>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {packages.map((pkg) => (
            <TourCard
              key={pkg.id}
              image={pkg.image}
              imageAlt={pkg.imageAlt}
              title={pkg.name}
              location={h.country}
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
                  {h.rate}
                </button>
              }
              description={pkg.subtitle}
              priceLabel={pkg.priceLabel}
              actionLabel={h.seeMore}
              onAction={() => onOpenDetail({ type: 'pacote', id: pkg.id })}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

interface DetailPageProps {
  target: DetailTarget;
  onBack: () => void;
  onStartBooking: (prefill: BookingPrefill) => void;
  onWriteReview: (service: ReviewServiceOption) => void;
}

export function DetailPage({
  target,
  onBack,
  onStartBooking,
  onWriteReview,
}: DetailPageProps) {
  const { lang } = useLanguage();
  const company = getLocalizedCompany(lang);
  const experiences = getLocalizedExperiences(lang);
  const packages = getLocalizedPackages(lang);
  const t = UI[lang].catalog;
  const h = UI[lang].home;

  const experience =
    target.type === 'experiencia'
      ? experiences.find((e) => e.id === target.id)
      : undefined;
  const pkg =
    target.type === 'pacote'
      ? packages.find((p) => p.id === target.id)
      : undefined;

  if (!experience && !pkg) {
    return (
      <div className="bg-white pt-32 pb-24 max-w-[1280px] mx-auto px-5 sm:px-8">
        <p className="text-[#4B5F5A]">{t.notFound}</p>
        <button
          type="button"
          onClick={onBack}
          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#3E7F5B]"
        >
          <ArrowLeft className="w-4 h-4" />
          {t.back}
        </button>
      </div>
    );
  }

  const title = experience ? experience.title : pkg!.name;
  const image = experience ? experience.image : pkg!.image;
  const imageAlt = experience ? experience.imageAlt : pkg!.imageAlt;
  const description = experience ? experience.description : pkg!.description;
  const priceLabel = experience ? experience.priceLabel : pkg!.priceLabel;
  const items = experience ? experience.highlights : pkg!.activities;

  const reviewTarget: ReviewServiceOption = pkg
    ? {
        serviceKey: getPackageKey(pkg.id),
        serviceType: 'pacote',
        serviceName: pkg.name,
      }
    : {
        serviceKey: getServiceKey(experience!.index),
        serviceType: 'servico',
        serviceName: experience!.title,
      };

  return (
    <div className="bg-white pt-24 sm:pt-28 pb-16 sm:pb-24">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#4B5F5A] hover:text-[#132B27] transition-colors mb-6 sm:mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          {t.back}
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-8 space-y-6 sm:space-y-8 min-w-0">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#4B5F5A] mb-3">
                <span className="font-mono text-[#3E7F5B]">
                  {experience ? experience.index : pkg!.index}.
                </span>
                <span>{experience ? experience.category : t.packageCategory}</span>
                {experience && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{experience.destinationLabel}</span>
                  </>
                )}
              </div>
              <h1 className="font-display text-[clamp(1.75rem,4vw,3.2rem)] font-medium leading-[1.08] tracking-[-0.025em] text-balance text-[#132B27] break-words">
                {title}
              </h1>
            </div>

            <MediaFrame
              src={image}
              alt={imageAlt}
              label={title}
              loading="eager"
              className="w-full aspect-[16/10] rounded-2xl"
            />

            <p className="text-base sm:text-lg text-[#132B27]/85 leading-relaxed max-w-3xl">
              {description}
            </p>

            <div className="pt-6 border-t border-[#DCE5E1]">
              <h2 className="font-display text-2xl font-medium text-[#132B27] mb-4">
                {experience ? t.highlights : t.activities}
              </h2>
              <ul className="space-y-3 text-sm sm:text-base text-[#4B5F5A]">
                {items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#3E7F5B] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="p-5 sm:p-7 rounded-2xl border border-[#DCE5E1] bg-[#F6F8F7] space-y-5">
              <div>
                <p className="text-xs text-[#4B5F5A]">{t.infoLabel}</p>
                <p className="font-display text-3xl font-medium text-[#132B27] mt-1">
                  {priceLabel}
                </p>
                <p className="mt-2 text-xs text-[#4B5F5A] leading-relaxed">
                  {h.hoursLabel} {company.hours}
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    onStartBooking({
                      mode: 'reserva',
                      itemType: target.type === 'pacote' ? 'pacote' : 'servico',
                      itemTitle: title,
                      destination: experience?.destinationLabel,
                    })
                  }
                  className="w-full py-3.5 px-5 rounded-full bg-[#3E7F5B] text-white text-sm font-semibold hover:bg-[#316649] transition-colors"
                >
                  {t.bookNow}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onStartBooking({
                      mode: 'orcamento',
                      itemType: target.type === 'pacote' ? 'pacote' : 'servico',
                      itemTitle: title,
                      destination: experience?.destinationLabel,
                    })
                  }
                  className="w-full py-3.5 px-5 rounded-full border border-[#C6D5D2] bg-white text-[#132B27] text-sm font-semibold hover:bg-[#E8EEEB] transition-colors"
                >
                  {t.requestQuote}
                </button>
                <button
                  type="button"
                  onClick={() => onWriteReview(reviewTarget)}
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-5 rounded-full text-xs font-medium text-[#4B5F5A] hover:text-[#132B27] hover:bg-white/70 transition-colors"
                >
                  <Star className="w-3.5 h-3.5 text-[#D99B2B]" />
                  {pkg ? t.ratePackage : t.rateService}
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
