import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue, type Variants } from 'motion/react';
import { useRef, type PointerEvent } from 'react';
import { FaArrowDown, FaArrowRight } from 'react-icons/fa6';
import { profile, projects, screenSrc, socials, yearsOfExperience } from '../data/profile';
import { PhoneFrame } from './PhoneFrame';

const stagger: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } } };
const rise: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

// Fanned phones: [project slug, screen #, layout]
const HERO_PHONES = [
  { slug: 'gridizen', screen: 1, className: 'w-[38%] -mr-[11%] mt-16 z-0', rotate: -9, depth: 18, float: 0.8 },
  { slug: 'pickuppals', screen: 1, className: 'w-[44%] z-10', rotate: 0, depth: 34, float: 0 },
  { slug: 'nextcut', screen: 1, className: 'w-[38%] -ml-[11%] mt-16 z-0', rotate: 9, depth: 18, float: 1.6 },
];

const markets = [...new Set(projects.map(p => p.market.replace('United Kingdom', 'the UK')))];
const marketList = `${markets.slice(0, -1).join(', ')} and ${markets.at(-1)}`;

export function Hero() {
  const years = yearsOfExperience();
  const ref = useRef<HTMLElement>(null);

  // Pointer parallax (mouse only) and a gentle drift as the hero scrolls away
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 18 });
  const sy = useSpring(py, { stiffness: 60, damping: 18 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const drift = useTransform(scrollYProgress, [0, 1], [0, 140]);

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section
      id="top"
      ref={ref}
      onPointerMove={onPointerMove}
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28 md:pb-24 md:pt-32"
    >
      <div className="dot-grid pointer-events-none absolute inset-0 -z-10 opacity-70" />

      <div className="container-page grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-10">
        <motion.div variants={stagger} initial="hidden" animate="show">
          <motion.p variants={rise} className="chip gap-2.5 !py-1.5 !text-sm">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            {years}+ years shipping mobile apps
          </motion.p>

          <motion.h1 variants={rise} className="mt-7 font-display font-bold tracking-tight">
            <span className="block text-xl font-medium text-muted sm:text-2xl">
              Hi, I'm <span className="text-fg">{profile.name}</span>
            </span>
            <span className="mt-4 block text-[2.6rem] leading-[1.05] text-balance sm:text-6xl lg:text-[4.1rem]">
              I craft{' '}
              <span className="whitespace-nowrap bg-gradient-to-r from-accent via-emerald-400 to-violet-500 bg-clip-text text-transparent">
                {profile.specialty}
              </span>{' '}
              apps for <span className="whitespace-nowrap">iOS &amp; Android.</span>
            </span>
          </motion.h1>

          <motion.p variants={rise} className="mt-7 max-w-xl text-lg leading-relaxed text-muted text-pretty">
            {profile.role} with {years}+ years of experience taking cross-platform apps from idea to the App Store and
            Google Play — offline-first sync, real-time features, polished animations and the Node APIs behind them. My
            apps are used in {marketList}.
          </motion.p>

          <motion.div variants={rise} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#work" className="btn-primary group">
              See my work <FaArrowRight className="text-xs transition-transform group-hover:translate-x-1" />
            </a>
            <a href={profile.resume} download className="btn-ghost group">
              Download CV <FaArrowDown className="text-xs transition-transform group-hover:translate-y-0.5" />
            </a>
          </motion.div>

          <motion.ul variants={rise} className="mt-10 flex items-center gap-2">
            {socials.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  aria-label={label}
                  className="grid size-11 place-items-center rounded-full border border-line bg-surface/60 text-muted transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                >
                  <Icon />
                </a>
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div style={{ y: drift }} className="relative mx-auto w-full max-w-[520px]">
          <div
            aria-hidden
            className="absolute left-1/2 top-1/2 -z-10 aspect-square w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
            style={{ background: 'radial-gradient(circle, var(--glow), transparent 65%)' }}
          />
          <div className="flex items-start justify-center">
            {HERO_PHONES.map((p, i) => (
              <HeroPhone key={p.slug} {...p} index={i} sx={sx} sy={sy} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

type HeroPhoneProps = (typeof HERO_PHONES)[number] & { index: number; sx: MotionValue<number>; sy: MotionValue<number> };

function HeroPhone({ slug, screen, className, rotate, depth, float, index, sx, sy }: HeroPhoneProps) {
  const x = useTransform(sx, v => v * depth);
  const y = useTransform(sy, v => v * depth);
  const name = projects.find(p => p.slug === slug)?.name ?? slug;

  return (
    <motion.div style={{ x, y, rotate }} className={`relative ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 60, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1, delay: 0.35 + index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: float }}
        >
          <PhoneFrame>
            <img src={screenSrc(slug, screen)} alt={`${name} app screen`} width={600} height={1300} fetchPriority={index === 1 ? 'high' : 'auto'} />
          </PhoneFrame>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
