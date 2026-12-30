import { motion } from 'framer-motion';
import { Award, Code } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function Certifications() {
  return (
    <section
      id="certifications"
      className="relative border-t border-[#23334D]/60 bg-[#080D1A] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Credentials"
          title="Certifications & Workshops"
        />

        <div className="mt-10 grid max-w-4xl gap-5 sm:grid-cols-2">
          {CERTIFICATIONS.map((item, idx) => {
            const Icon = item.type === 'certification' ? Award : Code;
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.08,
                  ease: 'easeOut',
                }}
                className="surface-card surface-card-hover flex items-start gap-4 rounded-2xl p-6"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#22D3EE]/30 bg-[#22D3EE]/10 text-[#22D3EE]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <span className="font-mono text-[10px] font-medium tracking-[0.16em] text-[#60A5FA] uppercase">
                    {item.type === 'certification' ? 'Certification' : 'Workshop'}
                  </span>
                  <h3 className="mt-1 font-display text-base font-bold leading-snug text-[#F8FAFC] sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#94A3B8]">{item.issuer}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
