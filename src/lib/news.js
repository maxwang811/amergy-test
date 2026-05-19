// Simple frontmatter parser — avoids the gray-matter Buffer-in-browser issue.
// Supports: `---\nkey: value\n...\n---\n<body>`
function parseFrontmatter(raw) {
  const m = raw.match(/^---\s*\n([\s\S]*?)\n---\s*\n?([\s\S]*)$/);
  if (!m) return { data: {}, content: raw };
  const data = {};
  for (const line of m[1].split('\n')) {
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const k = line.slice(0, idx).trim();
    let v = line.slice(idx + 1).trim();
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
      v = v.slice(1, -1);
    }
    data[k] = v;
  }
  return { data, content: m[2] };
}

const files = import.meta.glob('../content/news/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
});

function slugFromPath(path) {
  return path.split('/').pop().replace(/\.md$/, '');
}

export const allPosts = Object.entries(files)
  .map(([path, raw]) => {
    const { data, content } = parseFrontmatter(raw);
    return {
      slug: data.slug || slugFromPath(path),
      title: data.title || 'Untitled',
      date: data.date || '',
      category: data.category || 'Uncategorized',
      content,
    };
  })
  .sort((a, b) => (a.date < b.date ? 1 : -1));

export const allCategories = [...new Set(allPosts.map((p) => p.category))];

export function findPost(slug) {
  return allPosts.find((p) => p.slug === slug);
}
