import { FaArrowUp } from 'react-icons/fa6';
import { profile } from '../data/profile';

export function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="container-page flex flex-col items-center justify-between gap-4 text-sm text-muted sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with React, Motion &amp; Tailwind.
        </p>
        <a href="#top" className="inline-flex items-center gap-2 hover:text-accent">
          Back to top <FaArrowUp className="text-xs" />
        </a>
      </div>
    </footer>
  );
}
