export type Locale = 'en' | 'zh';

const rawBase = import.meta.env.BASE_URL || '/';

/**
 * Resolves internal paths safely against Astro's BASE_URL while leaving
 * external URLs, mailto:, tel:, and hash fragments untouched.
 */
export function withBase(path: string): string {
  const clean = path.trim();
  if (!clean) return '';
  if (/^(https?:\/\/|mailto:|tel:|#)/i.test(clean)) return clean;
  if (/^[a-z][a-z\d+.-]*:/i.test(clean) || clean.startsWith('//')) return '';

  const normalizedBase = rawBase.replace(/\/$/, '');
  const normalizedPath = clean.replace(/^\/+/, '');
  return normalizedPath ? `${normalizedBase}/${normalizedPath}` : `${normalizedBase}/`;
}

export function isExternalHref(href: string): boolean {
  return /^https?:\/\//i.test(href.trim());
}

/**
 * Maps any internal path between English (`/`, `/notes/...`) and Chinese (`/zh/`, `/zh/notes/...`).
 */
export function switchLocalePath(pathname: string, targetLocale: Locale): string {
  const basePrefix = rawBase.replace(/\/$/, '');
  let relative = pathname;
  if (basePrefix && relative.startsWith(basePrefix)) {
    relative = relative.slice(basePrefix.length) || '/';
  }
  if (!relative.startsWith('/')) {
    relative = `/${relative}`;
  }

  // Strip leading /zh or /zh/
  const stripped = relative.replace(/^\/zh(?=\/|$)/, '') || '/';

  if (targetLocale === 'zh') {
    const zhPath = stripped === '/' ? '/zh/' : `/zh${stripped}`;
    return withBase(zhPath);
  }
  return withBase(stripped);
}

export function localePrefix(locale: Locale): string {
  return locale === 'zh' ? '/zh' : '';
}

export function formatDate(date: Date, locale: Locale): string {
  if (locale === 'zh') {
    const y = date.getUTCFullYear();
    const m = String(date.getUTCMonth() + 1).padStart(2, '0');
    const d = String(date.getUTCDate()).padStart(2, '0');
    return `${y}.${m}.${d}`;
  }
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    timeZone: 'UTC',
  }).format(date);
}

export function formatYearMonth(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  return `${y}.${m}`;
}

/**
 * Estimates reading time for mixed English words and CJK characters.
 */
export function estimateReadingMinutes(markdownBody: string): number {
  const stripped = markdownBody
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/\$\$[\s\S]*?\$\$/g, ' ')
    .replace(/[#>*_`~\[\]()!-]/g, ' ');
  const cjkChars = (stripped.match(/[\u4e00-\u9fff]/g) || []).length;
  const latinWords = stripped
    .replace(/[\u4e00-\u9fff]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const minutes = cjkChars / 380 + latinWords / 210;
  return Math.max(1, Math.round(minutes));
}
