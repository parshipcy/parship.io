function Cell({ cell }) {
  if (cell == null) return null;
  if (typeof cell === 'string' || typeof cell === 'number') return cell;
  if (cell.href) {
    return (
      <a href={cell.href} target="_blank" rel="noopener noreferrer">
        {cell.text}
      </a>
    );
  }
  return cell.text ?? null;
}

function ListItem({ item }) {
  if (typeof item === 'string') return <li>{item}</li>;
  if (item.html) {
    return <li dangerouslySetInnerHTML={{ __html: item.html }} />;
  }
  if (item.href && !item.lead) {
    return (
      <li>
        <a href={item.href} target="_blank" rel="noopener noreferrer">
          {item.text}
        </a>
      </li>
    );
  }
  return (
    <li>
      {item.lead ? <strong>{item.lead}</strong> : null}
      {item.lead && item.text ? ' ' : null}
      {item.text}
      {item.href ? (
        <>
          {' '}
          <a href={item.href} target="_blank" rel="noopener noreferrer">
            {item.linkLabel || item.href}
          </a>
        </>
      ) : null}
    </li>
  );
}

function Block({ block }) {
  switch (block.type) {
    case 'meta':
      return (
        <div className="blog-meta rv">
          {block.rows.map((row) => (
            <p key={row.label}>
              <strong>{row.label}:</strong>{' '}
              {row.href ? (
                <a href={row.href} target="_blank" rel="noopener noreferrer">
                  {row.text}
                </a>
              ) : null}
              {row.text && !row.href && !row.links ? row.text : null}
              {row.links?.map((link, i) => (
                <span key={link.href || link.text}>
                  {i > 0 ? ' and ' : null}
                  {link.href ? (
                    <a href={link.href} target="_blank" rel="noopener noreferrer">
                      {link.text}
                    </a>
                  ) : (
                    link.text
                  )}
                </span>
              ))}
            </p>
          ))}
        </div>
      );
    case 'h2':
      return <h2 className="blog-h blog-h2 rv">{block.text}</h2>;
    case 'h3':
      return <h3 className="blog-h rv">{block.text}</h3>;
    case 'p':
      if (block.html) {
        return (
          <p
            className="blog-p rv"
            dangerouslySetInnerHTML={{ __html: block.html }}
          />
        );
      }
      return <p className="blog-p rv">{block.text}</p>;
    case 'ol':
      return (
        <ol className="blog-list rv">
          {block.items.map((item, i) => (
            <ListItem key={i} item={item} />
          ))}
        </ol>
      );
    case 'ul':
      return (
        <ul className="blog-list rv">
          {block.items.map((item, i) => (
            <ListItem key={i} item={item} />
          ))}
        </ul>
      );
    case 'table':
      return (
        <div className="blog-table-wrap rv">
          <table className="blog-table">
            <thead>
              <tr>
                {block.headers.map((header) => (
                  <th key={header}>{header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td key={j}>
                      <Cell cell={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'note':
      return (
        <aside className="blog-note rv" role="note">
          <p>{block.text}</p>
        </aside>
      );
    case 'cta':
      return (
        <p className="blog-cta rv">
          <a
            className="btn btn-link"
            href={block.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {block.text}
          </a>
        </p>
      );
    default:
      return null;
  }
}

export function BlogContent({ blocks }) {
  return (
    <article className="blog-article">
      {blocks.map((block, i) => (
        <Block key={i} block={block} />
      ))}
    </article>
  );
}
