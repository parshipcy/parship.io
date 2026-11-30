import { SpiralCta } from './SpiralCta';

export function ExpItem({ e, showDetails = false }) {
  return (
    <article className="exp rv">
      <div className="exp-main">
        {e.logo ? (
          <img className="exp-logo" src={e.logo} alt="" width={40} height={40} />
        ) : null}
        <div className="exp-body">
          <h3>{e.company}</h3>
          {e.program ? <p className="program">{e.program}</p> : null}
          <p className="role">{e.role}</p>
          {e.description ? <p className="desc">{e.description}</p> : null}
          {showDetails && e.url ? (
            <a
              className="exp-drop-link"
              href={e.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              View program
            </a>
          ) : null}
          {showDetails && e.highlights?.length ? (
            <ul className="exp-highlights">
              {e.highlights.map((item) => {
                if (typeof item === 'string') {
                  return <li key={item}>{item}</li>;
                }
                return (
                  <li key={item.href || item.text}>
                    {item.text ? `${item.text} ` : null}
                    {item.href ? (
                      <a
                        className="exp-hl-link"
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {item.linkLabel || 'Link'}
                      </a>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          ) : null}
        </div>
        <div className="meta">
          <div>{e.period}</div>
          <div>{e.location}</div>
        </div>
      </div>
    </article>
  );
}

export function ExperienceSection({ items, visible }) {
  const n = visible ?? items.length;
  const shown = items.slice(0, n);

  return (
    <section id="work" className="sec work-sec" aria-labelledby="h-work">
      <h2 id="h-work" className="rv">
        Experience
      </h2>
      <div>
        {shown.map((e) => (
          <ExpItem key={e.company + e.period} e={e} />
        ))}
      </div>
      <SpiralCta
        to="/experience"
        side="right"
        point="down"
        id="experience"
        lead="This is just a preview"
        action="see all info"
      />
    </section>
  );
}
