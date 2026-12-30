import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<{
    type: 'idle' | 'mailto-opened' | 'error';
    message: string;
    mailtoHref?: string;
  }>({ type: 'idle', message: '' });

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) next.subject = 'Please enter a subject.';
    if (form.message.trim().length < 10) {
      next.message = 'Please enter a message (at least 10 characters).';
    }
    return next;
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        message: 'Please correct the highlighted fields before sending.',
      });
      return;
    }

    const encodedSubject = encodeURIComponent(form.subject.trim());
    const encodedBody = encodeURIComponent(
      `Hi Riya,\n\n${form.message.trim()}\n\n— ${form.name.trim()}\nReply-to: ${form.email.trim()}`
    );
    const mailtoHref = `mailto:${PROFILE.email}?subject=${encodedSubject}&body=${encodedBody}`;

    // Honest mailto-based fallback — no fake backend submission
    setStatus({
      type: 'mailto-opened',
      message:
        'Opening your default email app with this message pre-filled. Please click Send there to deliver it.',
      mailtoHref,
    });

    window.location.href = mailtoHref;
  };

  return (
    <section
      id="contact"
      className="relative border-t border-[#23334D]/60 bg-[#0D1526]/55 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Get in Touch"
          title="Let's Connect"
          subtitle="Have an opportunity, a project idea or a question? I'd be happy to connect."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Contact Information Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="space-y-4 lg:col-span-5"
          >
            <a
              href={`mailto:${PROFILE.email}`}
              className="surface-card surface-card-hover flex items-start gap-4 rounded-xl p-5"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#3B82F6]/30 bg-[#3B82F6]/10 text-[#60A5FA]">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#94A3B8] uppercase">
                  Email
                </p>
                <p className="mt-1 break-all text-sm font-medium text-[#F8FAFC] sm:text-[15px]">
                  {PROFILE.email}
                </p>
              </div>
            </a>

            <a
              href={`tel:${PROFILE.phoneRaw}`}
              className="surface-card surface-card-hover flex items-start gap-4 rounded-xl p-5"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#22D3EE]/30 bg-[#22D3EE]/10 text-[#22D3EE]">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#94A3B8] uppercase">
                  Phone
                </p>
                <p className="mt-1 text-sm font-medium text-[#F8FAFC] sm:text-[15px]">
                  {PROFILE.phoneDisplay}
                </p>
              </div>
            </a>

            <div className="surface-card flex items-start gap-4 rounded-xl p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#3B82F6]/30 bg-[#3B82F6]/10 text-[#60A5FA]">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#94A3B8] uppercase">
                  Location
                </p>
                <p className="mt-1 text-sm font-medium text-[#F8FAFC] sm:text-[15px]">
                  {PROFILE.location}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#23334D] bg-[#111D32] px-4 py-3 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#3B82F6]/60 hover:text-[#60A5FA]"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#23334D] bg-[#111D32] px-4 py-3 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#22D3EE]/60 hover:text-[#22D3EE]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </div>
          </motion.div>

          {/* Contact Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08, ease: 'easeOut' }}
            className="surface-card rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium tracking-wide text-[#CBD5E1] uppercase"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Your name"
                    autoComplete="name"
                    className={`w-full rounded-lg border bg-[#080D1A]/85 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#64748B] transition-colors focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/40 ${
                      errors.name
                        ? 'border-red-400/70'
                        : 'border-[#23334D] focus:border-[#3B82F6]'
                    }`}
                  />
                  {errors.name ? (
                    <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium tracking-wide text-[#CBD5E1] uppercase"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="you@company.com"
                    autoComplete="email"
                    className={`w-full rounded-lg border bg-[#080D1A]/85 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#64748B] transition-colors focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/40 ${
                      errors.email
                        ? 'border-red-400/70'
                        : 'border-[#23334D] focus:border-[#3B82F6]'
                    }`}
                  />
                  {errors.email ? (
                    <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>
                  ) : null}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium tracking-wide text-[#CBD5E1] uppercase"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  placeholder="Data Engineer opportunity / collaboration"
                  className={`w-full rounded-lg border bg-[#080D1A]/85 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#64748B] transition-colors focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/40 ${
                    errors.subject
                      ? 'border-red-400/70'
                      : 'border-[#23334D] focus:border-[#3B82F6]'
                  }`}
                />
                {errors.subject ? (
                  <p className="mt-1.5 text-xs text-red-400">{errors.subject}</p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium tracking-wide text-[#CBD5E1] uppercase"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Write your message here..."
                  className={`w-full resize-y rounded-lg border bg-[#080D1A]/85 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#64748B] transition-colors focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/40 ${
                    errors.message
                      ? 'border-red-400/70'
                      : 'border-[#23334D] focus:border-[#3B82F6]'
                  }`}
                />
                {errors.message ? (
                  <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>
                ) : null}
              </div>

              {status.type === 'error' ? (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-lg border border-red-400/40 bg-red-500/10 px-3.5 py-2.5 text-xs leading-relaxed text-red-300"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{status.message}</span>
                </div>
              ) : null}

              {status.type === 'mailto-opened' ? (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-lg border border-[#22D3EE]/40 bg-[#22D3EE]/10 px-3.5 py-3 text-xs leading-relaxed text-[#E2E8F0]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]"
                    aria-hidden="true"
                  />
                  <div>
                    <p>{status.message}</p>
                    {status.mailtoHref ? (
                      <a
                        href={status.mailtoHref}
                        className="mt-1.5 inline-block font-medium text-[#22D3EE] underline underline-offset-2 hover:text-[#67E8F9]"
                      >
                        Click here if your email client did not open automatically
                      </a>
                    ) : null}
                  </div>
                </div>
              ) : null}

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-[#64748B]">
                  Uses your default email client (<span className="font-mono">mailto:</span>) to send directly.
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#3B82F6] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[#2563EB] hover:shadow-[0_0_20px_-6px_rgba(59,130,246,0.7)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D1526]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send Message</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
