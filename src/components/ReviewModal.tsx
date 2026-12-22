import { useEffect, useState } from 'react';
import { CheckCircle2, Loader2, Star, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  getLocalizedExtraServices,
  getLocalizedPackages,
  REVIEW_CRITERIA_I18N,
  SCORE_LABELS_I18N,
  UI,
} from '../data/translations';
import {
  ALL_REVIEW_SERVICE_OPTIONS,
  findServiceOption,
  getPackageKey,
  getServiceKey,
  REVIEW_CRITERIA,
  submitReview,
} from '../lib/reviews';
import type {
  RecommendChoice,
  ReviewCriterionKey,
  ReviewServiceOption,
} from '../types/famba';

const RECOMMEND_OPTIONS: RecommendChoice[] = ['Sim', 'Talvez', 'Não'];

const EMPTY_RATINGS: Record<ReviewCriterionKey, number> = {
  atendimento: 0,
  guia: 0,
  transporte: 0,
  actividade: 0,
  expectativas: 0,
  qualidadePreco: 0,
};

interface StarRowProps {
  id: string;
  value: number;
  onChange: (value: number) => void;
  label: string;
  starWord: string;
  starsWord: string;
  scoreLabels: Record<number, string>;
}

function StarRow({
  id,
  value,
  onChange,
  label,
  starWord,
  starsWord,
  scoreLabels,
}: StarRowProps) {
  const [hovered, setHovered] = useState(0);
  const displayValue = hovered || value;

  return (
    <div className="flex items-center gap-2 shrink-0">
      <div
        role="radiogroup"
        aria-labelledby={id}
        className="flex items-center gap-0.5"
        onMouseLeave={() => setHovered(0)}
      >
        {[1, 2, 3, 4, 5].map((star) => {
          const active = star <= displayValue;
          return (
            <button
              key={star}
              type="button"
              role="radio"
              aria-checked={value === star}
              aria-label={`${star} ${star === 1 ? starWord : starsWord} — ${label}`}
              onClick={() => onChange(star)}
              onMouseEnter={() => setHovered(star)}
              onFocus={() => setHovered(star)}
              onBlur={() => setHovered(0)}
              className="p-0.5 sm:p-1 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3E7F5B] transition-transform hover:scale-110 active:scale-95"
            >
              <Star
                className={`w-5 h-5 sm:w-6 sm:h-6 transition-colors ${
                  active
                    ? 'fill-[#D99B2B] text-[#D99B2B]'
                    : 'fill-transparent text-[#C4D3D0]'
                }`}
                strokeWidth={1.6}
              />
            </button>
          );
        })}
      </div>
      {displayValue > 0 && (
        <span className="hidden sm:inline text-[11px] font-medium text-[#4B5F5A] w-[76px] text-right">
          {scoreLabels[displayValue]}
        </span>
      )}
    </div>
  );
}

interface ReviewModalProps {
  open: boolean;
  service?: ReviewServiceOption | null;
  prefillCode?: string;
  onClose: () => void;
}

export function ReviewModal({
  open,
  service,
  prefillCode = '',
  onClose,
}: ReviewModalProps) {
  const { lang } = useLanguage();
  const t = UI[lang].review;
  const criteriaLabels = REVIEW_CRITERIA_I18N[lang];
  const scoreLabels = SCORE_LABELS_I18N[lang];
  const localizedPackages = getLocalizedPackages(lang);
  const localizedServices = getLocalizedExtraServices(lang);

  const [selectedServiceKey, setSelectedServiceKey] = useState(
    ALL_REVIEW_SERVICE_OPTIONS[0].serviceKey
  );
  const [customerName, setCustomerName] = useState('');
  const [bookingCode, setBookingCode] = useState('');
  const [ratings, setRatings] =
    useState<Record<ReviewCriterionKey, number>>(EMPTY_RATINGS);
  const [wouldRecommend, setWouldRecommend] = useState<RecommendChoice | ''>('');
  const [improvement, setImprovement] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!open) return;
    const matched = service
      ? findServiceOption(service.serviceKey) ?? service
      : ALL_REVIEW_SERVICE_OPTIONS[0];
    setSelectedServiceKey(matched.serviceKey);
    setBookingCode(prefillCode.toUpperCase());
    setCustomerName('');
    setRatings(EMPTY_RATINGS);
    setWouldRecommend('');
    setImprovement('');
    setError('');
    setDone(false);
  }, [open, service, prefillCode]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const selectedOption =
    ALL_REVIEW_SERVICE_OPTIONS.find(
      (opt) => opt.serviceKey === selectedServiceKey
    ) ??
    service ??
    ALL_REVIEW_SERVICE_OPTIONS[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const firstMissing = REVIEW_CRITERIA.find((c) => ratings[c.key] === 0);
    if (firstMissing) {
      setError(
        t.errMissingRating.replace(
          '{label}',
          criteriaLabels[firstMissing.key].shortLabel
        )
      );
      return;
    }
    if (!wouldRecommend) {
      setError(t.errRecommend);
      return;
    }

    setError('');
    setSubmitting(true);
    try {
      await submitReview({
        serviceKey: selectedOption.serviceKey,
        serviceType: selectedOption.serviceType,
        serviceName: selectedOption.serviceName,
        bookingCode,
        customerName,
        serviceDate: '',
        ratings,
        wouldRecommend,
        improvement,
      });
      setDone(true);
    } catch {
      setError(t.errSubmit);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-[#0C1F1C]/55 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="review-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg max-h-[90svh] bg-white rounded-t-3xl sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-[#DCE5E1] flex items-start justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <h2
              id="review-modal-title"
              className="font-display text-lg sm:text-xl font-medium text-[#132B27] leading-snug"
            >
              {t.modalTitle}
            </h2>
            {service && !done && (
              <p className="text-xs text-[#4B5F5A] mt-0.5 line-clamp-2 break-words">
                {service.serviceName}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="w-8 h-8 rounded-full hover:bg-[#F6F8F7] flex items-center justify-center text-[#4B5F5A] hover:text-[#132B27] shrink-0 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {done ? (
          <div className="px-6 py-10 sm:py-12 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#E8F2EC] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7 text-[#3E7F5B]" />
            </div>
            <h3 className="font-display text-2xl font-medium text-[#132B27]">
              {t.thankYouTitle}
            </h3>
            <p className="text-sm text-[#4B5F5A] max-w-xs mx-auto leading-relaxed">
              {t.thankYouBody}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-7 py-2.5 rounded-full bg-[#3E7F5B] text-white text-sm font-semibold hover:bg-[#316649] transition-colors"
              >
                {t.close}
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="px-5 py-4 overflow-y-auto flex-1 space-y-4"
            noValidate
          >
            {!service && (
              <div>
                <label
                  htmlFor="modal-review-service"
                  className="block text-xs font-medium text-[#132B27] mb-1"
                >
                  {t.serviceLabel}
                </label>
                <select
                  id="modal-review-service"
                  value={selectedServiceKey}
                  onChange={(e) => setSelectedServiceKey(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD8D5] bg-white text-sm focus:border-[#3E7F5B] focus:outline-none"
                >
                  <optgroup label={t.packagesGroup}>
                    {localizedPackages.map((pkg) => (
                      <option key={pkg.id} value={getPackageKey(pkg.id)}>
                        {pkg.name}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label={t.servicesGroup}>
                    {localizedServices.map((srv) => (
                      <option key={srv.index} value={getServiceKey(srv.index)}>
                        {srv.title}
                      </option>
                    ))}
                  </optgroup>
                  <option value="outro-servico">{t.otherService}</option>
                </select>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="modal-review-name"
                  className="block text-xs font-medium text-[#132B27] mb-1"
                >
                  {t.nameLabel}
                </label>
                <input
                  id="modal-review-name"
                  type="text"
                  maxLength={80}
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder={t.namePlaceholder}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#CBD8D5] bg-white text-sm focus:border-[#3E7F5B] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="modal-review-code"
                  className="block text-xs font-medium text-[#132B27] mb-1"
                >
                  {t.codeLabel}
                </label>
                <input
                  id="modal-review-code"
                  type="text"
                  maxLength={24}
                  value={bookingCode}
                  onChange={(e) => setBookingCode(e.target.value.toUpperCase())}
                  placeholder="FT-2026-0001"
                  className="w-full px-3.5 py-2 rounded-xl border border-[#CBD8D5] bg-white text-sm font-mono uppercase focus:border-[#3E7F5B] focus:outline-none"
                />
              </div>
            </div>

            <div className="divide-y divide-[#EEF2F0] border border-[#DCE5E1] rounded-xl bg-[#FAFCFB]">
              {REVIEW_CRITERIA.map((item) => {
                const labelId = `modal-crit-${item.key}`;
                const localized = criteriaLabels[item.key];
                return (
                  <div
                    key={item.key}
                    className="px-3.5 py-2.5 flex items-center justify-between gap-2"
                  >
                    <p
                      id={labelId}
                      className="text-xs sm:text-[13px] font-medium text-[#132B27] leading-snug"
                    >
                      {localized.shortLabel}
                    </p>
                    <StarRow
                      id={labelId}
                      value={ratings[item.key]}
                      onChange={(val) => {
                        setRatings((prev) => ({ ...prev, [item.key]: val }));
                        if (error) setError('');
                      }}
                      label={localized.question}
                      starWord={t.starWord}
                      starsWord={t.starsWord}
                      scoreLabels={scoreLabels}
                    />
                  </div>
                );
              })}

              <div className="px-3.5 py-2.5 flex items-center justify-between gap-2">
                <p className="text-xs sm:text-[13px] font-medium text-[#132B27] leading-snug">
                  {t.recommendLabel}
                </p>
                <div
                  role="radiogroup"
                  aria-label={t.recommendLabel}
                  className="flex items-center gap-1.5"
                >
                  {RECOMMEND_OPTIONS.map((option) => {
                    const active = wouldRecommend === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => {
                          setWouldRecommend(option);
                          if (error) setError('');
                        }}
                        className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                          active
                            ? 'bg-[#132B27] border-[#132B27] text-white'
                            : 'bg-white border-[#CBD8D5] text-[#4B5F5A] hover:text-[#132B27]'
                        }`}
                      >
                        {t.recommendOptions[option]}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="modal-review-improvement"
                className="block text-xs font-medium text-[#132B27] mb-1"
              >
                {t.improvementLabel}
              </label>
              <textarea
                id="modal-review-improvement"
                rows={2}
                maxLength={800}
                value={improvement}
                onChange={(e) => setImprovement(e.target.value)}
                placeholder={t.improvementPlaceholder}
                className="w-full px-3.5 py-2 rounded-xl border border-[#CBD8D5] bg-white text-sm focus:border-[#3E7F5B] focus:outline-none"
              />
            </div>

            {error && (
              <p className="text-xs font-medium text-[#9A2C2C]" role="alert">
                {error}
              </p>
            )}

            <div className="pt-1 pb-1">
              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#3E7F5B] text-white text-sm font-semibold hover:bg-[#316649] disabled:opacity-65 disabled:cursor-not-allowed transition-colors"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    {t.submitting}
                  </>
                ) : (
                  t.submit
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
