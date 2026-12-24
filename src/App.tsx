import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { BookingFlowPage } from './components/BookingFlowPage';
import {
  DetailPage,
  ExperiencesPage,
  PackagesPage,
} from './components/CatalogPages';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { AboutPage, ContactsPage } from './components/InstitutionalPages';
import { ReviewModal } from './components/ReviewModal';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { COMPANY } from './data/fambaData';
import { UI } from './data/translations';
import { findServiceOption } from './lib/reviews';
import type {
  BookingPrefill,
  DetailTarget,
  PageId,
  ReviewServiceOption,
} from './types/famba';

function AppShell() {
  const { lang } = useLanguage();
  const [page, setPage] = useState<PageId>('inicio');
  const [previousPage, setPreviousPage] = useState<PageId>('experiencias');
  const [detailTarget, setDetailTarget] = useState<DetailTarget>({
    type: 'experiencia',
    id: 'city-tour-interpretativo',
  });
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill | undefined>(
    undefined
  );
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

  const navigate = (nextPage: PageId) => {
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
          : page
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
        activePage={page === 'detalhe' ? previousPage : page}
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

        {page === 'reservar' && <BookingFlowPage prefill={bookingPrefill} />}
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

export default function App() {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <AppShell />
      </LanguageProvider>
    </ErrorBoundary>
  );
}
