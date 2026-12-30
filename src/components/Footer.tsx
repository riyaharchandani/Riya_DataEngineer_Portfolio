import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#23334D]/80 bg-[#080D1A]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-lg font-bold text-[#F8FAFC]">
              {PROFILE.name}
            </p>
            <p className="mt-1 font-mono text-xs tracking-wide text-[#94A3B8]">
              Data Engineer | Python | SQL | Data Pipelines
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#23334D] bg-[#0D1526] text-[#94A3B8] transition-colors hover:border-[#3B82F6]/60 hover:text-[#3B82F6]"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#23334D] bg-[#0D1526] text-[#94A3B8] transition-colors hover:border-[#22D3EE]/60 hover:text-[#22D3EE]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Riya Harchandani"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#23334D] bg-[#0D1526] text-[#94A3B8] transition-colors hover:border-[#3B82F6]/60 hover:text-[#F8FAFC]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              className="ml-1 inline-flex items-center gap-1.5 rounded-lg border border-[#23334D] bg-[#0D1526] px-3 py-2 text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#22D3EE]/60 hover:text-[#22D3EE] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Top</span>
            </button>
          </div>
        </div>

        <div className="mt-8 border-t border-[#23334D]/60 pt-6">
          <p className="text-xs text-[#64748B]">
            © 2026 {PROFILE.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
