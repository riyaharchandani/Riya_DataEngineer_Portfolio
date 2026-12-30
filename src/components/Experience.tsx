import { motion } from 'framer-motion';
import { Briefcase, Calendar, Globe } from 'lucide-react';
import { EXPERIENCE_LIST } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function Experience() {
  return (
    <section
      id="experience"
      className="relative border-t border-[#23334D]/60 bg-[#0D1526]/55 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Background"
          title="Professional Experience"
          subtitle="Hands-on software engineering and API integration experience supporting my data engineering foundation."
        />

        <div className="mt-12 max-w-4xl">
          <div className="relative pl-6 sm:pl-9">
            {/* Vertical timeline line */}
            <div
              className="absolute top-2 bottom-2 left-[7px] w-px bg-gradient-to-b from-[#3B82F6] via-[#22D3EE]/50 to-[#23334D]"
              aria-hidden="true"
            />

            {EXPERIENCE_LIST.map((exp, idx) => (
              <motion.article
                key={`${exp.company}-${exp.role}`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: 'easeOut',
                }}
                className="relative"
              >
                {/* Timeline node */}
                <span
                  className="absolute top-7 -left-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#3B82F6] bg-[#080D1A] sm:-left-9"
                  aria-hidden="true"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]" />
                </span>

                <div className="surface-card surface-card-hover rounded-2xl p-6 sm:p-8">
                  <div className="flex flex-col gap-4 border-b border-[#23334D]/70 pb-5 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#3B82F6]/30 bg-[#3B82F6]/10 text-[#60A5FA]">
                        <Briefcase className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-bold text-[#F8FAFC]">
                          {exp.role}
                        </h3>
                        <p className="mt-0.5 text-base font-medium text-[#22D3EE]">
                          {exp.company}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 sm:flex-col sm:items-end sm:gap-1.5">
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-[#23334D] bg-[#080D1A]/75 px-2.5 py-1 font-mono text-xs text-[#CBD5E1]">
                        <Calendar className="h-3.5 w-3.5 text-[#3B82F6]" aria-hidden="true" />
                        <span>{exp.duration}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-[#23334D] bg-[#080D1A]/75 px-2.5 py-1 font-mono text-xs text-[#94A3B8]">
                        <Globe className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                        <span>{exp.workMode}</span>
                      </span>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-3">
                    {exp.bullets.map((bullet, bulletIdx) => (
                      <li
                        key={bulletIdx}
                        className="flex items-start gap-3 text-[15px] leading-relaxed text-[#CBD5E1]"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
