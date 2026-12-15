import { site } from './content';

interface LogoProps {
  tone?: 'dark' | 'light';
}

export function Logo({ tone = 'dark' }: LogoProps) {
  return (
    <span
      className={`logo logo-${tone}`}
      role="img"
      aria-label={site.brand.fullName}
    >
      <span className="logo-prefix" aria-hidden="true">
        {site.brand.prefix}
      </span>
      <svg
        className="logo-ring"
        viewBox="0 0 58 58"
        aria-hidden="true"
      >
        <g fill="none" strokeWidth="9">
          {site.brand.loopSegments.map((segment, index) => (
            <circle
              key={segment.id}
              className="logo-ring-segment"
              cx="29"
              cy="29"
              r="22"
              stroke={segment.color}
              strokeDasharray="23.6 114.6"
              strokeDashoffset={segment.dashOffset}
              style={{ animationDelay: `${index * 110}ms` }}
            />
          ))}
        </g>
      </svg>
      <span className="logo-suffix" aria-hidden="true">
        {site.brand.suffix}
      </span>
    </span>
  );
}
