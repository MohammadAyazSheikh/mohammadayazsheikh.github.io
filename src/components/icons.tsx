import type { IconBaseProps } from 'react-icons';

/** Fiverr's "fi" mark — the Simple Icons version is a wordmark that's illegible at icon size. */
export function FiverrIcon({ size = '1em', title, ...rest }: IconBaseProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden={!title} {...rest}>
      {title && <title>{title}</title>}
      <text x="12" y="18" textAnchor="middle" fontSize="17" fontWeight="800" fontFamily="Inter Variable, Arial, sans-serif">
        fi
      </text>
    </svg>
  );
}
