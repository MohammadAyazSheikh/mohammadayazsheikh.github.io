import type { IconType } from 'react-icons';
import { FaApple, FaGlobe, FaGooglePlay } from 'react-icons/fa6';
import type { StoreLinks } from '../data/profile';

function StoreButton({ href, icon: Icon, small, big }: { href: string; icon: IconType; small: string; big: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="store-btn" aria-label={`${small} ${big}`}>
      <Icon className="text-2xl" />
      <span className="flex flex-col leading-none">
        <span className="text-[0.62rem] font-medium uppercase tracking-wide opacity-75">{small}</span>
        <span className="mt-1 font-display text-base font-semibold">{big}</span>
      </span>
    </a>
  );
}

export function StoreButtons({ links }: { links: StoreLinks }) {
  return (
    <div className="flex flex-wrap gap-3">
      {links.ios && <StoreButton href={links.ios} icon={FaApple} small="Download on the" big="App Store" />}
      {links.android && <StoreButton href={links.android} icon={FaGooglePlay} small="Get it on" big="Google Play" />}
      {links.web && <StoreButton href={links.web} icon={FaGlobe} small="Visit the" big="Website" />}
    </div>
  );
}
