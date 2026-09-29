import type { ReactNode } from 'react';

/** CSS phone mockup; the screen area is exactly 600:1300, matching /projects/* screenshots. */
export function PhoneFrame({ className = '', children }: { className?: string; children: ReactNode }) {
  return (
    <div className={`phone-wrap ${className}`}>
      <div className="phone">
        <div className="phone-screen">
          {children}
          <div className="phone-island" />
          <div className="phone-glare" />
        </div>
      </div>
    </div>
  );
}
