import { useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { Layout } from '../components/Layout';
import { getProjectBySlug } from '../data/content';
import { usePageObservers } from '../hooks/usePageObservers';
import { ErrorPage } from './ErrorPage';

export function ProjectPage() {
  const { slug } = useParams();
  const item = getProjectBySlug(slug);
  const mainRef = useRef(null);
  usePageObservers(mainRef);

  if (!item) {
    return <ErrorPage />;
  }

  return (
    <Layout>
      <main className="wrap page" ref={mainRef}>
        <header className="page-head rv">
          <Link className="page-back" to="/projects">
            <Icon name="arrowLeft" />
            All projects
          </Link>
          <h1 className="page-title">{item.title}</h1>
          <p className="proj-detail-meta">
            {[item.kind, item.period].filter(Boolean).join(' · ')}
          </p>
        </header>
        {item.image ? (
          <img className="proj-detail-img rv" src={item.image} alt="" />
        ) : null}
        {item.about ? <p className="proj-detail-about rv">{item.about}</p> : null}
        {item.highlights?.length ? (
          <ul className="exp-highlights proj-detail-list rv">
            {item.highlights.map((line, i) => (
              <li key={line}>
                {i === 0 ? (
                  <>
                    <span className="proj-tech-label">Technologies used:</span>
                    {` ${line}`}
                  </>
                ) : (
                  line
                )}
              </li>
            ))}
          </ul>
        ) : null}
        {item.url ? (
          <a
            className="proj-detail-gh rv"
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            View on GitHub
            <Icon name="arrowUpRight" />
          </a>
        ) : null}
      </main>
    </Layout>
  );
}
