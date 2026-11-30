import { CONFIG } from '../data/content';
import { SocialLink } from './SocialLinks';

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="foot-soc">
          {CONFIG.socials.map((s) => (
            <SocialLink key={s.id} social={s} />
          ))}
        </div>
        <p className="copy-line">made with love by parship</p>
      </div>
    </footer>
  );
}
