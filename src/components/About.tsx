import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Layers } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, ABOUT_PARAGRAPHS } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

const HIGHLIGHT_ICONS = {
  graduation: GraduationCap,
  layers: Layers,
  briefcase: Briefcase,
} as const;

export function About() {
  return (
    <section
      id="about"
      className="relative border-t border-[#23334D]/60 bg-[#0D1526]/55 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Profile"
          title="About Me"
          subtitle="Getting to know my journey."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="surface-card rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="space-y-4 text-[15px] leading-relaxed text-[#CBD5E1] sm:text-base">
              {ABOUT_PARAGRAPHS.map((paragraph, index) => (
                <p key={index} className={index === 0 ? 'text-[#F8FAFC] font-medium' : ''}>
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.div>

          {/* Three Highlight Cards */}
          <div className="grid gap-4 lg:col-span-5">
            {ABOUT_HIGHLIGHTS.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[item.icon];
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.08,
                    ease: 'easeOut',
                  }}
                  className="surface-card surface-card-hover flex items-start gap-4 rounded-xl p-5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#3B82F6]/30 bg-[#3B82F6]/10 text-[#22D3EE]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#94A3B8] uppercase">
                      {item.label}
                    </p>
                    <p className="mt-1 font-display text-[15px] font-semibold leading-snug text-[#F8FAFC] sm:text-base">
                      {item.value}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
