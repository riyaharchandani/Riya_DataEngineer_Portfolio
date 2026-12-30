import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { HeroBackground } from './HeroBackground';

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden pt-24 pb-16 sm:pt-28 lg:pt-24 lg:pb-12"
    >
      <HeroBackground />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Introduction & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            {/* Introductory label */}
            <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#23334D] bg-[#0D1526]/80 px-3.5 py-1.5 backdrop-blur-sm">
              <span
                className="h-2 w-2 rounded-full bg-[#22D3EE]"
                aria-hidden="true"
              />
              <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#22D3EE] uppercase sm:text-xs">
                {PROFILE.greeting}
              </span>
            </div>

            {/* Name & role lockup */}
            <div className="mb-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <p className="font-display text-xl font-bold tracking-tight text-[#F8FAFC] sm:text-2xl">
                {PROFILE.name}
              </p>
              <span className="text-[#23334D]" aria-hidden="true">
                /
              </span>
              <p className="font-mono text-sm font-medium tracking-wider text-[#3B82F6] uppercase sm:text-[15px]">
                {PROFILE.title}
              </p>
            </div>

            {/* Main Hero Heading */}
            <h1 className="font-display text-[2rem] leading-[1.14] font-extrabold tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-[3.35rem]">
              Building Reliable Data Workflows &amp;{' '}
              <span className="bg-gradient-to-r from-[#3B82F6] via-[#60A5FA] to-[#22D3EE] bg-clip-text text-transparent">
                Turning Data Into Insights.
              </span>
            </h1>

            {/* Headline strip */}
            <p className="mt-4 font-mono text-[11px] tracking-[0.16em] text-[#94A3B8] uppercase sm:text-xs">
              {PROFILE.headline}
            </p>

            {/* Supporting text */}
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-[17px]">
              {PROFILE.heroDescription}
            </p>

            {/* Technology labels */}
            <div
              className="mt-6 flex flex-wrap gap-2"
              aria-label="Core technologies"
            >
              {PROFILE.heroTech.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center rounded-md border border-[#23334D] bg-[#111D32]/80 px-2.5 py-1 font-mono text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#3B82F6]/50 hover:text-[#F8FAFC]"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="group inline-flex items-center gap-2 rounded-lg bg-[#3B82F6] px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-[#2563EB] hover:shadow-[0_0_24px_-6px_rgba(59,130,246,0.7)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080D1A]"
              >
                <span>Explore My Projects</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>

              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFileName}
                className="inline-flex items-center gap-2 rounded-lg border border-[#23334D] bg-[#111D32] px-5 py-3 text-sm font-semibold text-[#F8FAFC] transition-all hover:border-[#3B82F6]/60 hover:bg-[#16243D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080D1A]"
              >
                <Download className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-2 rounded-lg border border-[#23334D] bg-transparent px-5 py-3 text-sm font-medium text-[#CBD5E1] transition-all hover:border-[#94A3B8]/50 hover:bg-[#0D1526] hover:text-[#F8FAFC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080D1A]"
              >
                <Mail className="h-4 w-4 text-[#94A3B8]" aria-hidden="true" />
                <span>Contact Me</span>
              </button>
            </div>

            {/* Social links & Location */}
            <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-[#23334D]/70 pt-5">
              <div className="flex items-center gap-2.5">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Riya Harchandani on LinkedIn"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#23334D] bg-[#0D1526] text-[#94A3B8] transition-all hover:border-[#3B82F6]/60 hover:text-[#3B82F6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                >
                  <Linkedin className="h-4.5 w-4.5" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Riya Harchandani on GitHub"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#23334D] bg-[#0D1526] text-[#94A3B8] transition-all hover:border-[#22D3EE]/60 hover:text-[#22D3EE] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
                >
                  <Github className="h-4.5 w-4.5" aria-hidden="true" />
                </a>
              </div>

              <span className="hidden h-5 w-px bg-[#23334D] sm:inline-block" aria-hidden="true" />

              <div className="inline-flex items-center gap-1.5 text-sm text-[#94A3B8]">
                <MapPin className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </div>
            </div>
          </motion.div>

          {/* Right column: Actual uploaded portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
            className="flex justify-center lg:col-span-5 lg:justify-end"
          >
            <div className="relative w-full max-w-[340px] sm:max-w-[370px] lg:max-w-[390px]">
              {/* Subtle corner framing glow */}
              <div
                className="pointer-events-none absolute -inset-3 rounded-[26px] bg-gradient-to-br from-[#3B82F6]/20 via-transparent to-[#22D3EE]/18 blur-xl"
                aria-hidden="true"
              />

              {/* Subtle offset technical border */}
              <div
                className="pointer-events-none absolute -right-2.5 -bottom-2.5 hidden h-full w-full rounded-2xl border border-[#23334D] sm:block"
                aria-hidden="true"
              />

              {/* Portrait Frame */}
              <div className="relative overflow-hidden rounded-2xl border border-[#3B82F6]/35 bg-[#0D1526] p-2.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)]">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-[#23334D]/80 bg-[#080D1A]">
                  <img
                    src={PROFILE.photoPath}
                    alt="Portrait of Riya Harchandani, Data Engineer"
                    className="h-full w-full object-cover object-[50%_18%]"
                    loading="eager"
                    decoding="async"
                  />
                  {/* Very subtle edge vignette at bottom only for dark UI integration */}
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#080D1A]/65 via-[#080D1A]/15 to-transparent"
                    aria-hidden="true"
                  />
                </div>

                {/* Minimal frame footer bar */}
                <div className="mt-2.5 flex items-center justify-between px-1.5 pb-0.5">
                  <div>
                    <p className="font-display text-sm font-semibold text-[#F8FAFC]">
                      {PROFILE.name}
                    </p>
                    <p className="font-mono text-[11px] text-[#94A3B8]">
                      Data Engineering &amp; SQL
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 rounded-md border border-[#23334D] bg-[#111D32] px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider text-[#22D3EE] uppercase">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]" aria-hidden="true" />
                    <span>Open to Roles</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll-down indicator */}
      <div className="relative z-10 mt-10 flex justify-center lg:mt-12">
        <button
          type="button"
          onClick={() => scrollToSection('about')}
          className="group inline-flex flex-col items-center gap-1.5 text-[#94A3B8] transition-colors hover:text-[#22D3EE] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded-md px-2 py-1"
          aria-label="Scroll to About Me section"
        >
          <span className="font-mono text-[10px] tracking-[0.2em] uppercase">
            Scroll
          </span>
          <motion.span
            animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </motion.span>
        </button>
      </div>
    </section>
  );
}
