import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { AboutPage, ContactsPage } from './components/InstitutionalPages';
import { ExperiencesPage, PackagesPage, DetailPage } from './components/CatalogPages';
import { BookingFlowPage } from './components/BookingFlowPage';
import { ReviewModal } from './components/ReviewModal';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { COMPANY } from './data/fambaData';
import { UI } from './data/translations';
import { findServiceOption } from './lib/reviews';
import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import type {
  BookingPrefill,
  DetailTarget,
  ReviewServiceOption,
} from './types/famba';

// ===== LAYOUTS =====

function PublicLayout() {
  const { lang } = useLanguage();
  const [page, setPage] = useState<'inicio' | 'experiencias' | 'pacotes' | 'sobre' | 'contactos' | 'reservar' | 'detalhe'>('inicio');
  const [previousPage, setPreviousPage] = useState<'experiencias' | 'pacotes'>('experiencias');
  const [detailTarget, setDetailTarget] = useState<DetailTarget>({
    type: 'experiencia',
    id: 'city-tour-interpretativo',
  });
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill | undefined>(undefined);
  const [reviewModal, setReviewModal] = useState<{
    open: boolean;
    service: ReviewServiceOption | null;
    code: string;
  }>({
    open: false,
    service: null,
    code: '',
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('pagina') === 'avaliar' || params.get('avaliar') === '1') {
      const matched = findServiceOption(params.get('servico') ?? undefined) ?? null;
      setReviewModal({
        open: true,
        service: matched,
        code: params.get('codigo') ?? '',
      });
    }
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [page, detailTarget]);

  const navigate = (nextPage: 'inicio' | 'experiencias' | 'pacotes' | 'sobre' | 'contactos' | 'reservar') => {
    if (nextPage === 'reservar') {
      setBookingPrefill(undefined);
    }
    setPage(nextPage);
  };

  const openDetail = (target: DetailTarget) => {
    setPreviousPage(
      page === 'detalhe'
        ? previousPage
        : page === 'inicio'
          ? target.type === 'pacote'
            ? 'pacotes'
            : 'experiencias'
          : (page as 'experiencias' | 'pacotes')
    );
    setDetailTarget(target);
    setPage('detalhe');
  };

  const startBooking = (prefill: BookingPrefill) => {
    setBookingPrefill(prefill);
    setPage('reservar');
  };

  const openReviewModal = (service?: ReviewServiceOption) => {
    setReviewModal({
      open: true,
      service: service ?? null,
      code: '',
    });
  };

  const closeReviewModal = () => {
    setReviewModal((prev) => ({ ...prev, open: false }));
  };

  const whatsappUrl = `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
    UI[lang].home.whatsappFloatGreeting
  )}`;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#132B27]">
      <Header
        activePage={page === 'detalhe' ? previousPage : (page as any)}
        onNavigate={navigate}
        hasOverlayHero={page === 'inicio'}
      />

      <main className="flex-1">
        {page === 'inicio' && (
          <HomePage
            onNavigate={navigate}
            onOpenDetail={openDetail}
            onStartBooking={startBooking}
            onWriteReview={openReviewModal}
          />
        )}

        {page === 'sobre' && (
          <AboutPage onNavigate={navigate} onStartBooking={startBooking} />
        )}

        {page === 'experiencias' && (
          <ExperiencesPage
            onNavigate={navigate}
            onOpenDetail={openDetail}
            onStartBooking={startBooking}
            onWriteReview={openReviewModal}
          />
        )}

        {page === 'pacotes' && (
          <PackagesPage
            onNavigate={navigate}
            onOpenDetail={openDetail}
            onStartBooking={startBooking}
            onWriteReview={openReviewModal}
          />
        )}

        {page === 'detalhe' && (
          <DetailPage
            target={detailTarget}
            onBack={() => setPage(previousPage)}
            onStartBooking={startBooking}
            onWriteReview={openReviewModal}
          />
        )}

        {page === 'contactos' && <ContactsPage onNavigate={navigate} />}

        {page === 'reservar' && <BookingFlowPage prefill={bookingPrefill} onNavigate={navigate} />}
      </main>

      <Footer
        onNavigate={navigate}
        onOpenReview={() => openReviewModal()}
      />

      <ReviewModal
        open={reviewModal.open}
        service={reviewModal.service}
        prefillCode={reviewModal.code}
        onClose={closeReviewModal}
      />

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={UI[lang].home.whatsappAria}
        className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#3E7F5B] text-white flex items-center justify-center shadow-lg hover:bg-[#316649] transition-colors"
      >
        <MessageCircle className="w-5 h-5" />
      </a>
    </div>
  );
}

// ===== MAIN APP =====

export default function App() {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <BrowserRouter>
          <Routes>
            {/* ===== WEBSITE PÚBLICO ===== */}
            <Route path="/" element={<PublicLayout />} />
            <Route path="/experiencias" element={<PublicLayout />} />
            <Route path="/pacotes" element={<PublicLayout />} />
            <Route path="/sobre" element={<PublicLayout />} />
            <Route path="/contactos" element={<PublicLayout />} />
            <Route path="/reservar" element={<PublicLayout />} />
            <Route path="/detalhe/:tipo/:id" element={<PublicLayout />} />

            {/* ===== FALLBACK ===== */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </LanguageProvider>
    </ErrorBoundary>
  );
}
