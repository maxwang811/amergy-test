import { Link, useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { findPost } from '../lib/news.js';

export default function NewsPost() {
  const { slug } = useParams();
  const post = findPost(slug);

  if (!post) {
    return (
      <div className="container" style={{ padding: '160px 15px 60px' }}>
        <h2>Post not found</h2>
        <p><Link to="/news-list">← Back to news</Link></p>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '160px 15px 60px' }}>
      <h1>{post.title}</h1>
      <p style={{ color: '#888' }}>
        {post.category} · {new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
      </p>
      <article className="news-article">
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </article>
      <p style={{ marginTop: 40 }}><Link to="/news-list">← Back to news</Link></p>
    </div>
  );
}
