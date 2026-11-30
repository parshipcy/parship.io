import { Link } from 'react-router-dom';
import { saveHomeScroll } from '../utils/homeScroll';

export function SpiralCta({
  to,
  href,
  side = 'left',
  point = 'up',
  id,
  lead,
  action,
}) {
  const markerId = `spiral-head-${id || side}`;
  const className = `spiral-cta spiral-cta--${side} spiral-cta--${point} rv`;
  const body = (
    <>
      <span className="spiral-cta-text">
        {lead}
        <br />
        <span className="spiral-cta-em">{action}</span>
      </span>
      <svg
        className="spiral-cta-svg"
        viewBox="0 0 260 130"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <marker
            id={markerId}
            markerWidth="14"
            markerHeight="14"
            refX="11"
            refY="7"
            orient="auto"
            markerUnits="userSpaceOnUse"
          >
            <path d="M1.2 1.4 12.6 7 1.2 12.6Z" fill="currentColor" />
          </marker>
        </defs>
        <path
          className="spiral-cta-path"
          d="M258 78
             C 216 94 186 110 166 104
             C 148 98 154 82 172 84
             C 190 86 184 108 162 110
             C 132 112 98 96 70 64
             C 54 46 44 26 36 8"
          markerEnd={`url(#${markerId})`}
        />
      </svg>
    </>
  );

  if (href) {
    const external = !href.startsWith('mailto:');
    return (
      <a
        className={className}
        href={href}
        {...(external
          ? { target: '_blank', rel: 'noopener noreferrer' }
          : {})}
      >
        {body}
      </a>
    );
  }

  return (
    <Link
      className={className}
      to={to}
      preventScrollReset
      onClick={() => saveHomeScroll()}
    >
      {body}
    </Link>
  );
}
