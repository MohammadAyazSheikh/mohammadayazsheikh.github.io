import { motion } from 'motion/react';
import { skills } from '../data/profile';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

const MARQUEE = ['React Native', 'TypeScript', 'Expo', 'Reanimated', 'Supabase', 'Firebase', 'Remix', 'Zustand', 'TanStack Query', 'WatermelonDB', 'Socket.io', 'Express.js'];

export function Skills() {
  const [languages, frameworks, practices] = skills;

  return (
    <section id="skills" className="py-24 md:py-32">
      <div className="container-page">
        <SectionHeading eyebrow="Skills" title="The toolkit I ship with." />
      </div>

      {/* infinite marquee — the list is duplicated so the -50% loop is seamless */}
      <div className="relative mb-14 overflow-hidden border-y border-line bg-surface/40 py-5 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div className="marquee flex w-max gap-10">
          {[...MARQUEE, ...MARQUEE].map((s, i) => (
            <span key={i} aria-hidden={i >= MARQUEE.length} className="flex items-center gap-10 font-display text-2xl font-semibold text-muted/80 sm:text-3xl">
              {s}
              <span className="size-2 rounded-full bg-accent/60" />
            </span>
          ))}
        </div>
      </div>

      <div className="container-page grid gap-5 md:grid-cols-2">
        <SkillGroup group={frameworks} className="md:col-span-2" />
        <SkillGroup group={languages} />
        <SkillGroup group={practices} />
      </div>
    </section>
  );
}

function SkillGroup({ group, className = '' }: { group: (typeof skills)[number]; className?: string }) {
  return (
    <Reveal className={`card p-6 sm:p-8 ${className}`}>
      <h3 className="font-display text-lg font-bold">{group.group}</h3>
      <ul className="mt-5 flex flex-wrap gap-2.5">
        {group.items.map((item, i) => (
          <motion.li
            key={item}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 + i * 0.03 }}
            className="rounded-xl border border-line bg-surface-2 px-3.5 py-2 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
          >
            {item}
          </motion.li>
        ))}
      </ul>
    </Reveal>
  );
}
