/**
 * Loads every Markdown file in `src/content/news/` at build time, parses its
 * YAML frontmatter, and exposes the results as sorted, indexed collections.
 *
 * Each post file must use this shape:
 *
 *   ---
 *   title: "My Post Title"
 *   date: 2024-05-30
 *   category: "BLOG POSTS"
 *   image: /images/news/cover.jpg     # optional
 *   excerpt: "Optional override for the list page"
 *   ---
 *
 *   Markdown body goes here.
 *
 * The filename is the slug: `2024-05-30-my-title.md` -> `2024-05-30-my-title`.
 * Posts are sorted newest-first by `date`.
 */
const modules = import.meta.glob('../content/news/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

function parseFrontmatter(raw) {
  const match = raw.match(/^---\s*\r?\n([\s\S]*?)\r?\n---\s*\r?\n?([\s\S]*)$/);
  if (!match) return { data: {}, body: raw };

  const data = {};
  const fm = match[1];
  for (const rawLine of fm.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    let value = line.slice(idx + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    data[key] = value;
  }
  return { data, body: match[2] };
}

function slugFromPath(path) {
  const file = path.split('/').pop() || '';
  return file.replace(/\.md$/i, '');
}

function buildExcerpt(body, override) {
  if (override) return override;
  const plain = body
    .replace(/!\[[^\]]*]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)]\([^)]+\)/g, '$1')
    .replace(/[#>*_`~]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return plain.length > 380 ? plain.slice(0, 380).trim() + '…' : plain;
}

export const allPosts = Object.entries(modules)
  .map(([path, raw]) => {
    const { data, body } = parseFrontmatter(raw);
    const slug = slugFromPath(path);
    return {
      slug,
      title: data.title || slug,
      date: data.date || '',
      category: data.category || 'BLOG POSTS',
      image: data.image || '',
      excerpt: buildExcerpt(body, data.excerpt),
      content: body,
    };
  })
  .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));

export const allCategories = Array.from(
  new Set(allPosts.map((p) => p.category).filter(Boolean))
);

export function getPostBySlug(slug) {
  return allPosts.find((p) => p.slug === slug) || null;
}

export function formatPostDate(date) {
  if (!date) return '';
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return String(date);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
