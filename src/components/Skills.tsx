import { motion } from 'framer-motion';
import { Cloud, Code2, Database, Workflow } from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

const CATEGORY_ICONS: Record<SkillCategory['icon'], typeof Code2> = {
  code: Code2,
  workflow: Workflow,
  database: Database,
  cloud: Cloud,
};

const ACCENT_STYLES: Record<
  SkillCategory['icon'],
  { iconBox: string; badgeHover: string; topBar: string }
> = {
  code: {
    iconBox: 'border-[#3B82F6]/30 bg-[#3B82F6]/10 text-[#60A5FA]',
    badgeHover: 'hover:border-[#3B82F6]/50 hover:text-[#F8FAFC]',
    topBar: 'from-[#3B82F6] to-[#60A5FA]',
  },
  workflow: {
    iconBox: 'border-[#22D3EE]/30 bg-[#22D3EE]/10 text-[#22D3EE]',
    badgeHover: 'hover:border-[#22D3EE]/50 hover:text-[#F8FAFC]',
    topBar: 'from-[#22D3EE] to-[#3B82F6]',
  },
  database: {
    iconBox: 'border-[#3B82F6]/30 bg-[#3B82F6]/10 text-[#3B82F6]',
    badgeHover: 'hover:border-[#3B82F6]/50 hover:text-[#F8FAFC]',
    topBar: 'from-[#3B82F6] to-[#22D3EE]',
  },
  cloud: {
    iconBox: 'border-[#22D3EE]/30 bg-[#22D3EE]/10 text-[#67E8F9]',
    badgeHover: 'hover:border-[#22D3EE]/50 hover:text-[#F8FAFC]',
    topBar: 'from-[#22D3EE]/80 to-[#60A5FA]',
  },
};

export function Skills() {
  return (
    <section
      id="skills"
      className="relative border-t border-[#23334D]/60 bg-[#080D1A] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Capabilities"
          title="Technical Skills"
          subtitle="Technologies and tools I work with."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.icon];
            const accent = ACCENT_STYLES[category.icon];

            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.42,
                  delay: idx * 0.06,
                  ease: 'easeOut',
                }}
                className="surface-card surface-card-hover relative flex h-full flex-col overflow-hidden rounded-2xl p-6 sm:p-7"
              >
                <div
                  className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r opacity-70 ${accent.topBar}`}
                  aria-hidden="true"
                />

                <div className="flex items-start gap-4">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${accent.iconBox}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-bold text-[#F8FAFC]">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#94A3B8]">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`inline-flex items-center rounded-lg border border-[#23334D] bg-[#080D1A]/75 px-3 py-1.5 text-[13px] font-medium text-[#E2E8F0] transition-colors ${accent.badgeHover}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
