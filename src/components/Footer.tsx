import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getLocalizedCompany, UI } from '../data/translations';
import { BrandLockup } from './BrandLockup';
import type { PageId } from '../types/famba';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenReview: () => void;
}

export function Footer({ onNavigate, onOpenReview }: FooterProps) {
  const { lang } = useLanguage();
  const company = getLocalizedCompany(lang);
  const t = UI[lang].footer;
  const nav = UI[lang].nav;

  const whatsappUrl = `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(
    t.whatsappGreeting
  )}`;

  const handleAdminClick = () => {
    onNavigate('admin' as PageId);
  };

  return (
    <footer className="bg-[#132B27] text-white">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-8 sm:pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-10 lg:gap-12 pb-10 sm:pb-14 border-b border-white/15">
          <div className="sm:col-span-2 md:col-span-5 space-y-5">
            <button
              type="button"
              onClick={() => onNavigate('inicio')}
              className="text-left focus-visible:rounded-2xl max-w-full"
              aria-label="Famba Tours — Tourism and Culture Agency"
            >
              <BrandLockup size="sm" pill />
            </button>
            <p className="text-xs text-[#E7B34C] font-medium">
              {company.hours}
            </p>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h3 className="text-sm font-semibold text-white">{t.navigation}</h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              {(
                [
                  ['inicio', nav.inicio],
                  ['experiencias', nav.experiencias],
                  ['pacotes', t.packagesLink],
                  ['sobre', nav.sobre],
                  ['reservar', nav.reservar],
                  ['contactos', nav.contactos],
                ] as [PageId, string][]
              ).map(([id, label]) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(id)}
                    className="hover:text-[#E7B34C] transition-colors"
                  >
                    {label}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onOpenReview}
                  className="hover:text-[#E7B34C] transition-colors"
                >
                  {t.reviewLink}
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4 min-w-0">
            <h3 className="text-sm font-semibold text-white">
              {t.contactHeading}
            </h3>
            <ul className="space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#E7B34C]" />
                <span>{company.location}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 shrink-0 text-[#E7B34C]" />
                <span className="tabular-nums">
                  {company.phonePrimaryFormatted} / {company.phoneSecondaryFormatted}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 mt-0.5 shrink-0 text-[#E7B34C]" />
                <div className="flex flex-col gap-0.5 min-w-0">
                  <a
                    href={`mailto:${company.emailPrimary}`}
                    className="hover:text-white transition-colors break-all sm:break-normal"
                  >
                    {company.emailPrimary}
                  </a>
                  <span className="text-xs text-white/55 break-all sm:break-normal">
                    {company.emailAlt} · {company.emailDirector}
                  </span>
                </div>
              </li>
            </ul>

            <div className="pt-2 flex flex-wrap items-center gap-3 text-sm">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-white font-medium border-b border-[#3E7F5B] pb-0.5 hover:border-[#E7B34C] transition-colors"
              >
                Whatsapp Business ({company.phonePrimary})
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
            <p className="text-xs text-white/60 leading-relaxed">
              Facebook: {company.facebook} · Instagram: {company.instagram} · Youtube:{' '}
              {company.youtube}
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/55">
          <p>
            © {new Date().getFullYear()} {company.legalName} — {company.subtitle}.
          </p>
          <div className="flex items-center gap-4">
            <p>{company.location}</p>
            <button
              type="button"
              onClick={handleAdminClick}
              className="text-white/40 hover:text-white/80 transition-colors font-medium text-xs"
              title="Painel Administrativo"
            >
              Admin
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
