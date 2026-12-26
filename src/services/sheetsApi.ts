import { AppDatabase, Course, StudentProgressRecord } from '../types';
import { DEFAULT_APPS_SCRIPT_URL, INITIAL_SEED_DATA } from '../data/seed';
import { isSafeHttpUrl } from '../utils/url';

const LOCAL_STORAGE_KEY = 'kalaamunaa_database_v1';
const SCRIPT_URL_KEY = 'kalaamunaa_apps_script_url_v1';

export function getSavedAppsScriptUrl(): string {
  try {
    return localStorage.getItem(SCRIPT_URL_KEY) || DEFAULT_APPS_SCRIPT_URL;
  } catch {
    return DEFAULT_APPS_SCRIPT_URL;
  }
}

export function setSavedAppsScriptUrl(url: string): void {
  try {
    if (url.trim()) {
      localStorage.setItem(SCRIPT_URL_KEY, url.trim());
    } else {
      localStorage.removeItem(SCRIPT_URL_KEY);
    }
  } catch {
    // ignore storage quota errors
  }
}

function normalizeCourse(raw: Record<string, unknown>): Course {
  const hasSingle = raw.currency === 'USD' || raw.currency === 'IDR';
  const currency = hasSingle
    ? (raw.currency as 'IDR' | 'USD')
    : raw.instructionLang === 'en'
    ? 'USD'
    : 'IDR';
  const price =
    typeof raw.price === 'number' && Number.isFinite(raw.price)
      ? raw.price
      : Number(raw.price) ||
        (currency === 'USD' ? Number(raw.priceUSD) || 0 : Number(raw.priceIDR) || 0);
  return {
    id: String(raw.id || ''),
    code: String(raw.code || ''),
    titleId: String(raw.titleId || ''),
    titleEn: String(raw.titleEn || ''),
    arabicTitle: String(raw.arabicTitle || ''),
    mudarrisName: String(raw.mudarrisName || ''),
    instructionLang:
      raw.instructionLang === 'en' || raw.instructionLang === 'both'
        ? raw.instructionLang
        : 'id',
    levelId: String(raw.levelId || ''),
    levelEn: String(raw.levelEn || ''),
    currency,
    price,
    descriptionId: String(raw.descriptionId || ''),
    descriptionEn: String(raw.descriptionEn || ''),
    outcomesId: Array.isArray(raw.outcomesId) ? raw.outcomesId.map(String) : [],
    outcomesEn: Array.isArray(raw.outcomesEn) ? raw.outcomesEn.map(String) : [],
    coverImage: String(raw.coverImage || ''),
    evaluationUrl: String(raw.evaluationUrl || ''),
    certificateUrl: String(raw.certificateUrl || ''),
    isActive: raw.isActive !== false && String(raw.isActive) !== 'false',
    createdAt: String(raw.createdAt || new Date().toISOString()),
  };
}

export function loadLocalDatabase(): AppDatabase {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return structuredClone(INITIAL_SEED_DATA);
    const parsed = JSON.parse(raw) as Partial<AppDatabase>;
    const savedUrl = getSavedAppsScriptUrl();
    return {
      settings: {
        ...INITIAL_SEED_DATA.settings,
        ...(parsed.settings || {}),
        appsScriptUrl: savedUrl || parsed.settings?.appsScriptUrl || DEFAULT_APPS_SCRIPT_URL,
      },
      sampleVideos: Array.isArray(parsed.sampleVideos)
        ? parsed.sampleVideos
        : INITIAL_SEED_DATA.sampleVideos,
      courses: Array.isArray(parsed.courses)
        ? parsed.courses.map((c) => normalizeCourse(c as unknown as Record<string, unknown>))
        : INITIAL_SEED_DATA.courses,
      lessons: Array.isArray(parsed.lessons) ? parsed.lessons : INITIAL_SEED_DATA.lessons,
      students: Array.isArray(parsed.students) ? parsed.students : INITIAL_SEED_DATA.students,
      progress: Array.isArray(parsed.progress) ? parsed.progress : INITIAL_SEED_DATA.progress,
      testimonials: Array.isArray(parsed.testimonials)
        ? parsed.testimonials
        : INITIAL_SEED_DATA.testimonials,
      lastSyncedAt: parsed.lastSyncedAt,
    };
  } catch {
    return structuredClone(INITIAL_SEED_DATA);
  }
}

export function saveLocalDatabase(db: AppDatabase): void {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(db));
  } catch {
    // ignore storage quota errors
  }
}

export function resetLocalDatabase(): AppDatabase {
  const fresh = structuredClone(INITIAL_SEED_DATA);
  fresh.settings.appsScriptUrl = getSavedAppsScriptUrl();
  saveLocalDatabase(fresh);
  return fresh;
}

function validateScriptUrl(url: string): string {
  const trimmed = url.trim();
  if (!isSafeHttpUrl(trimmed)) {
    throw new Error('Invalid Google Apps Script URL.');
  }
  const parsed = new URL(trimmed);
  const host = parsed.hostname.toLowerCase();
  if (host !== 'script.google.com' && host !== 'script.googleusercontent.com') {
    throw new Error('URL must be a Google Apps Script Web App URL (script.google.com).');
  }
  return trimmed;
}

/**
 * Fetches the full database JSON from a deployed Google Apps Script Web App.
 */
export async function pullFromGoogleSheets(
  scriptUrl: string,
  options?: { preserveIfEmpty?: boolean }
): Promise<AppDatabase> {
  const cleanUrl = validateScriptUrl(scriptUrl);
  const response = await fetch(`${cleanUrl}?action=getAll&t=${Date.now()}`, {
    method: 'GET',
    redirect: 'follow',
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const data = await response.json();
  if (!data || data.ok === false) {
    throw new Error(data?.error || 'Invalid response from Google Sheets.');
  }

  const payload = (data.data || {}) as Partial<AppDatabase>;
  const remoteCourses = Array.isArray(payload.courses)
    ? payload.courses.map((c) => normalizeCourse(c as unknown as Record<string, unknown>))
    : [];
  const remoteSamples = Array.isArray(payload.sampleVideos) ? payload.sampleVideos : [];
  const remoteLessons = Array.isArray(payload.lessons) ? payload.lessons : [];
  const remoteStudents = Array.isArray(payload.students) ? payload.students : [];
  const remoteProgress = Array.isArray(payload.progress) ? payload.progress : [];
  const remoteTestimonials = Array.isArray(payload.testimonials) ? payload.testimonials : [];
  const hasRemoteSettings =
    payload.settings && Object.keys(payload.settings).length > 0;

  const isSheetCompletelyEmpty =
    !hasRemoteSettings &&
    remoteCourses.length === 0 &&
    remoteSamples.length === 0 &&
    remoteLessons.length === 0 &&
    remoteStudents.length === 0 &&
    remoteTestimonials.length === 0;

  if (options?.preserveIfEmpty && isSheetCompletelyEmpty) {
    const current = loadLocalDatabase();
    return {
      ...current,
      settings: {
        ...current.settings,
        appsScriptUrl: cleanUrl,
      },
    };
  }

  const merged: AppDatabase = {
    settings: {
      ...INITIAL_SEED_DATA.settings,
      ...(payload.settings || {}),
      appsScriptUrl: cleanUrl,
    },
    sampleVideos: remoteSamples,
    courses: remoteCourses,
    lessons: remoteLessons,
    students: remoteStudents,
    progress: remoteProgress,
    testimonials: remoteTestimonials,
    lastSyncedAt: new Date().toISOString(),
  };

  setSavedAppsScriptUrl(cleanUrl);
  saveLocalDatabase(merged);
  return merged;
}

/**
 * Pushes the entire database snapshot to Google Sheets (uses text/plain to avoid CORS preflight failures on Apps Script).
 */
export async function pushToGoogleSheets(
  scriptUrl: string,
  db: AppDatabase
): Promise<string> {
  const cleanUrl = validateScriptUrl(scriptUrl);
  const response = await fetch(cleanUrl, {
    method: 'POST',
    redirect: 'follow',
    headers: {
      'Content-Type': 'text/plain;charset=utf-8',
    },
    body: JSON.stringify({
      action: 'saveAll',
      data: {
        settings: { ...db.settings, appsScriptUrl: cleanUrl },
        sampleVideos: db.sampleVideos,
        courses: db.courses,
        lessons: db.lessons,
        students: db.students,
        progress: db.progress,
        testimonials: db.testimonials,
      },
    }),
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const result = await response.json();
  if (!result || result.ok === false) {
    throw new Error(result?.error || 'Failed to save data to Google Sheets.');
  }

  setSavedAppsScriptUrl(cleanUrl);
  return new Date().toISOString();
}

/**
 * Syncs a single student progress record back to Google Sheets when connected.
 */
export async function pushProgressToGoogleSheets(
  scriptUrl: string,
  record: StudentProgressRecord
): Promise<void> {
  if (!scriptUrl) return;
  try {
    const cleanUrl = validateScriptUrl(scriptUrl);
    await fetch(cleanUrl, {
      method: 'POST',
      redirect: 'follow',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify({
        action: 'saveProgress',
        progress: record,
      }),
    });
  } catch {
    // Offline fallback stays safely persisted in localStorage
  }
}
