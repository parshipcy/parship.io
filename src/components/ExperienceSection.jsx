import { SpiralCta } from './SpiralCta';

export function ExpItem({ e, showDetails = false }) {
  const kind = e.type || e.program;
  return (
    <article className="exp rv">
      <div className="exp-main">
        {e.logo ? (
          <img className="exp-logo" src={e.logo} alt="" width={32} height={32} />
        ) : null}
        <p className="exp-line">
          {e.type || e.role}
          {' – '}
          {e.company}
        </p>
        <div className="meta">{e.period}</div>
      </div>
      {showDetails ? (
        <div className="exp-detail">
          {e.program && e.program !== kind ? (
            <p className="program">{e.program}</p>
          ) : null}
          {e.description ? <p className="desc">{e.description}</p> : null}
          {e.url ? (
            <a
              className="exp-drop-link"
              href={e.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              View program
            </a>
          ) : null}
          {e.highlights?.length ? (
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
      ) : null}
    </article>
  );
}

export function ExperienceSection({ items }) {
  return (
    <section id="work" className="sec work-sec" aria-labelledby="h-work">
      <h2 id="h-work" className="rv">
        Experience
      </h2>
      <div>
        {items.map((e) => (
          <ExpItem key={e.company + e.period} e={e} />
        ))}
      </div>
      <SpiralCta
        to="/experience"
        side="right"
        point="down"
        id="experience"
        lead="This is just a preview"
        action="see all experience"
      />
    </section>
  );
}
