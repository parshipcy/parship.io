import { useRef } from 'react';
import { Link } from 'react-router-dom';
import resumePdf from '../assets/Parship_SWE.pdf';
import { Icon } from '../components/Icon';
import { Layout } from '../components/Layout';
import { CONFIG } from '../data/content';
import { usePageObservers } from '../hooks/usePageObservers';

export function ResumePage() {
  const mainRef = useRef(null);
  usePageObservers(mainRef);

  return (
    <Layout>
      <main className="wrap page page-spread resume-page" ref={mainRef}>
        <header className="page-head rv">
          <Link className="page-back" to="/" preventScrollReset>
            <Icon name="arrowLeft" />
            Back home
          </Link>
          <h1 className="page-title">Resume</h1>
        </header>
        <iframe
          className="resume-frame rv"
          src={resumePdf}
          title={`${CONFIG.name} resume`}
        />
      </main>
    </Layout>
  );
}
