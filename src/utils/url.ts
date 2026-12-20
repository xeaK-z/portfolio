// Builds a link that respects the site's base path (/portfolio).
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function url(path = ''): string {
  return `${base}/${path.replace(/^\//, '')}`;
}

// For image fields: leaves full URLs alone, prefixes local paths with the base path.
export function assetUrl(path: string): string {
  return /^https?:\/\//.test(path) ? path : url(path);
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function formatMonth(date: Date): string {
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', timeZone: 'UTC' });
}
