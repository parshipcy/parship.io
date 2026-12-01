import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { usePageObservers } from '../hooks/usePageObservers';

export function ErrorPage() {
  const mainRef = useRef(null);
  usePageObservers(mainRef);

  return (
    <Layout>
      <main
        className="wrap page error-page"
        ref={mainRef}
        aria-labelledby="error-code"
      >
        <div className="error-stage rv in">
          <p className="error-glitch" id="error-code">
            <span className="error-glitch-shift error-glitch-shift--a" aria-hidden="true">
              404
            </span>
            <span className="error-glitch-shift error-glitch-shift--b" aria-hidden="true">
              404
            </span>
            <span className="error-glitch-text">404</span>
          </p>
          <p className="error-lead">This path isn&apos;t on the map.</p>
          <Link className="btn error-home" to="/">
            Back home
          </Link>
        </div>
      </main>
    </Layout>
  );
}
