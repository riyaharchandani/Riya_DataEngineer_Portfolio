import { motion } from 'framer-motion';
import { Calendar, GraduationCap } from 'lucide-react';
import { EDUCATION_LIST } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function Education() {
  return (
    <section
      id="education"
      className="relative border-t border-[#23334D]/60 bg-[#0D1526]/55 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Academic Background"
          title="Education"
        />

        <div className="mt-10 max-w-4xl">
          {EDUCATION_LIST.map((edu) => (
            <motion.article
              key={edu.degree}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.42, ease: 'easeOut' }}
              className="surface-card surface-card-hover flex flex-col gap-5 rounded-2xl p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#3B82F6]/30 bg-[#3B82F6]/10 text-[#22D3EE]">
                  <GraduationCap className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#F8FAFC] sm:text-xl">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#94A3B8] sm:text-base">
                    {edu.institution}
                  </p>
                </div>
              </div>

              <span className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-[#23334D] bg-[#080D1A]/75 px-3 py-1.5 font-mono text-xs font-medium text-[#CBD5E1] sm:shrink-0">
                <Calendar className="h-3.5 w-3.5 text-[#3B82F6]" aria-hidden="true" />
                <span>{edu.duration}</span>
              </span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
