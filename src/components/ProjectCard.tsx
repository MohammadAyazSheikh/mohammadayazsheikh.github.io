import { motion, useMotionValue, useSpring } from 'motion/react';
import type { CSSProperties, PointerEvent } from 'react';
import { FaCircleCheck } from 'react-icons/fa6';
import { iconSrc, type Project } from '../data/profile';
import { Reveal } from './Reveal';
import { ScreenCarousel } from './ScreenCarousel';
import { StoreButtons } from './StoreButtons';

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const flip = index % 2 === 1;

  // 3D tilt of the phone towards the pointer (mouse only)
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 150, damping: 18 });
  const rotateY = useSpring(ry, { stiffness: 150, damping: 18 });
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 16);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 12);
  };
  const resetTilt = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <Reveal>
      <article
        className="card relative overflow-hidden px-5 py-10 sm:p-10 lg:p-14"
        style={{ '--brand': project.brand } as CSSProperties}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(36rem 30rem at ${flip ? '80%' : '20%'} 50%, color-mix(in oklab, var(--brand) 26%, transparent), transparent 70%)`,
          }}
        />
        <span
          aria-hidden
          className={`pointer-events-none absolute top-4 hidden font-display text-8xl font-bold text-line-strong md:block ${flip ? 'left-6' : 'right-6'}`}
        >
          {String(index + 1).padStart(2, '0')}
        </span>

        <div className="relative grid items-center gap-12 md:grid-cols-2 lg:gap-16">
          <div className={`flex justify-center ${flip ? 'md:order-2' : ''}`} onPointerMove={onPointerMove} onPointerLeave={resetTilt}>
            <motion.div style={{ rotateX, rotateY, transformPerspective: 1200 }}>
              <ScreenCarousel slug={project.slug} count={project.screens} name={project.name} className="w-[232px] sm:w-[260px]" />
            </motion.div>
          </div>

          <div>
            <div className="flex items-center gap-4">
              <img
                src={iconSrc(project.slug)}
                alt={`${project.name} app icon`}
                width={64}
                height={64}
                loading="lazy"
                className="size-16 rounded-[1.1rem] shadow-lg ring-1 ring-line"
              />
              <div>
                <h3 className="font-display text-3xl font-bold tracking-tight">{project.name}</h3>
                <p className="mt-0.5 text-sm text-muted">
                  {project.category} · {project.market}
                </p>
              </div>
            </div>

            <p className="mt-6 text-lg leading-relaxed text-muted text-pretty">{project.description}</p>

            <ul className="mt-6 space-y-3">
              {project.features.map(f => (
                <li key={f} className="flex gap-3">
                  <FaCircleCheck className="mt-1 shrink-0" style={{ color: 'var(--brand)' }} />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.tags.map(t => (
                <span key={t} className="chip">{t}</span>
              ))}
            </div>

            <div className="mt-8">
              <StoreButtons links={project.links} />
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
