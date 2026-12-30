import { motion } from 'framer-motion';
import { Calendar, Clock, ExternalLink, Github } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { ProjectPipeline } from './ProjectPipeline';
import { SectionHeader } from './SectionHeader';

export function Projects() {
  return (
    <section
      id="projects"
      className="relative border-t border-[#23334D]/60 bg-[#080D1A] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Selected Work"
          title="Featured Projects"
          subtitle="Practical implementations focused on data processing, automation and data quality."
        />

        <div className="mt-12 space-y-10">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.48,
                delay: idx * 0.06,
                ease: 'easeOut',
              }}
              className="surface-card surface-card-hover overflow-hidden rounded-2xl"
            >
              {/* Subtle top accent rule */}
              <div
                className="h-[2px] w-full bg-gradient-to-r from-[#3B82F6] via-[#22D3EE] to-transparent"
                aria-hidden="true"
              />

              <div className="p-6 sm:p-8 lg:p-9">
                {/* Header row */}
                <div className="flex flex-col gap-4 border-b border-[#23334D]/75 pb-6 lg:flex-row lg:items-start lg:justify-between">
                  <div className="max-w-3xl">
                    <div className="mb-3 flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center rounded-md border border-[#3B82F6]/35 bg-[#3B82F6]/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#60A5FA]">
                        PROJECT {project.number}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#94A3B8]">
                        <Calendar className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                        <span>{project.date}</span>
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-[1.75rem]">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-[15px] leading-relaxed text-[#94A3B8] sm:text-base">
                      {project.summary}
                    </p>
                  </div>

                  {/* Action links — only render live links when real URLs are configured */}
                  <div className="flex flex-wrap items-center gap-2.5 lg:shrink-0 lg:justify-end">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-[#23334D] bg-[#0D1526] px-4 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#3B82F6]/60 hover:bg-[#16243D]"
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                        <span>View on GitHub</span>
                      </a>
                    ) : (
                      <span
                        className="inline-flex cursor-not-allowed items-center gap-2 rounded-lg border border-dashed border-[#23334D] bg-[#080D1A]/75 px-4 py-2.5 text-xs font-medium text-[#94A3B8]"
                        title="Repository link placeholder — update githubUrl in src/data/portfolio.ts when published"
                      >
                        <Github className="h-4 w-4 text-[#64748B]" aria-hidden="true" />
                        <span>GitHub Link Soon</span>
                        <Clock className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
                      </span>
                    )}

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-[#3B82F6] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB]"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </div>

                {/* Technology badges */}
                <div className="mt-5 flex flex-wrap gap-2" aria-label="Project technology stack">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center rounded-md border border-[#23334D] bg-[#0D1526] px-2.5 py-1 font-mono text-xs font-medium text-[#22D3EE]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Pipeline visual diagram */}
                <div className="mt-6">
                  <ProjectPipeline type={project.diagramType} />
                </div>

                {/* Key Contributions */}
                <div className="mt-7">
                  <h4 className="mb-3.5 font-mono text-xs font-semibold tracking-[0.16em] text-[#94A3B8] uppercase">
                    Key Contributions
                  </h4>
                  <ul className="grid gap-3 md:grid-cols-2">
                    {project.contributions.map((point, pointIdx) => (
                      <li
                        key={pointIdx}
                        className="flex items-start gap-3 rounded-xl border border-[#23334D]/75 bg-[#0D1526]/55 p-4 text-sm leading-relaxed text-[#CBD5E1]"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-[#3B82F6]/30 bg-[#3B82F6]/10 font-mono text-[10px] font-semibold text-[#60A5FA]">
                          {pointIdx + 1}
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
