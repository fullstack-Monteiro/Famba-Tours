import {
  collection,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  where,
} from 'firebase/firestore';
import { EXTRA_SERVICES, PACKAGES } from '../data/fambaData';
import type {
  RecommendChoice,
  ReviewCriterionKey,
  ReviewServiceOption,
  ReviewServiceType,
  ReviewStats,
  ServiceReviewRecord,
} from '../types/famba';
import { db, handleFirestoreError, OperationType } from './firebase';

const REVIEWS_COLLECTION = 'reviews';

export const REVIEW_CRITERIA: {
  key: ReviewCriterionKey;
  num: string;
  shortLabel: string;
  question: string;
}[] = [
  {
    key: 'atendimento',
    num: '01',
    shortLabel: 'Atendimento',
    question: 'Como avalia o atendimento?',
  },
  {
    key: 'guia',
    num: '02',
    shortLabel: 'Guia',
    question: 'Como avalia o guia?',
  },
  {
    key: 'transporte',
    num: '03',
    shortLabel: 'Transporte',
    question: 'Como avalia o transporte?',
  },
  {
    key: 'actividade',
    num: '04',
    shortLabel: 'Actividade',
    question: 'Como avalia a actividade?',
  },
  {
    key: 'expectativas',
    num: '05',
    shortLabel: 'Expectativas',
    question: 'A experiência correspondeu às suas expectativas?',
  },
  {
    key: 'qualidadePreco',
    num: '06',
    shortLabel: 'Qualidade / Preço',
    question: 'Como avalia a relação qualidade/preço?',
  },
];

export const SCORE_LABELS: Record<number, string> = {
  1: 'Muito fraco',
  2: 'Fraco',
  3: 'Satisfatório',
  4: 'Muito bom',
  5: 'Excelente',
};

// Constants synchronized verbatim with firebase-blueprint.json & firestore.rules
const MAX_SERVICE_KEY = 100;
const MAX_SERVICE_NAME = 200;
const MAX_BOOKING_CODE = 24;
const MAX_CUSTOMER_NAME = 80;
const MAX_SERVICE_DATE = 16;
const MAX_IMPROVEMENT = 800;
const SERVICE_KEY_RE = /^[a-zA-Z0-9_-]+$/;
const BOOKING_CODE_RE = /^$|^[A-Z0-9-]+$/;
const ISO_DATE_RE = /^$|^\d{4}-\d{2}-\d{2}$/;

export function getServiceKey(index: string): string {
  return `servico-${index}`;
}

export function getPackageKey(id: string): string {
  return `pacote-${id}`;
}

export const ALL_REVIEW_SERVICE_OPTIONS: ReviewServiceOption[] = [
  ...PACKAGES.map((pkg) => ({
    serviceKey: getPackageKey(pkg.id),
    serviceType: 'pacote' as ReviewServiceType,
    serviceName: pkg.name,
  })),
  ...EXTRA_SERVICES.map((srv) => ({
    serviceKey: getServiceKey(srv.index),
    serviceType: 'servico' as ReviewServiceType,
    serviceName: srv.title,
  })),
  {
    serviceKey: 'outro-servico',
    serviceType: 'outro' as ReviewServiceType,
    serviceName: 'Outro serviço',
  },
];

export function findServiceOption(keyOrName?: string): ReviewServiceOption | undefined {
  if (!keyOrName) return undefined;
  const normalized = keyOrName.trim().toLowerCase();
  return ALL_REVIEW_SERVICE_OPTIONS.find(
    (opt) =>
      opt.serviceKey.toLowerCase() === normalized ||
      opt.serviceName.toLowerCase() === normalized
  );
}

export function formatScore(score: number): string {
  return score.toFixed(1).replace('.', ',');
}

function formatDateLabel(ms: number): string {
  if (!ms) return '';
  return new Date(ms).toLocaleDateString('pt-PT', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

function generateReviewDocId(): string {
  const random =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/-/g, '').slice(0, 12)
      : Math.random().toString(36).slice(2, 14);
  return `rev-${Date.now()}-${random}`;
}

function clampStar(val: unknown): number {
  const n = Math.round(Number(val));
  if (!Number.isFinite(n)) return 5;
  return Math.max(1, Math.min(5, n));
}

function mapDocToReview(id: string, data: Record<string, unknown>): ServiceReviewRecord {
  const rawRatings = (data.ratings ?? {}) as Record<string, unknown>;
  const ratings: Record<ReviewCriterionKey, number> = {
    atendimento: clampStar(rawRatings.atendimento),
    guia: clampStar(rawRatings.guia),
    transporte: clampStar(rawRatings.transporte),
    actividade: clampStar(rawRatings.actividade),
    expectativas: clampStar(rawRatings.expectativas),
    qualidadePreco: clampStar(rawRatings.qualidadePreco),
  };

  const createdRaw = data.createdAt;
  const createdAtMs =
    createdRaw instanceof Timestamp
      ? createdRaw.toMillis()
      : typeof createdRaw === 'number'
        ? createdRaw
        : Date.now();

  const rec = String(data.wouldRecommend ?? 'Sim');
  const wouldRecommend: RecommendChoice =
    rec === 'Não' || rec === 'Talvez' ? rec : 'Sim';

  const type = String(data.serviceType ?? 'servico');
  const serviceType: ReviewServiceType =
    type === 'pacote' || type === 'outro' ? type : 'servico';

  return {
    id,
    serviceKey: String(data.serviceKey ?? 'outro-servico'),
    serviceType,
    serviceName: String(data.serviceName ?? 'Serviço Famba Tours'),
    bookingCode: String(data.bookingCode ?? ''),
    customerName: String(data.customerName ?? 'Visitante'),
    serviceDate: String(data.serviceDate ?? ''),
    ratings,
    averageScore: Number(data.averageScore ?? 0),
    wouldRecommend,
    improvement: String(data.improvement ?? ''),
    createdAtMs,
    createdAtLabel: formatDateLabel(createdAtMs),
  };
}

export async function fetchAllReviews(): Promise<ServiceReviewRecord[]> {
  try {
    // Query matches firestore.rules allow list condition statically and stays bounded
    const q = query(
      collection(db, REVIEWS_COLLECTION),
      where('serviceType', 'in', ['servico', 'pacote', 'outro']),
      limit(200)
    );
    const snapshot = await getDocs(q);
    const items = snapshot.docs.map((snap) =>
      mapDocToReview(snap.id, snap.data() as Record<string, unknown>)
    );
    items.sort((a, b) => b.createdAtMs - a.createdAtMs);
    return items;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, REVIEWS_COLLECTION);
  }
}

export interface SubmitReviewInput {
  serviceKey: string;
  serviceType: ReviewServiceType;
  serviceName: string;
  bookingCode: string;
  customerName: string;
  serviceDate: string;
  ratings: Record<ReviewCriterionKey, number>;
  wouldRecommend: RecommendChoice;
  improvement: string;
}

export async function submitReview(
  input: SubmitReviewInput
): Promise<ServiceReviewRecord> {
  const safeServiceKey = input.serviceKey.trim().slice(0, MAX_SERVICE_KEY);
  if (!SERVICE_KEY_RE.test(safeServiceKey)) {
    throw new Error('Identificador de serviço inválido.');
  }

  const safeServiceName = input.serviceName.trim().slice(0, MAX_SERVICE_NAME);
  if (safeServiceName.length < 2) {
    throw new Error('Nome do serviço inválido.');
  }

  const rawCode = input.bookingCode
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9-]/g, '')
    .slice(0, MAX_BOOKING_CODE);
  const safeBookingCode = BOOKING_CODE_RE.test(rawCode) ? rawCode : '';

  const trimmedName = input.customerName.trim().slice(0, MAX_CUSTOMER_NAME);
  const safeCustomerName = trimmedName.length > 0 ? trimmedName : 'Visitante';

  const trimmedDate = input.serviceDate.trim().slice(0, MAX_SERVICE_DATE);
  const safeServiceDate = ISO_DATE_RE.test(trimmedDate) ? trimmedDate : '';

  const safeRatings: Record<ReviewCriterionKey, number> = {
    atendimento: clampStar(input.ratings.atendimento),
    guia: clampStar(input.ratings.guia),
    transporte: clampStar(input.ratings.transporte),
    actividade: clampStar(input.ratings.actividade),
    expectativas: clampStar(input.ratings.expectativas),
    qualidadePreco: clampStar(input.ratings.qualidadePreco),
  };

  const sum = REVIEW_CRITERIA.reduce((acc, c) => acc + safeRatings[c.key], 0);
  const averageScore = Math.round((sum / REVIEW_CRITERIA.length) * 10) / 10;
  const safeImprovement = input.improvement.trim().slice(0, MAX_IMPROVEMENT);

  const reviewId = generateReviewDocId();
  const payload = {
    serviceKey: safeServiceKey,
    serviceType: input.serviceType,
    serviceName: safeServiceName,
    bookingCode: safeBookingCode,
    customerName: safeCustomerName,
    serviceDate: safeServiceDate,
    ratings: safeRatings,
    averageScore,
    wouldRecommend: input.wouldRecommend,
    improvement: safeImprovement,
    createdAt: serverTimestamp(),
  };

  const docPath = `${REVIEWS_COLLECTION}/${reviewId}`;
  try {
    await setDoc(doc(db, REVIEWS_COLLECTION, reviewId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, docPath);
  }

  const now = Date.now();
  return {
    id: reviewId,
    serviceKey: safeServiceKey,
    serviceType: input.serviceType,
    serviceName: safeServiceName,
    bookingCode: safeBookingCode,
    customerName: safeCustomerName,
    serviceDate: safeServiceDate,
    ratings: safeRatings,
    averageScore,
    wouldRecommend: input.wouldRecommend,
    improvement: safeImprovement,
    createdAtMs: now,
    createdAtLabel: formatDateLabel(now),
  };
}

export function computeReviewStats(
  reviews: ServiceReviewRecord[],
  serviceKey: string
): ReviewStats {
  const matching = reviews.filter((r) => r.serviceKey === serviceKey);
  const count = matching.length;
  const emptyCriteria: Record<ReviewCriterionKey, number> = {
    atendimento: 0,
    guia: 0,
    transporte: 0,
    actividade: 0,
    expectativas: 0,
    qualidadePreco: 0,
  };

  if (count === 0) {
    return {
      count: 0,
      average: 0,
      recommendPercent: 0,
      criteriaAverages: emptyCriteria,
    };
  }

  const avgSum = matching.reduce((acc, r) => acc + r.averageScore, 0);
  const recommendYes = matching.filter((r) => r.wouldRecommend === 'Sim').length;

  for (const c of REVIEW_CRITERIA) {
    const cSum = matching.reduce((acc, r) => acc + r.ratings[c.key], 0);
    emptyCriteria[c.key] = Math.round((cSum / count) * 10) / 10;
  }

  return {
    count,
    average: Math.round((avgSum / count) * 10) / 10,
    recommendPercent: Math.round((recommendYes / count) * 100),
    criteriaAverages: emptyCriteria,
  };
}

export function buildReviewWhatsappText(review: ServiceReviewRecord): string {
  const lines = [
    'Olá Famba Tours! Deixei uma avaliação no website:',
    review.bookingCode ? `Código da reserva: ${review.bookingCode}` : null,
    `Serviço/Pacote: ${review.serviceName}`,
    review.serviceDate ? `Data: ${review.serviceDate}` : null,
    review.customerName ? `Cliente: ${review.customerName}` : null,
    '',
    ...REVIEW_CRITERIA.map(
      (c) => `${c.num}. ${c.question} ${review.ratings[c.key]}/5 ★`
    ),
    `07. Recomendaria a Famba Tours? ${review.wouldRecommend}`,
    review.improvement
      ? `08. Que aspecto devemos melhorar? ${review.improvement}`
      : '08. Que aspecto devemos melhorar? Sem observações adicionais.',
    '',
    `Média geral: ${formatScore(review.averageScore)}/5`,
  ];
  return lines.filter((line): line is string => line !== null).join('\n');
}
