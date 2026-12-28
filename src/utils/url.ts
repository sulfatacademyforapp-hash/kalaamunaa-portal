import { CartItem, CheckoutClassType, Course, Currency } from '../types';

export const DEFAULT_WHATSAPP_NUMBER = '6282311776535';

/**
 * Validates that a dynamic URL uses http: or https: scheme (prevents javascript: / data: injection).
 */
export function isSafeHttpUrl(rawUrl: string): boolean {
  if (!rawUrl || typeof rawUrl !== 'string') return false;
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/')) return !trimmed.startsWith('//');
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function getSafeHref(rawUrl: string): string | undefined {
  return isSafeHttpUrl(rawUrl) ? rawUrl.trim() : undefined;
}

/**
 * Resolves a displayable image URL safely (supports local paths, HTTPS URLs,
 * raster data URLs for uploaded images, and Google Drive share links).
 */
export function resolveDisplayImageUrl(rawUrl: string): string {
  if (!rawUrl || typeof rawUrl !== 'string') return '';
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';

  // Allow safe raster image data URLs only (block SVG data URLs)
  if (/^data:image\/(jpeg|jpg|png|webp);base64,/i.test(trimmed)) {
    return trimmed;
  }

  // Convert Google Drive sharing links into direct thumbnail image URLs
  const driveId = extractGoogleDriveId(trimmed);
  if (driveId) {
    return `https://drive.google.com/thumbnail?id=${driveId}&sz=w1600`;
  }

  return isSafeHttpUrl(trimmed) ? trimmed : '';
}

/**
 * Extracts a YouTube video ID from common YouTube URL formats or a bare 11-char ID.
 */
export function extractYouTubeId(rawUrl: string): string | null {
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, '').toLowerCase();

    if (host === 'youtu.be') {
      const id = parsed.pathname.slice(1).split('/')[0];
      return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }

    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      const vParam = parsed.searchParams.get('v');
      if (vParam && /^[a-zA-Z0-9_-]{11}$/.test(vParam)) return vParam;

      const match = parsed.pathname.match(/\/(embed|shorts|live)\/([a-zA-Z0-9_-]{11})/);
      if (match && match[2]) return match[2];
    }
  } catch {
    return null;
  }
  return null;
}

export function getYouTubeEmbedUrl(rawUrl: string): string | null {
  const id = extractYouTubeId(rawUrl);
  if (!id) return null;
  return `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1`;
}

/**
 * Extracts a Google Drive file ID from common sharing/preview/open URL formats.
 */
export function extractGoogleDriveId(rawUrl: string): string | null {
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, '').toLowerCase();
    if (host !== 'drive.google.com') return null;

    const fileMatch = parsed.pathname.match(/\/file\/(?:u\/\d+\/)?d\/([a-zA-Z0-9_-]{10,})/);
    if (fileMatch && fileMatch[1]) return fileMatch[1];

    const idParam = parsed.searchParams.get('id');
    if (idParam && /^[a-zA-Z0-9_-]{10,}$/.test(idParam)) return idParam;
  } catch {
    return null;
  }
  return null;
}

export function getGoogleDriveEmbedUrl(rawUrl: string): string | null {
  const id = extractGoogleDriveId(rawUrl);
  if (!id) return null;
  return `https://drive.google.com/file/d/${id}/preview`;
}

/**
 * Resolves either a Google Drive video link or a YouTube video link into a safe iframe embed URL.
 */
export function getVideoEmbedUrl(rawUrl: string): string | null {
  return getGoogleDriveEmbedUrl(rawUrl) || getYouTubeEmbedUrl(rawUrl);
}

export function getYouTubeThumbnailUrl(rawUrl: string): string | null {
  const id = extractYouTubeId(rawUrl);
  if (!id) return null;
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

export function formatPrice(amount: number, currency: Currency): string {
  const safeAmount = Number.isFinite(amount) ? amount : 0;
  if (currency === 'USD') {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: safeAmount % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2,
    }).format(safeAmount);
  }
  return `Rp ${new Intl.NumberFormat('id-ID', {
    maximumFractionDigits: 0,
  }).format(Math.round(safeAmount))}`;
}

export function formatTotalsByCurrency(totals: { IDR: number; USD: number }): string {
  const parts: string[] = [];
  if (totals.IDR > 0) parts.push(formatPrice(totals.IDR, 'IDR'));
  if (totals.USD > 0) parts.push(formatPrice(totals.USD, 'USD'));
  if (parts.length === 0) return formatPrice(0, 'IDR');
  return parts.join(' + ');
}

export function computeCartTotals(
  items: CartItem[],
  courses: Course[]
): { IDR: number; USD: number } {
  return items.reduce(
    (acc, item) => {
      const course = courses.find((c) => c.id === item.courseId);
      if (!course || item.quantity <= 0) return acc;
      const cur: Currency = course.currency === 'USD' ? 'USD' : 'IDR';
      acc[cur] += course.price * item.quantity;
      return acc;
    },
    { IDR: 0, USD: 0 }
  );
}

export function buildWhatsAppCheckoutMessage(
  items: CartItem[],
  courses: Course[],
  classType: CheckoutClassType = 'id'
): string {
  const isInternational = classType === 'international';
  const resolved = items
    .map((item) => {
      const course = courses.find((c) => c.id === item.courseId);
      if (!course || item.quantity <= 0) return null;
      const cur: Currency = course.currency === 'USD' ? 'USD' : 'IDR';
      const labelName = isInternational
        ? course.titleEn || course.titleId
        : course.titleId || course.titleEn;
      return {
        course,
        labelName,
        quantity: item.quantity,
        currency: cur,
        unitPrice: course.price,
      };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  if (resolved.length === 0) return '';

  const totals = computeCartTotals(items, courses);
  const parts = resolved.map((entry) => {
    const qtyPrefix = entry.quantity > 1 ? `(${entry.quantity}x) ` : '';
    return `${qtyPrefix}${entry.labelName} x ${formatPrice(entry.unitPrice, entry.currency)}`;
  });

  if (isInternational) {
    return `Assalamualaikum Yaa Mudarris, I would like to purchase the course package (International Class): ${parts.join(', ')} *Total : ${formatTotalsByCurrency(totals)}*`;
  }

  return `Assalamualaikum Yaa Mudarris, saya ingin membeli paket kursus ${parts.join(', ')} *Total : ${formatTotalsByCurrency(totals)}*`;
}

export function normalizeWhatsAppNumber(num: string): string {
  const digits = (num || DEFAULT_WHATSAPP_NUMBER).replace(/\D/g, '');
  if (!digits) return DEFAULT_WHATSAPP_NUMBER;
  if (digits.startsWith('0')) return `62${digits.slice(1)}`;
  return digits;
}

export function buildWhatsAppCheckoutUrl(
  items: CartItem[],
  courses: Course[],
  whatsappNumber = DEFAULT_WHATSAPP_NUMBER,
  classType: CheckoutClassType = 'id'
): string {
  const phone = normalizeWhatsAppNumber(whatsappNumber);
  const message = buildWhatsAppCheckoutMessage(items, courses, classType);
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function generateId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}
