import { motion, useScroll } from 'motion/react';
import { useRef } from 'react';
import { FaBriefcase, FaGraduationCap } from 'react-icons/fa6';
import { experience, profile, yearsOfExperience } from '../data/profile';
import { formatDuration, formatMonth } from '../lib/experience';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function Experience() {
  const listRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 55%'] });

  return (
    <section id="experience" className="py-24 md:py-32">
      <div className="container-page">
        <SectionHeading eyebrow="Experience" title={`${yearsOfExperience()}+ years building production apps.`}>
          From offline-first point-of-sale systems to consumer apps on both stores.
        </SectionHeading>

        <div ref={listRef} className="relative ml-4 md:ml-5">
          {/* track + scroll-drawn progress line */}
          <div className="absolute bottom-0 left-0 top-0 w-px bg-line" />
          <motion.div style={{ scaleY: scrollYProgress }} className="absolute bottom-0 left-0 top-0 w-px origin-top bg-accent" />

          <ol className="relative space-y-8">
            {experience.map(role => {
              const current = !role.end;
              return (
                <li key={role.company} className="relative pl-10 md:pl-14">
                  <span className="absolute -left-[17px] top-6 grid size-[34px] place-items-center rounded-full border border-line-strong bg-bg text-sm text-accent">
                    {current && <span className="absolute inset-0 animate-ping rounded-full border border-accent opacity-40" />}
                    <FaBriefcase />
                  </span>
                  <Reveal className="card p-6 sm:p-8">
                    <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
                      <div>
                        <h3 className="font-display text-xl font-bold sm:text-2xl">
                          {role.title} <span className="text-accent">@ {role.company}</span>
                        </h3>
                        <p className="mt-1 text-sm text-muted">
                          {formatMonth(role.start)} — {role.end ? formatMonth(role.end) : 'Present'} · {role.location}
                        </p>
                      </div>
                      <span className={`chip ${current ? '!border-accent/40 !text-accent' : ''}`}>
                        {current && <span className="mr-2 size-1.5 rounded-full bg-accent" />}
                        {formatDuration(role.start, role.end)}
                      </span>
                    </div>
                    <ul className="mt-6 space-y-3 text-muted">
                      {role.points.map(point => (
                        <li key={point} className="flex gap-3 leading-relaxed">
                          <span className="mt-[0.6rem] size-1.5 shrink-0 rounded-full bg-accent/70" />
                          {point}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {role.stack.map(s => (
                        <span key={s} className="chip">{s}</span>
                      ))}
                    </div>
                  </Reveal>
                </li>
              );
            })}

            <li className="relative pl-10 md:pl-14">
              <span className="absolute -left-[17px] top-5 grid size-[34px] place-items-center rounded-full border border-line-strong bg-bg text-sm text-muted">
                <FaGraduationCap />
              </span>
              <Reveal className="rounded-3xl border border-dashed border-line-strong p-6 sm:px-8">
                <h3 className="font-display text-lg font-bold">
                  {profile.education.degree} <span className="text-muted">@ {profile.education.school}</span>
                </h3>
                <p className="mt-1 text-sm text-muted">{profile.education.years} · Karachi</p>
              </Reveal>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
