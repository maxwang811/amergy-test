import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { allPosts, allCategories } from '../lib/news.js';

function formatDate(d) {
  if (!d) return '';
  try {
    return new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  } catch {
    return String(d);
  }
}

function excerpt(s, n = 400) {
  const plain = s.replace(/[#>*_`~\-]/g, '').replace(/\s+/g, ' ').trim();
  return plain.length > n ? plain.slice(0, n) + '…' : plain;
}

export default function News() {
  const [cat, setCat] = useState('');

  const posts = useMemo(
    () => (cat ? allPosts.filter((p) => p.category === cat) : allPosts),
    [cat]
  );

  return (
    <div className="blog-list-page">
      <div className="main-img-part">
        <div className="main-img" style={{ backgroundImage: "url('/images/hero/projects_gallery.jpg')" }}>
          <div className="over" />
          <div className="container">
            <div className="row">
              <div className="main-text-part">
                <h1>News</h1>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="blog-news-list-content">
        <div className="container">
          <div className="row">
            <div className="col-md-3">
              <div className="cat-part">
                <div className={`cat-item ${cat === '' ? 'item-active' : ''}`}>
                  <a onClick={() => setCat('')} style={{ cursor: 'pointer' }}>All</a>
                </div>
                {allCategories.map((c) => (
                  <div key={c} className={`cat-item ${cat === c ? 'item-active' : ''}`}>
                    <a onClick={() => setCat(c)} style={{ cursor: 'pointer' }}>{c}</a>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-md-9">
              {posts.length === 0 && (
                <p style={{ padding: '40px 0', color: '#666' }}>
                  No posts yet. Add markdown files in <code>src/content/news/</code> to publish.
                </p>
              )}
              {posts.map((p) => (
                <div className="post" key={p.slug}>
                  <div className="post-title">{p.title}</div>
                  <div className="post-cat-time">
                    {p.category}, {formatDate(p.date)}
                  </div>
                  <div className="post-des">{excerpt(p.content)}</div>
                  <div className="read-more-part">
                    <Link to={`/news-list/${p.slug}`}>Continue Reading</Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
