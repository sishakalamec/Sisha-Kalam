import { COMMISSIONS, type Commission, type CommissionTypology } from '../data/commissions';

export type CommissionFilter = 'All' | CommissionTypology;

export interface InquiryFormValues {
  fullName: string;
  contact: string;
  service: string;
  location: string;
  message: string;
}

export interface InquiryValidationErrors {
  fullName?: string;
  contact?: string;
  service?: string;
  message?: string;
}

/** Filters the master commission list by typology. */
export function filterCommissions(
  list: readonly Commission[],
  filter: CommissionFilter,
): Commission[] {
  if (filter === 'All') {
    return [...list];
  }
  return list.filter((item) => item.typology === filter);
}

/** Finds a single case study commission by its route slug. */
export function findCommissionBySlug(
  list: readonly Commission[],
  slug: string,
): Commission | undefined {
  return list.find((item) => item.slug === slug);
}

/** Computes circular previous and next case studies for seamless monograph traversal. */
export function getAdjacentCommissions(
  list: readonly Commission[],
  currentSlug: string,
): { previous: Commission | undefined; next: Commission | undefined } {
  const index = list.findIndex((item) => item.slug === currentSlug);
  if (index === -1 || list.length === 0) {
    return { previous: undefined, next: undefined };
  }
  const previous = list[(index - 1 + list.length) % list.length];
  const next = list[(index + 1) % list.length];
  return { previous, next };
}

/** Returns featured home-page commissions sorted by featuredRank ascending. */
export function getFeaturedCommissions(list: readonly Commission[] = COMMISSIONS): Commission[] {
  return list
    .filter((item) => typeof item.featuredRank === 'number')
    .sort((a, b) => (a.featuredRank ?? 99) - (b.featuredRank ?? 99));
}

/** Maps a normalized scroll progress value [0, 1] to the synced archive slide index. */
export function getSyncedArchiveIndex(progress: number, totalSlides: number): number {
  if (totalSlides <= 1) {
    return 0;
  }
  const clamped = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0));
  const index = Math.floor(clamped * totalSlides);
  return Math.min(totalSlides - 1, Math.max(0, index));
}

/** Validates consultation inquiry inputs without silently substituting empty values. */
export function validateInquiryForm(values: InquiryFormValues): InquiryValidationErrors {
  const errors: InquiryValidationErrors = {};
  const trimmedName = values.fullName.trim();
  const trimmedContact = values.contact.trim();
  const trimmedService = values.service.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneDigits = trimmedContact.replace(/[^0-9]/g, '');
  const looksLikeEmail = emailPattern.test(trimmedContact);
  const looksLikePhone = phoneDigits.length >= 7 && phoneDigits.length <= 15;
  if (!looksLikeEmail && !looksLikePhone) {
    errors.contact = 'Enter a valid email address or phone number.';
  }

  if (!trimmedService) {
    errors.service = 'Please select an engineering service.';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Please share a brief project summary (at least 10 characters).';
  }

  return errors;
}

/** Generates a clean human-readable inquiry reference code. */
export function formatInquiryReference(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const timeSuffix = String(date.getMinutes()).padStart(2, '0') + String(date.getSeconds()).padStart(2, '0');
  return `SK-${year}${month}${day}-${timeSuffix}`;
}
