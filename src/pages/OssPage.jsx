import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { Layout } from '../components/Layout';
import { CONFIG } from '../data/content';
import { OSS_REPOS, ossItemUrl } from '../data/opensource';
import { usePageObservers } from '../hooks/usePageObservers';

export function OssPage() {
  const mainRef = useRef(null);
  usePageObservers(mainRef);

  useEffect(() => {
    document.title = `Open Source · ${CONFIG.name}`;
  }, []);

  return (
    <Layout>
      <main className="wrap page page-spread" ref={mainRef}>
        <header className="page-head rv">
          <Link className="page-back" to="/" preventScrollReset>
            <Icon name="arrowLeft" />
            Back home
          </Link>
          <h1 className="page-title">Open Source</h1>
          <p className="page-sub">
            The graph on the homepage is activity. This is the work I
            sent upstream.
          </p>
        </header>
        {OSS_REPOS.map((group) => (
          <section key={group.repo} className="oss-repo rv">
            <h2 className="oss-repo-title">
              <a
                className="oss-repo-link"
                href={group.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  className={
                    group.logoCrop ? 'oss-repo-logo oss-repo-logo-crop' : 'oss-repo-logo'
                  }
                  src={group.logo}
                  alt=""
                  width={40}
                  height={40}
                />
                <span className="oss-repo-name">{group.name}</span>
              </a>
              <a
                className="oss-repo-slug"
                href={`https://github.com/${group.repo}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {group.repo}
              </a>
            </h2>
            <table className="oss-pr-table">
              <thead>
                <tr>
                  <th>PR</th>
                  <th>Title</th>
                </tr>
              </thead>
              <tbody>
                {group.prs.map((item) => (
                  <tr key={`${item.kind || 'pr'}-${item.n}`}>
                    <td>
                      <a
                        className="oss-pr-num"
                        href={ossItemUrl(group.repo, item)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        #{item.n}
                      </a>
                    </td>
                    <td>{item.title}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        ))}
      </main>
    </Layout>
  );
}
