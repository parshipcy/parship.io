import { Icon } from './Icon';
import { SpiralCta } from './SpiralCta';

export function ProjectItem({ item, showDetails = false }) {
  return (
    <article className="exp proj rv">
      <div className="exp-main">
        <div className="exp-body">
          <h3>
            {item.title}
            {item.url ? (
              <a
                className="proj-gh"
                href={item.url}
                aria-label={`${item.title} on GitHub`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="github" />
              </a>
            ) : null}
          </h3>
          {item.description ? <p className="desc">{item.description}</p> : null}
          {showDetails && item.highlights?.length ? (
            <ul className="exp-highlights">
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
        </div>
        <div className="meta">
          {item.period ? <div>{item.period}</div> : null}
          {item.kind ? <div>{item.kind}</div> : null}
        </div>
      </div>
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
      <div className="proj-list">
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
