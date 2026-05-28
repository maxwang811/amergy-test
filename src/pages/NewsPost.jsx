import { useEffect, useLayoutEffect, useRef } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { getPostBySlug, formatPostDate } from '../lib/news.js';
import { useScrollReveal } from '../lib/scroll/useScrollReveal.js';
import { useSplitWords } from '../lib/scroll/useSplitWords.js';
import { useTypewriter } from '../lib/scroll/useTypewriter.js';
import { useScramble } from '../lib/scroll/useScramble.js';
import { useImageParallax } from '../lib/scroll/useImageParallax.js';
import { useMagnetic } from '../lib/scroll/useMagnetic.js';
import { gsap, prefersReducedMotion } from '../lib/scroll/gsap.js';
import { mergeRefs } from '../lib/scroll/mergeRefs.js';

/**
 * Article reading progress strip overlaid below the global progress bar.
 * Scoped to the article element so it tracks "how far through this post" the
 * reader is rather than "how far down the document".
 */
function ReadingProgress({ articleRef }) {
  const fillRef = useRef(null);

  useEffect(() => {
    const fill = fillRef.current;
    const article = articleRef.current;
    if (!fill || !article || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.to(fill, {
        scaleX: 1,
        ease: 'none',
        transformOrigin: '0% 50%',
        scrollTrigger: {
          trigger: article,
          start: 'top center',
          end: 'bottom bottom',
          scrub: 0.15,
        },
      });
    });
    return () => ctx.revert();
  }, [articleRef]);

  return (
    <div className="reading-progress" aria-hidden="true">
      <div className="reading-progress__fill" ref={fillRef} />
    </div>
  );
}

/**
 * Stagger-reveals top-level <p>/<li>/<h2>/<h3> blocks inside the markdown
 * output. We tag them with `.fx-item` synchronously via useLayoutEffect so
 * the subsequent useScrollReveal hook sees the tagged children before it
 * registers its ScrollTrigger.
 */
function useTagMarkdownItems(ref) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const targets = el.querySelectorAll('p, h2, h3, ul, ol, blockquote');
    targets.forEach((n) => n.classList.add('fx-item'));
  }, [ref]);
}

export default function NewsPost() {
  const { slug } = useParams();
  const post = getPostBySlug(slug);

  const articleRef = useRef(null);
  const titleSplit = useSplitWords();
  const titleReveal = useScrollReveal({ variant: 'splitMask', delay: 0.05 });
  const categoryRef = useTypewriter({ speed: 22 });
  const dateRef = useScramble({ duration: 0.8, delay: 0.2 });
  const heroImgRef = useScrollReveal({ variant: 'clipReveal', delay: 0.1 });
  const heroParallaxRef = useImageParallax({ strength: 8, inner: false });
  const contentRef = useRef(null);
  const contentReveal = useScrollReveal({ variant: 'risingTide', stagger: 0.08, distance: 60 });
  const backRef = useMagnetic({ strength: 0.3, radius: 100 });

  useTagMarkdownItems(contentRef);

  if (!post) {
    return <Navigate to="/news-list" replace />;
  }

  return (
    <main className="post-page" ref={articleRef}>
      <ReadingProgress articleRef={articleRef} />

      <article className="post">
        <header className="post-header">
          <div className="container">
            <div className="post-meta">
              <span className="post-category" ref={categoryRef}>// {post.category}</span>
              <span className="post-sep">·</span>
              <span className="post-date" ref={dateRef}>{formatPostDate(post.date)}</span>
            </div>
            <h1 ref={mergeRefs(titleSplit, titleReveal)}>{post.title}</h1>
          </div>
        </header>

        {post.image && (
          <div className="post-thumb-wrap">
            <div className="container">
              <div className="post-thumb-clip" ref={heroParallaxRef}>
                <img className="post-thumb" src={post.image} alt={post.title} ref={heroImgRef} />
              </div>
            </div>
          </div>
        )}

        <div className="container">
          <div className="post-content reveal" ref={mergeRefs(contentRef, contentReveal)}>
            <ReactMarkdown>{post.content}</ReactMarkdown>
          </div>

          <Link to="/news-list" className="back-link" ref={backRef}>
            <span aria-hidden="true">←</span> Back to news
          </Link>
        </div>
      </article>
    </main>
  );
}
