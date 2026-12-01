import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { Layout } from '../components/Layout';
import { ProjectItem } from '../components/ProjectSection';
import { PROJECTS } from '../data/content';
import { usePageObservers } from '../hooks/usePageObservers';

export function ProjectsPage() {
  const mainRef = useRef(null);
  usePageObservers(mainRef);

  return (
    <Layout>
      <main className="wrap page page-spread" ref={mainRef}>
        <header className="page-head rv">
          <Link className="page-back" to="/" preventScrollReset>
            <Icon name="arrowLeft" />
            Back home
          </Link>
          <h1 className="page-title">Projects</h1>
        </header>
        <div className="proj-list">
          {PROJECTS.map((item) => (
            <ProjectItem key={item.title} item={item} showDetails />
          ))}
        </div>
      </main>
    </Layout>
  );
}
