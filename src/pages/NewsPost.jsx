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
      <div className="container">
        <article className="post card">
          <div className="post-meta">
            <span className="post-category">{post.category}</span>
            <span className="post-date">{formatPostDate(post.date)}</span>
          </div>
          <h1>{post.title}</h1>
          {post.image && (
            <img className="post-thumb" src={post.image} alt={post.title} />
          )}
          <div className="post-content">
            <ReactMarkdown>{post.content}</ReactMarkdown>
          </div>
          <Link to="/news-list" className="back-link">
            ← Back to News
          </Link>
        </article>
      </div>
    </main>
  );
}
