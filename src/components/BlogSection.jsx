import { Link } from 'react-router-dom';
import { Icon } from './Icon';
import { fmtDate } from '../utils/motion';

export function BlogPostRow({ post }) {
  return (
    <Link className="post rv" to={`/blog/${post.slug}`}>
      <div>
        <h3>{post.title}</h3>
        <p>{post.description}</p>
        <time dateTime={post.date}>
          <Icon name="cal" />
          {fmtDate(post.date)}
        </time>
      </div>
      <span className="read">
        Read more <Icon name="arrow" />
      </span>
    </Link>
  );
}

export function BlogSection({ items, visible }) {
  const n = visible ?? items.length;
  const shown = items.slice(0, n);

  if (!items.length) {
    return (
      <section id="blog" className="sec" aria-labelledby="h-blog">
        <h2 id="h-blog" className="rv">
          Blogs
        </h2>
        <p className="muted rv coming-soon">Coming soon</p>
      </section>
    );
  }

  return (
    <section id="blog" className="sec blog-sec" aria-labelledby="h-blog">
      <h2 id="h-blog" className="rv">
        Blogs
      </h2>
      <div>
        {shown.map((post) => (
          <BlogPostRow key={post.slug} post={post} />
        ))}
      </div>
      <Link className="blog-spiral-cta rv" to="/blog">
        <span className="blog-spiral-text">
          This is just a preview.
          <br />
          <span className="blog-spiral-em">read the rest</span>
        </span>
        <svg
          className="blog-spiral-svg"
          viewBox="0 0 260 130"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <marker
              id="blog-spiral-head"
              markerWidth="14"
              markerHeight="14"
              refX="11"
              refY="7"
              orient="auto"
              markerUnits="userSpaceOnUse"
            >
              <path
                d="M1.2 1.4 12.6 7 1.2 12.6Z"
                fill="currentColor"
              />
            </marker>
          </defs>
          <path
            className="blog-spiral-path"
            d="M258 78
               C 216 94 186 110 166 104
               C 148 98 154 82 172 84
               C 190 86 184 108 162 110
               C 132 112 98 96 70 64
               C 54 46 44 26 36 8"
            markerEnd="url(#blog-spiral-head)"
          />
        </svg>
      </Link>
    </section>
  );
}
