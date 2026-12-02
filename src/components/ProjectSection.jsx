import { Link } from 'react-router-dom';
import { projectSlug } from '../data/content';
import { SpiralCta } from './SpiralCta';

export function ProjectItem({ item }) {
  return (
    <article className="proj-card rv">
      <Link className="proj-card-link" to={`/project/${projectSlug(item)}`}>
        {item.image ? (
          <img className="proj-card-img" src={item.image} alt="" />
        ) : null}
        <div className="proj-card-copy">
          <h3>{item.title}</h3>
          {item.description ? <p className="desc">{item.description}</p> : null}
        </div>
      </Link>
    </article>
  );
}

export function ProjectSection({ items, visible }) {
  const n = visible ?? items.length;
  const shown = items.slice(0, n);

  return (
    <section id="projects" className="sec project-sec" aria-labelledby="h-projects">
      <h2 id="h-projects" className="rv">
        Projects
      </h2>
      <div className="proj-scroller">
        {shown.map((item) => (
          <ProjectItem key={item.title} item={item} />
        ))}
      </div>
      <SpiralCta
        to="/projects"
        side="right"
        point="down"
        id="projects"
        lead="This is just a preview"
        action="see all projects"
      />
    </section>
  );
}
