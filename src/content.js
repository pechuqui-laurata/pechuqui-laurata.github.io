// All site content comes from content/, prepared by scripts/build-content.mjs.
import data from './generated/content.json';

export const site = data.site;
export const stories = data.stories;
export const videos = data.videos;
export const photos = data.photos; // { documentary: [...], marketing: [...] }

export const CATEGORIES = [
  { id: 'documentary', label: 'Documentary' },
  { id: 'marketing', label: 'Marketing' },
];

// Turn a generated path into a URL that works under the GitHub Pages base path.
export function asset(path) {
  if (!path) return '';
  if (/^https?:\/\//.test(path)) return path;
  return import.meta.env.BASE_URL + path.replace(/^\//, '');
}

export function findProject(category, slug) {
  return (photos[category] || []).find((p) => p.slug === slug);
}

// "2026-10-15" -> "October 15, 2026". Anything else is shown as written.
export function formatDate(value) {
  if (!value) return '';
  const m = String(value).match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return value;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}
