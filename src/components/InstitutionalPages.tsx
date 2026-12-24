import { useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  User,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { IMAGES } from '../data/fambaData';
import {
  getLocalizedCompany,
  getLocalizedObjectives,
  getLocalizedSolutions,
  getLocalizedTeam,
  getLocalizedValues,
  UI,
} from '../data/translations';
import type { BookingPrefill, PageId } from '../types/famba';
import { MediaFrame } from './MediaFrame';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
  onStartBooking: (prefill: BookingPrefill) => void;
}

export function AboutPage({ onNavigate, onStartBooking }: AboutPageProps) {
  const { lang } = useLanguage();
  const company = getLocalizedCompany(lang);
  const solutions = getLocalizedSolutions(lang);
  const values = getLocalizedValues(lang);
  const team = getLocalizedTeam(lang);
  const objectives = getLocalizedObjectives(lang);
  const t = UI[lang].about;

  return (
    <div className="bg-white pt-24 sm:pt-28 pb-16 sm:pb-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => onNavigate('inicio')}
          className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full border border-[#DCE5E1] text-[#132B27] text-sm font-medium hover:bg-white/50 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar
        </button>
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-10 sm:pb-14 border-b border-[#DCE5E1]">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#3E7F5B] mb-3">
              {t.eyebrow} · {company.legalName}
            </p>
            <h1 className="font-display text-[clamp(1.75rem,4vw,3.35rem)] font-medium leading-[1.1] tracking-[-0.025em] text-balance text-[#132B27] break-words">
              {t.whoWeAre}
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#D99B2B] mb-2">
              {t.whoWeAre}
            </p>
            <p className="text-base text-[#4B5F5A] leading-relaxed">
              {company.quemSomos}
            </p>
          </div>
        </header>

        <section className="py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <MediaFrame
              src={IMAGES.city}
              alt={
                (
                  {
                    pt: 'Cidade de Inhambane',
                    en: 'Inhambane City',
                    fr: 'Ville d’Inhambane',
                    es: 'Ciudad de Inhambane',
                    de: 'Stadt Inhambane',
                  } as const
                )[lang]
              }
              label={
                (
                  {
                    pt: 'Cidade de Inhambane',
                    en: 'Inhambane City',
                    fr: 'Ville d’Inhambane',
                    es: 'Ciudad de Inhambane',
                    de: 'Stadt Inhambane',
                  } as const
                )[lang]
              }
              className="w-full aspect-[4/3] rounded-2xl"
            />
          </div>
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-3xl font-medium text-[#132B27]">
              {t.historyTitle}
            </h2>
            <p className="text-base text-[#4B5F5A] leading-relaxed">
              {company.historyText}
            </p>
            <p className="text-base text-[#4B5F5A] leading-relaxed">
              {company.executiveSummaryPartners}
            </p>
            <div className="pt-3 border-t border-[#E8EEEB]">
              <h3 className="text-sm font-semibold text-[#132B27]">
                {t.competitiveTitle}
              </h3>
              <p className="mt-1.5 text-sm text-[#3E7F5B] leading-relaxed">
                {company.competitiveAdvantage}
              </p>
            </div>
          </div>
        </section>

        <section className="py-14 border-t border-[#DCE5E1]">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#3E7F5B] mb-2">
            {t.execSummaryEyebrow}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#132B27] max-w-2xl">
            {t.solutionsTitle}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4B5F5A] leading-relaxed max-w-4xl">
            {company.executiveSummaryIntro}
          </p>
          <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-5">
            {solutions.map((sol, idx) => (
              <div
                key={sol}
                className="bg-[#F6F8F7] rounded-xl sm:rounded-2xl border border-[#E2EAE6] p-4 sm:p-5"
              >
                <span className="font-mono text-[11px] text-[#D99B2B]">
                  0{idx + 1}.
                </span>
                <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-[#132B27] leading-relaxed">
                  {sol}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="py-14 border-y border-[#DCE5E1] grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <p className="text-xs font-mono text-[#3E7F5B] mb-2">
              {t.missionEyebrow}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#132B27]">
              {t.missionTitle}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#4B5F5A] leading-relaxed">
              {company.missionText}
            </p>
          </div>
          <div>
            <p className="text-xs font-mono text-[#3E7F5B] mb-2">
              {t.visionEyebrow}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#132B27]">
              {t.visionTitle}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#4B5F5A] leading-relaxed">
              {company.visionText}
            </p>
          </div>
        </section>

        <section className="py-16">
          <h2 className="font-display text-3xl font-medium text-[#132B27] mb-10">
            {t.valuesTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {values.map((val) => (
              <div key={val.index} className="pt-5 border-t border-[#DCE5E1]">
                <span className="text-xs font-mono text-[#3E7F5B]">
                  {val.index}.
                </span>
                <h3 className="mt-2 text-lg font-semibold text-[#132B27]">
                  {val.title}
                </h3>
                <p className="mt-2 text-sm text-[#4B5F5A] leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="py-10 sm:py-14 bg-[#F6F8F7] rounded-3xl px-4 sm:px-8 border border-[#DCE5E1]">
          <div className="max-w-xl mb-8 sm:mb-10">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#3E7F5B] mb-2">
              {t.teamEyebrow}
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-medium tracking-[-0.02em] text-[#132B27]">
              {t.teamTitle}
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-5">
            {team.map((member) => (
              <article
                key={member.name}
                className="bg-white border border-[#DCE5E1] rounded-xl sm:rounded-2xl p-2.5 sm:p-4 flex flex-col min-w-0"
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
        </section>

        <section className="pt-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#3E7F5B] mb-3">
                {t.objectivesEyebrow}
              </p>
              <h2 className="font-display text-3xl font-medium text-[#132B27]">
                {t.objectivesTitle}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#4B5F5A] leading-relaxed">
                {company.generalObjective}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('pacotes')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#3E7F5B] shrink-0"
            >
              {t.viewPackages}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {objectives.map((obj, idx) => (
              <div
                key={obj}
                className="bg-[#F6F8F7] rounded-xl sm:rounded-2xl border border-[#E2EAE6] p-3.5 sm:p-5 min-w-0"
              >
                <span className="font-mono text-[10.5px] sm:text-xs text-[#D99B2B]">
                  {String(idx + 1).padStart(2, '0')}.
                </span>
                <p className="mt-1.5 sm:mt-2 text-[11.5px] sm:text-sm text-[#132B27] leading-relaxed break-words">
                  {obj}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 pt-10 border-t border-[#DCE5E1] flex flex-wrap items-center justify-end gap-6">
            <button
              type="button"
              onClick={() =>
                onStartBooking({ mode: 'orcamento', itemType: 'personalizado' })
              }
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#3E7F5B] text-white text-sm font-semibold hover:bg-[#316649] transition-colors"
            >
              {t.requestQuote}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

export function ContactsPage({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  const { lang } = useLanguage();
  const company = getLocalizedCompany(lang);
  const t = UI[lang].contacts;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const whatsappUrl = `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(
    UI[lang].footer.whatsappGreeting
  )}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError(t.errNameMsg);
      return;
    }
    if (!email.trim() && !phone.trim()) {
      setError(t.errContact);
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(t.errEmail);
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="bg-white pt-24 sm:pt-28 pb-16 sm:pb-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => onNavigate('inicio')}
          className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full border border-[#DCE5E1] text-[#132B27] text-sm font-medium hover:bg-white/50 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar
        </button>
        <header className="max-w-2xl pb-10 sm:pb-12 border-b border-[#DCE5E1]">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#3E7F5B] mb-3">
            {t.eyebrow}
          </p>
          <h1 className="font-display text-[clamp(1.85rem,4vw,3.4rem)] font-medium leading-[1.08] tracking-[-0.025em] text-balance text-[#132B27] break-words">
            {t.titlePrefix} {company.legalName}
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#4B5F5A] leading-relaxed">
            {company.agencyLabel} {t.subtitleSuffix} {company.location}.
          </p>
        </header>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-8 min-w-0">
            <div className="space-y-5 text-sm">
              <div className="flex items-start gap-3.5 pb-5 border-b border-[#E8EEEB]">
                <MapPin className="w-5 h-5 text-[#3E7F5B] mt-0.5 shrink-0" />
                <div>
                  <h2 className="font-semibold text-[#132B27]">
                    {t.locationTitle}
                  </h2>
                  <p className="text-[#4B5F5A] mt-0.5">{company.location}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pb-5 border-b border-[#E8EEEB]">
                <Clock className="w-5 h-5 text-[#3E7F5B] mt-0.5 shrink-0" />
                <div>
                  <h2 className="font-semibold text-[#132B27]">
                    {t.hoursTitle}
                  </h2>
                  <p className="text-[#4B5F5A] mt-0.5">{company.hours}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pb-5 border-b border-[#E8EEEB]">
                <Phone className="w-5 h-5 text-[#3E7F5B] mt-0.5 shrink-0" />
                <div>
                  <h2 className="font-semibold text-[#132B27]">
                    {t.phoneTitle}
                  </h2>
                  <p className="text-[#4B5F5A] mt-0.5 tabular-nums">
                    {company.phonePrimary} {t.or} {company.phoneSecondary}
                  </p>
                  <p className="text-[#4B5F5A] mt-1 tabular-nums">
                    Whatsapp Business: {company.phonePrimary}
                  </p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-2.5 text-sm font-semibold text-[#3E7F5B] hover:underline"
                  >
                    {t.openWhatsapp}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pb-5 border-b border-[#E8EEEB]">
                <Mail className="w-5 h-5 text-[#3E7F5B] mt-0.5 shrink-0" />
                <div className="min-w-0">
                  <h2 className="font-semibold text-[#132B27]">
                    {t.emailTitle}
                  </h2>
                  <a
                    href={`mailto:${company.emailPrimary}`}
                    className="block text-[#3E7F5B] hover:underline mt-0.5 break-all sm:break-normal"
                  >
                    {company.emailPrimary}
                  </a>
                  <p className="text-xs text-[#4B5F5A] mt-1 break-all sm:break-normal">
                    {company.emailAlt} {t.or} {company.emailDirector}
                  </p>
                </div>
              </div>

              <div className="pt-1 space-y-1.5">
                <h2 className="font-semibold text-[#132B27]">{t.socialTitle}</h2>
                <p className="text-[#4B5F5A]">Facebook: {company.facebook}</p>
                <p className="text-[#4B5F5A]">Instagram: {company.instagram}</p>
                <p className="text-[#4B5F5A]">Youtube: {company.youtube}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 min-w-0">
            <div className="p-5 sm:p-8 lg:p-10 rounded-2xl border border-[#DCE5E1] bg-[#F6F8F7]">
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#132B27]">
                {t.formTitle}
              </h2>
              <p className="mt-2 text-sm text-[#4B5F5A]">{t.formSubtitle}</p>

              {submitted ? (
                <div className="mt-8 p-6 rounded-xl bg-white border border-[#BBD4CE] space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#3E7F5B] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-lg font-semibold text-[#132B27]">
                        {t.sentTitle}
                      </h3>
                      <p className="mt-1 text-sm text-[#4B5F5A] leading-relaxed">
                        {t.sentThanks}, {name}. {t.sentBody} ({company.phonePrimary}
                        ).
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={`https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(
                        (
                          {
                            pt: `Olá Famba Tours! Sou ${name}. ${message}`,
                            en: `Hello Famba Tours! I am ${name}. ${message}`,
                            fr: `Bonjour Famba Tours ! Je suis ${name}. ${message}`,
                            es: `¡Hola Famba Tours! Soy ${name}. ${message}`,
                            de: `Hallo Famba Tours! Ich bin ${name}. ${message}`,
                          } as const
                        )[lang]
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#3E7F5B] text-white text-sm font-semibold hover:bg-[#316649] transition-colors"
                    >
                      {t.sendWhatsapp}
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setPhone('');
                        setMessage('');
                      }}
                      className="px-5 py-2.5 rounded-full border border-[#DCE5E1] bg-white text-sm font-medium text-[#132B27]"
                    >
                      {t.newMessage}
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="mt-7 space-y-5"
                  noValidate
                >
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#132B27] mb-1.5"
                    >
                      {t.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-[#CBD8D5] bg-white text-sm text-[#132B27] focus:border-[#3E7F5B] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-[#132B27] mb-1.5"
                      >
                        {t.emailLabel}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-[#CBD8D5] bg-white text-sm text-[#132B27] focus:border-[#3E7F5B] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-sm font-medium text-[#132B27] mb-1.5"
                      >
                        {t.phoneLabel}
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-[#CBD8D5] bg-white text-sm text-[#132B27] focus:border-[#3E7F5B] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#132B27] mb-1.5"
                    >
                      {t.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-[#CBD8D5] bg-white text-sm text-[#132B27] focus:border-[#3E7F5B] focus:outline-none resize-y"
                    />
                  </div>

                  {error && (
                    <p
                      className="text-sm text-[#9A2C2C] font-medium"
                      role="alert"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#3E7F5B] text-white text-sm font-semibold hover:bg-[#316649] transition-colors"
                  >
                    {t.submit}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
