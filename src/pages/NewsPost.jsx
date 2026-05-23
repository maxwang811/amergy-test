import { Link, useParams, Navigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { getPostBySlug, formatPostDate } from '../lib/news.js';

export default function NewsPost() {
  const { slug } = useParams();
  const post = getPostBySlug(slug);

  if (!post) {
    return <Navigate to="/news-list" replace />;
  }

  return (
    <main className="post-page">
      <article className="post">
        <header className="post-header">
          <div className="container">
            <div className="post-meta">
              <span className="post-category">// {post.category}</span>
              <span className="post-sep">·</span>
              <span className="post-date">{formatPostDate(post.date)}</span>
            </div>
            <h1>{post.title}</h1>
          </div>
        </header>

        {post.image && (
          <div className="post-thumb-wrap">
            <div className="container">
              <img className="post-thumb" src={post.image} alt={post.title} />
            </div>
          </div>
        )}

        <div className="container">
          <div className="post-content">
            <ReactMarkdown>{post.content}</ReactMarkdown>
          </div>

          <Link to="/news-list" className="back-link">
            <span aria-hidden="true">←</span> Back to news
          </Link>
        </div>
      </article>
    </main>
  );
}
