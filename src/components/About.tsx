import { FaGraduationCap, FaLanguage, FaLocationDot } from 'react-icons/fa6';
import { profile, projects, yearsOfExperience } from '../data/profile';
import { CountUp } from './CountUp';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function About() {
  const years = yearsOfExperience();
  const stats = [
    { value: years, suffix: '+', label: 'Years of experience' },
    { value: projects.length, suffix: '', label: 'Apps shipped to the stores' },
    { value: new Set(projects.map(p => p.market)).size, suffix: '', label: 'Countries using my apps' },
    { value: parseInt(profile.happyClients), suffix: '+', label: 'Happy clients' },
  ];
  const facts = [
    { icon: FaLocationDot, label: 'Based in', value: profile.location },
    { icon: FaGraduationCap, label: 'Education', value: `${profile.education.degree} · ${profile.education.school}, ${profile.education.years}` },
    { icon: FaLanguage, label: 'Languages', value: profile.languages.join(', ') },
  ];

  return (
    <section id="about" className="py-24 md:py-32">
      <div className="container-page">
        <SectionHeading eyebrow="About me" title="Building apps end-to-end, from pixel to API." />

        <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <Reveal className="space-y-5 text-lg leading-relaxed text-muted text-pretty">
            <p>
              I'm a software engineer from Karachi with <strong className="text-fg">{years}+ years</strong> of experience
              building cross-platform mobile apps in <strong className="text-fg">React Native</strong>. I studied Computer
              Science at PAF-KIET and have since shipped apps for barber booking, property management, sports and
              e-commerce — to both the App Store and Google Play.
            </p>
            <p>
              Beyond the UI, I work across the stack: offline-first sync with WatermelonDB and Supabase, real-time features
              with Socket.io and Firebase, REST APIs with Node &amp; Express, and web front-ends with React and Remix. I care
              about smooth animations, fast load times and a clean release pipeline — signing, versioning and OTA updates.
            </p>
          </Reveal>

          <div className="space-y-4 self-start">
            <div className="grid grid-cols-2 gap-4">
              {stats.map((s, i) => (
                <Reveal key={s.label} delay={i * 0.08} className="card group relative overflow-hidden p-6 sm:p-7">
                  <div className="absolute -right-10 -top-10 size-28 rounded-full bg-accent/10 blur-2xl" />
                  <p className="font-display text-5xl font-bold tracking-tight sm:text-6xl">
                    <CountUp to={s.value} suffix={s.suffix} />
                  </p>
                  <p className="mt-3 text-sm font-medium text-muted">{s.label}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.3} className="card divide-y divide-line">
              {facts.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-4 px-6 py-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-line bg-surface-2 text-accent">
                    <Icon />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold uppercase tracking-wider text-muted">{label}</span>
                    <span className="text-fg">{value}</span>
                  </span>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
