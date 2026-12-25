import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Minus,
  Plus,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  getLocalizedBookingExtras,
  getLocalizedCompany,
  getLocalizedDestinations,
  getLocalizedExtraServices,
  getLocalizedPackages,
  UI,
} from '../data/translations';
import type {
  BookingMode,
  BookingPrefill,
  PageId,
  ServiceRequestRecord,
} from '../types/famba';

const STORAGE_KEY = 'famba_tours_requests_v1';

function generateReference(mode: BookingMode): string {
  const prefix = mode === 'reserva' ? 'FT' : 'OR';
  const year = new Date().getFullYear();
  const suffix = String(Math.floor(1000 + Math.random() * 9000));
  return `${prefix}-${year}-${suffix}`;
}

function loadSavedRequests(): ServiceRequestRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

interface BookingFlowPageProps {
  prefill?: BookingPrefill;
  onNavigate?: (page: PageId) => void;
}

export function BookingFlowPage({ prefill, onNavigate }: BookingFlowPageProps) {
  const { lang } = useLanguage();
  const company = getLocalizedCompany(lang);
  const destinations = getLocalizedDestinations(lang);
  const packages = getLocalizedPackages(lang);
  const extraServices = getLocalizedExtraServices(lang);
  const extrasOptions = getLocalizedBookingExtras(lang);
  const t = UI[lang].booking;
  const c = UI[lang].contacts;
  const h = UI[lang].home;

  const steps = t.steps.map((label, idx) => ({
    num: String(idx + 1).padStart(2, '0'),
    label,
  }));

  // Fluxo correto: sempre começa com 'orcamento'
  const [mode, setMode] = useState<BookingMode>(prefill?.mode ?? 'orcamento');
  const [quotationStatus, setQuotationStatus] = useState<'pending' | 'approved' | 'rejected' | null>(null);
  const [quotationId, setQuotationId] = useState<string | null>(null);
  const [canProceedToReservation, setCanProceedToReservation] = useState(false);
  const [step, setStep] = useState(0);
  const [itemType, setItemType] = useState<'servico' | 'pacote' | 'personalizado'>(
    prefill?.itemType ?? (prefill?.mode === 'orcamento' ? 'personalizado' : 'pacote')
  );
  const [itemTitle, setItemTitle] = useState<string>(
    prefill?.itemTitle ??
      (prefill?.mode === 'orcamento' ? t.tabCustom : packages[0].name)
  );
  const [destination, setDestination] = useState<string>(
    prefill?.destination ?? destinations[0].name
  );
  const [departurePoint, setDeparturePoint] = useState(company.location);
  const [customDetails, setCustomDetails] = useState('');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [preferredDate, setPreferredDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 7);
    return d.toISOString().split('T')[0];
  });
  const [flexibleDate, setFlexibleDate] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerCountry, setCustomerCountry] = useState<string>(t.defaultCountry);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedRecord, setSubmittedRecord] =
    useState<ServiceRequestRecord | null>(null);
  const [savedRequests, setSavedRequests] = useState<ServiceRequestRecord[]>(() =>
    loadSavedRequests()
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!prefill) return;
    setMode(prefill.mode);
    setItemType(
      prefill.itemType ?? (prefill.mode === 'orcamento' ? 'personalizado' : 'pacote')
    );
    if (prefill.itemTitle) {
      setItemTitle(prefill.itemTitle);
    } else if (prefill.mode === 'orcamento') {
      setItemTitle(t.tabCustom);
    } else {
      setItemTitle(packages[0].name);
    }
    if (prefill.destination) {
      setDestination(prefill.destination);
    }
    setStep(0);
    setSubmittedRecord(null);
    setError('');
  }, [prefill]);

  const toggleExtra = (label: string) => {
    setSelectedExtras((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const handleModeSwitch = (nextMode: BookingMode) => {
    // Validação: só permite ir para 'reserva' se orçamento foi aprovado
    if (nextMode === 'reserva' && quotationStatus !== 'approved') {
      setError(t.errQuotationNotApproved || 'Você precisa de um orçamento aprovado para fazer reserva');
      return;
    }
    
    setMode(nextMode);
    if (nextMode === 'orcamento') {
      setItemType('personalizado');
      if (!itemTitle) setItemTitle(t.tabCustom);
    } else if (itemType === 'personalizado') {
      setItemType('pacote');
      setItemTitle(packages[0].name);
    }
    setError('');
  };

  const validateStep = (): boolean => {
    if (step === 0) {
      if (!itemTitle.trim()) {
        setError(t.errService);
        return false;
      }
      if (!destination.trim()) {
        setError(t.errDest);
        return false;
      }
    }
    if (step === 1 && adults < 1) {
      setError(t.errAdults);
      return false;
    }
    if (step === 2 && !preferredDate) {
      setError(t.errDate);
      return false;
    }
    if (step === 3) {
      if (!customerName.trim()) {
        setError(t.errName);
        return false;
      }
      if (!customerPhone.trim()) {
        setError(t.errPhone);
        return false;
      }
      if (
        !customerEmail.trim() ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail.trim())
      ) {
        setError(t.errEmail);
        return false;
      }
    }
    setError('');
    return true;
  };

  const goNext = () => {
    if (!validateStep()) return;
    setStep((s) => Math.min(s + 1, steps.length - 1));
  };

  const goPrev = () => {
    setError('');
    setStep((s) => Math.max(s - 1, 0));
  };

  const handleSubmit = () => {
    const localeMap: Record<string, string> = {
      pt: 'pt-PT',
      en: 'en-GB',
      fr: 'fr-FR',
      es: 'es-ES',
      de: 'de-DE',
    };
    const record: ServiceRequestRecord = {
      reference: generateReference(mode),
      mode,
      createdAt: new Date().toLocaleDateString(localeMap[lang] ?? 'pt-PT', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      }),
      itemType,
      itemTitle,
      destination,
      departurePoint,
      preferredDate,
      flexibleDate,
      adults,
      children,
      selectedExtras,
      customDetails,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      customerEmail: customerEmail.trim(),
      customerCountry: customerCountry.trim(),
      notes: notes.trim(),
      status: 'Pendente de validação',
    };

    const nextList = [record, ...savedRequests].slice(0, 10);
    setSavedRequests(nextList);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextList));
    } catch {
      // Ignore storage quota issues
    }
    
    // 🔄 Fluxo de 10 Etapas
    if (mode === 'orcamento') {
      // Etapas 1-5: Orçamento criado
      setQuotationId(record.reference); // Ex: OR-2026-001
      setQuotationStatus('pending');     // Aguardando admin
      setSubmittedRecord(record);
    } else if (mode === 'reserva' && quotationStatus === 'approved') {
      // Etapas 6-10: Reserva após orçamento aprovado
      setSubmittedRecord(record);
      // Próximo: Pagamento (Etapa 7)
    }
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const copyReference = (ref: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(ref).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const buildWhatsappSummary = (rec: ServiceRequestRecord) => {
    const label = rec.mode === 'reserva' ? t.modeReservaShort : t.modeOrcamentoShort;
    const introByLang: Record<string, string> = {
      pt: 'Olá Famba Tours! Submeti um pedido no website:',
      en: 'Hello Famba Tours! I submitted a request on the website:',
      fr: 'Bonjour Famba Tours ! J’ai soumis une demande sur le site web :',
      es: '¡Hola Famba Tours! Envié una solicitud en el sitio web:',
      de: 'Hallo Famba Tours! Ich habe eine Anfrage über die Website gesendet:',
    };
    const text = [
      introByLang[lang] ?? introByLang.pt,
      `${t.refReserva.split(' ')[0]}: ${rec.reference}`,
      `${t.modeLabel}: ${label}`,
      `${t.serviceLabel}: ${rec.itemTitle}`,
      `${t.destinationLabel}: ${rec.destination}`,
      `${t.preferredDate}: ${rec.preferredDate}${rec.flexibleDate ? ` ${t.flexible}` : ''}`,
      `${t.participants}: ${rec.adults} ${t.adultWord}${rec.children ? `, ${rec.children} ${t.childWord}` : ''}`,
      `${c.nameLabel}: ${rec.customerName}`,
      `${c.phoneLabel}: ${rec.customerPhone}`,
    ].join('\n');
    return `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const minDate = new Date().toISOString().split('T')[0];

  return (
    <div className="bg-white pt-24 sm:pt-28 pb-16 sm:pb-24">
      <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8">
        {onNavigate && !submittedRecord && (
          <button
            type="button"
            onClick={() => onNavigate('inicio')}
            className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full border border-[#DCE5E1] text-[#132B27] text-sm font-medium hover:bg-white/50 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar
          </button>
        )}
        <header className="pb-8 sm:pb-10 border-b border-[#DCE5E1]">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#3E7F5B] mb-3">
            {t.eyebrow}
          </p>
          <h1 className="font-display text-[clamp(1.85rem,4vw,3.2rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[#132B27] break-words">
            {submittedRecord
              ? t.titleSubmitted
              : mode === 'reserva'
                ? t.titleReserva
                : t.titleOrcamento}
          </h1>
          {submittedRecord && (
            <p className="mt-3 text-sm sm:text-base text-[#4B5F5A] leading-relaxed max-w-2xl">
              {t.subtitleSubmitted}
            </p>
          )}
        </header>

        {submittedRecord ? (
          <section className="mt-8 sm:mt-10 space-y-8">
            <div className="p-5 sm:p-10 rounded-2xl border border-[#BBD4CE] bg-[#F6F8F7] space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#DCE5E1]">
                <div className="flex items-start gap-3 min-w-0">
                  <CheckCircle2 className="w-6 h-6 text-[#3E7F5B] shrink-0 mt-1" />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#3E7F5B]">
                      {submittedRecord.mode === 'reserva'
                        ? t.refReserva
                        : t.refOrcamento}
                    </p>
                    <p className="font-mono text-xl sm:text-3xl font-medium text-[#132B27] tabular-nums mt-0.5 break-all sm:break-normal">
                      {submittedRecord.reference}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyReference(submittedRecord.reference)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#CBD8D5] bg-white text-sm font-medium text-[#132B27] hover:bg-[#E8EEEB] transition-colors self-start sm:self-auto"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#3E7F5B]" />
                      {t.copied}
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      {t.copyRef}
                    </>
                  )}
                </button>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-sm">
                <div>
                  <dt className="text-[#4B5F5A]">{t.selectedService}</dt>
                  <dd className="font-semibold text-[#132B27] mt-0.5">
                    {submittedRecord.itemTitle}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#4B5F5A]">{t.statusLabel}</dt>
                  <dd className="font-semibold text-[#3E7F5B] mt-0.5">
                    {t.pendingStatus}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#4B5F5A]">{t.destDeparture}</dt>
                  <dd className="font-medium text-[#132B27] mt-0.5">
                    {submittedRecord.destination} · {submittedRecord.departurePoint}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#4B5F5A]">{t.preferredDate}</dt>
                  <dd className="font-mono text-[#132B27] tabular-nums mt-0.5">
                    {submittedRecord.preferredDate}
                    {submittedRecord.flexibleDate ? ` ${t.flexible}` : ''}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#4B5F5A]">{t.participants}</dt>
                  <dd className="font-medium text-[#132B27] mt-0.5">
                    {submittedRecord.adults} {t.adultWord}
                    {submittedRecord.children > 0
                      ? `, ${submittedRecord.children} ${t.childWord}`
                      : ''}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#4B5F5A]">{t.contactLabel}</dt>
                  <dd className="font-medium text-[#132B27] mt-0.5">
                    {submittedRecord.customerName} · {submittedRecord.customerPhone}
                  </dd>
                </div>
              </dl>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href={buildWhatsappSummary(submittedRecord)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#3E7F5B] text-white text-sm font-semibold hover:bg-[#316649] transition-colors"
                >
                  {t.sendWhatsapp}
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRecord(null);
                    setStep(0);
                  }}
                  className="px-6 py-3 rounded-full border border-[#C6D5D2] bg-white text-sm font-semibold text-[#132B27] hover:bg-[#E8EEEB] transition-colors"
                >
                  {t.newRequest}
                </button>
              </div>
            </div>
          </section>
        ) : (
          <div className="mt-8 space-y-8">
            {/* Fluxo de 10 Etapas - Novo Design */}
            <div className="space-y-3">
              {/* Status do Orçamento */}
              {mode === 'orcamento' && quotationStatus === null && (
                <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
                  <p className="text-sm text-blue-800">
                    <span className="font-semibold">📝 Etapa 1 de 10:</span> Solicitar Orçamento
                  </p>
                </div>
              )}
              
              {quotationStatus === 'pending' && (
                <div className="p-4 rounded-lg bg-yellow-50 border border-yellow-200">
                  <p className="text-sm text-yellow-800">
                    <span className="font-semibold">⏳ Orçamento Pendente:</span> #{quotationId}
                  </p>
                  <p className="text-xs text-yellow-700 mt-2">
                    A equipa está a rever seu pedido. Receberá uma notificação quando for aprovado.
                  </p>
                </div>
              )}
              
              {quotationStatus === 'approved' && (
                <div className="p-4 rounded-lg bg-green-50 border border-green-200">
                  <p className="text-sm text-green-800">
                    <span className="font-semibold">✅ Orçamento Aprovado:</span> #{quotationId}
                  </p>
                  <p className="text-xs text-green-700 mt-2">
                    Pode agora proceder com a reserva. Clique no botão abaixo.
                  </p>
                </div>
              )}

              {/* Botões de Ação - Lógica Linear */}
              <div className="flex flex-col sm:flex-row gap-3">
                {/* Botão 1: Solicitar Orçamento (sempre visível se não aprovado) */}
                {quotationStatus !== 'approved' && (
                  <button
                    type="button"
                    onClick={() => {
                      setMode('orcamento');
                      setStep(0);
                      setError('');
                    }}
                    className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-colors ${
                      mode === 'orcamento' && quotationStatus === null
                        ? 'bg-[#3E7F5B] text-white'
                        : 'bg-[#F6F8F7] text-[#4B5F5A] hover:bg-[#DCE5E1]'
                    }`}
                  >
                    📝 {t.titleOrcamento}
                  </button>
                )}

                {/* Botão 2: Efectuar Reserva (SÓ se orçamento aprovado) */}
                {quotationStatus === 'approved' && (
                  <button
                    type="button"
                    onClick={() => handleModeSwitch('reserva')}
                    className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-colors ${
                      mode === 'reserva'
                        ? 'bg-[#3E7F5B] text-white'
                        : 'bg-[#3E7F5B] text-white hover:bg-[#316649]'
                    }`}
                  >
                    ✅ {t.titleReserva}
                  </button>
                )}

                {/* Botão desativado se aguardando aprovação */}
                {quotationStatus === 'pending' && (
                  <button
                    type="button"
                    disabled
                    className="px-5 py-2.5 rounded-full text-sm font-semibold bg-gray-200 text-gray-500 cursor-not-allowed"
                  >
                    ⏳ Aguardando Aprovação...
                  </button>
                )}
              </div>
            </div>

            <ol
              className="grid grid-cols-5 gap-1.5 sm:gap-4 border-b border-[#DCE5E1] pb-5"
              aria-label={t.stepsAria}
            >
              {steps.map((s, idx) => {
                const isDone = idx < step;
                const isCurrent = idx === step;
                return (
                  <li key={s.num} className="min-w-0">
                    <button
                      type="button"
                      onClick={() => {
                        if (idx <= step) {
                          setError('');
                          setStep(idx);
                        }
                      }}
                      disabled={idx > step}
                      className="w-full text-left disabled:cursor-default"
                    >
                      <span
                        className={`block h-1 rounded-full mb-2.5 transition-colors ${
                          isCurrent
                            ? 'bg-[#3E7F5B]'
                            : isDone
                              ? 'bg-[#E7B34C]'
                              : 'bg-[#E3EBE9]'
                        }`}
                      />
                      <span
                        className={`block font-mono text-[11px] tabular-nums ${
                          isCurrent ? 'text-[#132B27] font-medium' : 'text-[#4B5F5A]'
                        }`}
                      >
                        {s.num}
                      </span>
                      <span
                        className={`hidden sm:block text-xs truncate mt-0.5 ${
                          isCurrent
                            ? 'font-semibold text-[#132B27]'
                            : 'text-[#4B5F5A]'
                        }`}
                      >
                        {s.label}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>

            <div className="p-4 sm:p-9 rounded-2xl border border-[#DCE5E1] bg-[#F6F8F7]/65 space-y-6">
              {step === 0 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="font-display text-2xl font-medium text-[#132B27]">
                      {t.step1Title}
                    </h2>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {(
                      [
                        ['pacote', t.tabPackages],
                        ['servico', t.tabServices],
                        ['personalizado', t.tabCustom],
                      ] as const
                    ).map(([typeKey, label]) => (
                      <button
                        key={typeKey}
                        type="button"
                        onClick={() => {
                          setItemType(typeKey);
                          if (typeKey === 'pacote') setItemTitle(packages[0].name);
                          else if (typeKey === 'servico')
                            setItemTitle(extraServices[0].title);
                          else setItemTitle(t.tabCustom);
                        }}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                          itemType === typeKey
                            ? 'bg-[#132B27] text-white'
                            : 'bg-white border border-[#DCE5E1] text-[#4B5F5A] hover:text-[#132B27]'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  {itemType === 'pacote' && (
                    <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                      {packages.map((pkg) => {
                        const selected = itemTitle === pkg.name;
                        return (
                          <button
                            key={pkg.id}
                            type="button"
                            onClick={() => setItemTitle(pkg.name)}
                            className={`text-left p-2.5 sm:p-4 rounded-xl border transition-colors ${
                              selected
                                ? 'border-[#3E7F5B] bg-white'
                                : 'border-[#DCE5E1] bg-white/70 hover:bg-white'
                            }`}
                          >
                            <p className="text-[11px] sm:text-xs font-mono text-[#3E7F5B]">
                              {pkg.index}.
                            </p>
                            <p className="text-xs sm:text-sm font-semibold text-[#132B27] mt-1 leading-snug break-words">
                              {pkg.name}
                            </p>
                            <p className="text-[11px] sm:text-xs text-[#4B5F5A] mt-1 line-clamp-2">
                              {pkg.subtitle}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {itemType === 'servico' && (
                    <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                      {extraServices.map((srv) => {
                        const selected = itemTitle === srv.title;
                        return (
                          <button
                            key={srv.index}
                            type="button"
                            onClick={() => setItemTitle(srv.title)}
                            className={`text-left p-2.5 sm:p-4 rounded-xl border transition-colors ${
                              selected
                                ? 'border-[#3E7F5B] bg-white'
                                : 'border-[#DCE5E1] bg-white/70 hover:bg-white'
                            }`}
                          >
                            <p className="text-[11px] sm:text-xs font-mono text-[#3E7F5B]">
                              {srv.index}.
                            </p>
                            <p className="text-xs sm:text-sm font-semibold text-[#132B27] mt-1 leading-snug break-words">
                              {srv.title}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {itemType === 'personalizado' && (
                    <div>
                      <label
                        htmlFor="custom-desc"
                        className="block text-sm font-medium text-[#132B27] mb-1.5"
                      >
                        {t.customDescLabel}
                      </label>
                      <textarea
                        id="custom-desc"
                        rows={3}
                        value={customDetails}
                        onChange={(e) => setCustomDetails(e.target.value)}
                        placeholder={t.customDescPlaceholder}
                        className="w-full px-4 py-3 rounded-xl border border-[#CBD8D5] bg-white text-sm focus:border-[#3E7F5B] focus:outline-none"
                      />
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div>
                      <label
                        htmlFor="booking-destination"
                        className="block text-sm font-medium text-[#132B27] mb-1.5"
                      >
                        {t.destinationLabel}
                      </label>
                      <select
                        id="booking-destination"
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-[#CBD8D5] bg-white text-sm focus:border-[#3E7F5B] focus:outline-none"
                      >
                        {destinations.map((d) => (
                          <option key={d.id} value={d.name}>
                            {d.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="booking-departure"
                        className="block text-sm font-medium text-[#132B27] mb-1.5"
                      >
                        {t.departureLabel}
                      </label>
                      <input
                        id="booking-departure"
                        type="text"
                        value={departurePoint}
                        onChange={(e) => setDeparturePoint(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-[#CBD8D5] bg-white text-sm focus:border-[#3E7F5B] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="font-display text-2xl font-medium text-[#132B27]">
                      {t.step2Title}
                    </h2>
                  </div>

                  <div className="divide-y divide-[#DCE5E1] bg-white rounded-xl border border-[#DCE5E1] px-5">
                    {[
                      {
                        label: t.adultsLabel,
                        value: adults,
                        set: setAdults,
                        min: 1,
                      },
                      {
                        label: t.childrenLabel,
                        value: children,
                        set: setChildren,
                        min: 0,
                      },
                    ].map((row) => (
                      <div
                        key={row.label}
                        className="py-5 flex items-center justify-between gap-4"
                      >
                        <p className="font-semibold text-[#132B27]">{row.label}</p>
                        <div className="flex items-center gap-4">
                          <button
                            type="button"
                            onClick={() => row.set((v) => Math.max(row.min, v - 1))}
                            aria-label={`${t.decrease} ${row.label}`}
                            className="w-10 h-10 rounded-full border border-[#CBD8D5] flex items-center justify-center hover:bg-[#F6F8F7] transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-6 text-center font-mono text-base font-medium tabular-nums">
                            {row.value}
                          </span>
                          <button
                            type="button"
                            onClick={() => row.set((v) => Math.min(30, v + 1))}
                            aria-label={`${t.increase} ${row.label}`}
                            className="w-10 h-10 rounded-full border border-[#CBD8D5] flex items-center justify-center hover:bg-[#F6F8F7] transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div>
                    <p className="text-sm font-medium text-[#132B27] mb-3">
                      {t.extrasTitle}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {extrasOptions.map((opt) => {
                        const checked = selectedExtras.includes(opt);
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => toggleExtra(opt)}
                            className={`flex items-center gap-3 text-left px-4 py-3 rounded-xl border text-sm transition-colors ${
                              checked
                                ? 'border-[#3E7F5B] bg-white text-[#132B27] font-medium'
                                : 'border-[#DCE5E1] bg-white/60 text-[#4B5F5A] hover:bg-white'
                            }`}
                          >
                            <span
                              className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                                checked
                                  ? 'bg-[#3E7F5B] border-[#3E7F5B] text-white'
                                  : 'border-[#B9C9C6]'
                              }`}
                            >
                              {checked && <Check className="w-3 h-3" />}
                            </span>
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="font-display text-2xl font-medium text-[#132B27]">
                      {t.step3Title}
                    </h2>
                    <p className="text-sm text-[#4B5F5A] mt-1">
                      {h.hoursLabel} {company.hours}
                    </p>
                  </div>

                  <div className="max-w-sm space-y-4">
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-sm font-medium text-[#132B27] mb-1.5"
                      >
                        {t.dateLabel}
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        min={minDate}
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-[#CBD8D5] bg-white text-sm font-mono tabular-nums focus:border-[#3E7F5B] focus:outline-none"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => setFlexibleDate((f) => !f)}
                      className="flex items-center gap-3 text-sm text-[#132B27]"
                    >
                      <span
                        className={`w-4 h-4 rounded border flex items-center justify-center ${
                          flexibleDate
                            ? 'bg-[#3E7F5B] border-[#3E7F5B] text-white'
                            : 'border-[#B9C9C6] bg-white'
                        }`}
                      >
                        {flexibleDate && <Check className="w-3 h-3" />}
                      </span>
                      <span>{t.flexibleLabel}</span>
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="font-display text-2xl font-medium text-[#132B27]">
                      {t.step4Title}
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="cust-name"
                        className="block text-sm font-medium text-[#132B27] mb-1.5"
                      >
                        {c.nameLabel}
                      </label>
                      <input
                        id="cust-name"
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-[#CBD8D5] bg-white text-sm focus:border-[#3E7F5B] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="cust-phone"
                        className="block text-sm font-medium text-[#132B27] mb-1.5"
                      >
                        {c.phoneLabel}
                      </label>
                      <input
                        id="cust-phone"
                        type="tel"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-[#CBD8D5] bg-white text-sm focus:border-[#3E7F5B] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="cust-email"
                        className="block text-sm font-medium text-[#132B27] mb-1.5"
                      >
                        {c.emailLabel}
                      </label>
                      <input
                        id="cust-email"
                        type="email"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-[#CBD8D5] bg-white text-sm focus:border-[#3E7F5B] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="cust-country"
                        className="block text-sm font-medium text-[#132B27] mb-1.5"
                      >
                        {t.countryLabel}
                      </label>
                      <input
                        id="cust-country"
                        type="text"
                        value={customerCountry}
                        onChange={(e) => setCustomerCountry(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-[#CBD8D5] bg-white text-sm focus:border-[#3E7F5B] focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="cust-notes"
                        className="block text-sm font-medium text-[#132B27] mb-1.5"
                      >
                        {t.notesLabel}
                      </label>
                      <textarea
                        id="cust-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-[#CBD8D5] bg-white text-sm focus:border-[#3E7F5B] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="font-display text-2xl font-medium text-[#132B27]">
                      {t.step5Title}
                    </h2>
                  </div>

                  <dl className="bg-white rounded-xl border border-[#DCE5E1] divide-y divide-[#E8EEEB] text-sm">
                    {[
                      [
                        t.modeLabel,
                        mode === 'reserva' ? t.titleReserva : t.titleOrcamento,
                      ],
                      [t.serviceLabel, itemTitle],
                      [t.destAndDeparture, `${destination} · ${departurePoint}`],
                      [
                        t.participants,
                        `${adults} ${t.adultWord}${children > 0 ? `, ${children} ${t.childWord}` : ''}`,
                      ],
                      [
                        t.preferredDate,
                        `${preferredDate}${flexibleDate ? ` ${t.flexible}` : ''}`,
                      ],
                      [
                        t.otherServices,
                        selectedExtras.length > 0
                          ? selectedExtras.join(' · ')
                          : t.noExtras,
                      ],
                      [
                        t.contactLabel,
                        `${customerName} · ${customerPhone} · ${customerEmail}`,
                      ],
                    ].map(([k, v]) => (
                      <div
                        key={k}
                        className="px-4 sm:px-5 py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
                      >
                        <dt className="sm:col-span-4 text-[#4B5F5A]">{k}</dt>
                        <dd className="sm:col-span-8 font-medium text-[#132B27] break-words min-w-0">
                          {v}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {error && (
                <p className="text-sm font-medium text-[#9A2C2C]" role="alert">
                  {error}
                </p>
              )}

              <div className="pt-4 border-t border-[#DCE5E1] flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={goPrev}
                  disabled={step === 0}
                  className="inline-flex items-center justify-center sm:justify-start gap-2 px-4 py-2.5 text-sm font-medium text-[#4B5F5A] hover:text-[#132B27] disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  {t.prev}
                </button>

                {step < steps.length - 1 ? (
                  <button
                    type="button"
                    onClick={goNext}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#3E7F5B] text-white text-sm font-semibold hover:bg-[#316649] transition-colors"
                  >
                    {t.next}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmit}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#3E7F5B] text-white text-sm font-semibold hover:bg-[#316649] transition-colors"
                  >
                    {mode === 'reserva' ? t.submitReserva : t.submitOrcamento}
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {savedRequests.length > 0 && (
          <section className="mt-16 pt-10 border-t border-[#DCE5E1]">
            <h2 className="font-display text-xl font-medium text-[#132B27] mb-4">
              {t.recentTitle}
            </h2>
            <div className="divide-y divide-[#E8EEEB] border-y border-[#E8EEEB]">
              {savedRequests.map((req) => (
                <div
                  key={req.reference}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm"
                >
                  <div>
                    <span className="font-mono font-medium text-[#3E7F5B] tabular-nums">
                      {req.reference}
                    </span>
                    <span className="mx-2 text-[#C4D3D0]" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-medium text-[#132B27]">
                      {req.itemTitle}
                    </span>
                    <p className="text-xs text-[#4B5F5A] mt-0.5 tabular-nums">
                      {req.mode === 'reserva'
                        ? t.modeReservaShort
                        : t.modeOrcamentoShort}{' '}
                      · {t.dateLabel} {req.preferredDate} · {req.adults}{' '}
                      {t.adultWord}
                    </p>
                  </div>
                  <span className="text-xs text-[#4B5F5A]">{t.pendingStatus}</span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
