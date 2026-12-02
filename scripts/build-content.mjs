// Reads everything in content/ and prepares it for the website.
//
// - content/photos/<category>/<project>/  ->  resized photos + a manifest
// - content/images/                        ->  resized covers for stories and videos
// - content/resume.pdf                     ->  copied as is
// - content/*.json                         ->  checked, with readable error messages
//
// Output goes to public/generated/ (images) and src/generated/ (data).
// Both folders are rebuilt on every run and are not committed to git.

import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const CONTENT = path.join(ROOT, 'content');
const OUT_PUBLIC = path.join(ROOT, 'public', 'generated');
const OUT_DATA = path.join(ROOT, 'src', 'generated');

const CATEGORIES = ['documentary', 'marketing'];
const IMAGE_EXT = new Set(['.jpg', '.jpeg', '.png', '.webp', '.tif', '.tiff', '.avif']);
const FULL_SIZE = 2400; // long edge for the fullscreen view
const THUMB_SIZE = 1000; // long edge for grids and covers

const collator = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });
const byName = (a, b) => collator.compare(a, b);
const isImage = (f) => IMAGE_EXT.has(path.extname(f).toLowerCase()) && !f.startsWith('.');

// "03-border-town" -> "border-town"
const slugOf = (folder) =>
  folder.replace(/^\d+[\s._-]*/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || folder;

// "border-town" -> "Border Town"
const titleOf = (slug) => slug.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

async function exists(p) {
  try { await fs.access(p); return true; } catch { return false; }
}

async function readJson(file, fallback) {
  if (!(await exists(file))) return fallback;
  const text = await fs.readFile(file, 'utf8');
  try {
    return JSON.parse(text);
  } catch (err) {
    const rel = path.relative(ROOT, file);
    throw new Error(
      `\n\n  There is a formatting mistake in ${rel}.\n` +
      `  ${err.message}\n` +
      `  Common causes: a missing comma between items, a comma after the last item,\n` +
      `  or a missing quotation mark.\n`
    );
  }
}

// Resize only when the source is newer than the output (keeps rebuilds fast).
async function resize(src, dest, size, quality) {
  const [s, d] = await Promise.all([fs.stat(src), fs.stat(dest).catch(() => null)]);
  if (!d || d.mtimeMs < s.mtimeMs) {
    await fs.mkdir(path.dirname(dest), { recursive: true });
    await sharp(src)
      .rotate() // respect camera orientation
      .resize({ width: size, height: size, fit: 'inside', withoutEnlargement: true })
      .jpeg({ quality, mozjpeg: true })
      .toFile(dest);
  }
  const meta = await sharp(dest).metadata();
  return { width: meta.width, height: meta.height };
}

const jpgName = (file) => file.replace(/\.[^.]+$/, '') + '.jpg';

async function buildPhotos() {
  const result = {};
  for (const category of CATEGORIES) {
    const catDir = path.join(CONTENT, 'photos', category);
    result[category] = [];
    if (!(await exists(catDir))) continue;

    const folders = (await fs.readdir(catDir, { withFileTypes: true }))
      .filter((d) => d.isDirectory() && !d.name.startsWith('.'))
      .map((d) => d.name)
      .sort(byName);

    for (const folder of folders) {
      const dir = path.join(catDir, folder);
      const slug = slugOf(folder);
      const info = await readJson(path.join(dir, 'info.json'), {});
      const files = (await fs.readdir(dir)).filter(isImage).sort(byName);
      const coverFile = files.find((f) => /^cover\./i.test(f));
      const photoFiles = files.filter((f) => f !== coverFile);
      if (photoFiles.length === 0) {
        console.warn(`  ! Skipped ${category}/${folder}: no photos inside.`);
        continue;
      }

      const outRel = `generated/photos/${category}/${slug}`;
      const photos = [];
      for (const file of photoFiles) {
        const src = path.join(dir, file);
        const name = jpgName(file);
        const full = await resize(src, path.join(OUT_PUBLIC, 'photos', category, slug, 'full', name), FULL_SIZE, 82);
        await resize(src, path.join(OUT_PUBLIC, 'photos', category, slug, 'thumb', name), THUMB_SIZE, 78);
        photos.push({
          full: `${outRel}/full/${name}`,
          thumb: `${outRel}/thumb/${name}`,
          width: full.width,
          height: full.height,
        });
      }

      // Cover: cover.jpg if present, otherwise the first photo.
      let cover = photos[0].thumb;
      if (coverFile) {
        const name = 'cover-' + jpgName(coverFile);
        await resize(path.join(dir, coverFile), path.join(OUT_PUBLIC, 'photos', category, slug, name), 1400, 80);
        cover = `${outRel}/${name}`;
      }

      result[category].push({
        slug,
        category,
        title: info.title || titleOf(slug),
        description: info.description || '',
        place: info.place || '',
        year: info.year ? String(info.year) : '',
        cover,
        photos,
      });
      console.log(`  ✓ ${category}/${folder}: ${photos.length} photos`);
    }
  }
  return result;
}

async function buildCovers() {
  const dir = path.join(CONTENT, 'images');
  const map = {};
  if (!(await exists(dir))) return map;
  for (const file of (await fs.readdir(dir)).filter(isImage)) {
    const name = jpgName(file);
    await resize(path.join(dir, file), path.join(OUT_PUBLIC, 'images', name), 1400, 80);
    map[file] = `generated/images/${name}`;
  }
  return map;
}

function youtubeId(url) {
  const m = String(url || '').match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
  return m ? m[1] : null;
}

// "www.instagram.com/name" -> "https://www.instagram.com/name".
// Without the protocol, browsers treat the link as a page on this site.
function webUrl(value) {
  const v = String(value || '').trim();
  if (!v) return '';
  if (/^[a-z][a-z0-9+.-]*:/i.test(v) || v.startsWith('/') || v.startsWith('#')) return v;
  return 'https://' + v.replace(/^\/+/, '');
}

async function main() {
  console.log('Preparing content…');
  await fs.mkdir(OUT_PUBLIC, { recursive: true });
  await fs.mkdir(OUT_DATA, { recursive: true });

  const site = await readJson(path.join(CONTENT, 'site.json'), {});
  site.instagram = webUrl(site.instagram);
  site.linkedin = webUrl(site.linkedin);
  const covers = await buildCovers();
  const coverUrl = (name, where) => {
    if (!name) return '';
    if (/^https?:\/\//.test(name)) return name;
    if (!covers[name]) {
      console.warn(`  ! ${where}: cover "${name}" was not found in content/images/.`);
      return '';
    }
    return covers[name];
  };

  site.headshot = coverUrl(site.headshot, 'site.json headshot');

  const stories = (await readJson(path.join(CONTENT, 'stories.json'), []))
    .map((s, i) => ({ ...s, url: webUrl(s.url), cover: coverUrl(s.cover, `stories.json item ${i + 1}`) }))
    .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));

  const videos = (await readJson(path.join(CONTENT, 'videos.json'), [])).map((v, i) => {
    let cover = coverUrl(v.cover, `videos.json item ${i + 1}`);
    const yt = youtubeId(v.url);
    if (!cover && yt) cover = `https://img.youtube.com/vi/${yt}/maxresdefault.jpg`;
    return { ...v, url: webUrl(v.url), cover };
  });

  const photos = await buildPhotos();

  // Resume
  const resumeName = site.resume || 'resume.pdf';
  const resumeSrc = path.join(CONTENT, resumeName);
  let resume = '';
  if (await exists(resumeSrc)) {
    await fs.copyFile(resumeSrc, path.join(OUT_PUBLIC, path.basename(resumeName)));
    resume = `generated/${path.basename(resumeName)}`;
  } else {
    console.warn(`  ! No ${resumeName} in content/. The resume button is hidden until one is added.`);
  }

  const data = { site: { ...site, resume }, stories, videos, photos };
  await fs.writeFile(path.join(OUT_DATA, 'content.json'), JSON.stringify(data, null, 2));
  console.log('Content ready.\n');
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
