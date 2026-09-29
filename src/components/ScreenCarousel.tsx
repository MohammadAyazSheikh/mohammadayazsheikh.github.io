import { AnimatePresence, motion, useInView, useReducedMotion, type Variants } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { screenSrc } from '../data/profile';
import { PhoneFrame } from './PhoneFrame';

// iOS-style navigation push: the new screen slides in over the old one, which drifts left and dims
const push: Variants = {
  enter: (dir: number) => (dir > 0 ? { x: '100%', opacity: 1, zIndex: 2 } : { x: '-30%', opacity: 0.4, zIndex: 1 }),
  center: { x: 0, opacity: 1, zIndex: 2 },
  exit: (dir: number) => (dir > 0 ? { x: '-30%', opacity: 0.4, zIndex: 1 } : { x: '100%', opacity: 1, zIndex: 2 }),
};

type Props = { slug: string; count: number; name: string; className?: string; interval?: number };

/** Auto-cycling app screens inside a phone frame; swipeable, pauses on hover and when off-screen. */
export function ScreenCarousel({ slug, count, name, className = '', interval = 3400 }: Props) {
  const [[index, dir], setState] = useState<[number, number]>([0, 1]);
  const [hovered, setHovered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();

  const go = (to: number, direction: number) => setState([(to + count) % count, direction]);

  useEffect(() => {
    if (hovered || !inView || reduce) return;
    const t = setTimeout(() => go(index + 1, 1), interval);
    return () => clearTimeout(t);
  }, [index, hovered, inView, reduce, interval]);

  // Warm the cache for the next screen so the push never shows a blank frame
  useEffect(() => {
    const img = new Image();
    img.src = screenSrc(slug, ((index + 1) % count) + 1);
  }, [index, slug, count]);

  return (
    <div
      ref={ref}
      className="flex flex-col items-center gap-6"
      onPointerEnter={e => e.pointerType === 'mouse' && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      <PhoneFrame className={className}>
        <AnimatePresence initial={false} custom={dir}>
          <motion.img
            key={index}
            src={screenSrc(slug, index + 1)}
            alt={`${name} app — screen ${index + 1} of ${count}`}
            width={600}
            height={1300}
            decoding="async"
            draggable={false}
            custom={dir}
            variants={push}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.25}
            onDragEnd={(_, info) => {
              if (info.offset.x < -40) go(index + 1, 1);
              else if (info.offset.x > 40) go(index - 1, -1);
            }}
            className="cursor-grab active:cursor-grabbing"
          />
        </AnimatePresence>
      </PhoneFrame>
      <div className="flex items-center gap-2">
        {Array.from({ length: count }, (_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Show ${name} screen ${i + 1}`}
            aria-current={i === index}
            onClick={() => i !== index && go(i, i > index ? 1 : -1)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === index ? 'w-7 bg-fg' : 'w-1.5 bg-line-strong hover:bg-muted'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
