export type PageId =
  | 'inicio'
  | 'sobre'
  | 'experiencias'
  | 'pacotes'
  | 'contactos'
  | 'reservar'
  | 'detalhe';

export type BookingMode = 'reserva' | 'orcamento';

export interface ExperienceItem {
  id: string;
  index: string;
  title: string;
  category: string;
  shortDescription: string;
  description: string;
  destinationId: string;
  destinationLabel: string;
  priceLabel: string;
  image: string;
  imageAlt: string;
  highlights: string[];
}

export interface DestinationItem {
  id: string;
  index: string;
  name: string;
  region: string;
  shortDescription: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface PackageItem {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  description: string;
  activities: string[];
  priceLabel: string;
  destinationIds: string[];
  image: string;
  imageAlt: string;
}

export interface TeamMember {
  name: string;
  role: string;
  responsibilities: string;
  initials: string;
}

export interface CulturalEvent {
  name: string;
  location: string;
  description: string;
}

export interface ExtraService {
  index: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface ServiceRequestRecord {
  reference: string;
  mode: BookingMode;
  createdAt: string;
  itemType: 'servico' | 'pacote' | 'personalizado';
  itemTitle: string;
  destination: string;
  departurePoint: string;
  preferredDate: string;
  flexibleDate: boolean;
  adults: number;
  children: number;
  selectedExtras: string[];
  customDetails: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  customerCountry: string;
  notes: string;
  status: 'Pendente de validação';
}

export type ReviewCriterionKey =
  | 'atendimento'
  | 'guia'
  | 'transporte'
  | 'actividade'
  | 'expectativas'
  | 'qualidadePreco';

export type RecommendChoice = 'Sim' | 'Talvez' | 'Não';

export type ReviewServiceType = 'servico' | 'pacote' | 'outro';

export interface ReviewServiceOption {
  serviceKey: string;
  serviceType: ReviewServiceType;
  serviceName: string;
}

export interface ServiceReviewRecord {
  id: string;
  serviceKey: string;
  serviceType: ReviewServiceType;
  serviceName: string;
  bookingCode: string;
  customerName: string;
  serviceDate: string;
  ratings: Record<ReviewCriterionKey, number>;
  averageScore: number;
  wouldRecommend: RecommendChoice;
  improvement: string;
  createdAtMs: number;
  createdAtLabel: string;
}

export interface ReviewStats {
  count: number;
  average: number;
  recommendPercent: number;
  criteriaAverages: Record<ReviewCriterionKey, number>;
}

export type DetailTarget = {
  type: 'experiencia' | 'pacote';
  id: string;
};

export interface BookingPrefill {
  mode: BookingMode;
  itemType?: 'servico' | 'pacote' | 'personalizado';
  itemTitle?: string;
  destination?: string;
}
