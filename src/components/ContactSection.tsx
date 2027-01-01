import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Send,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolio';
import {
  buildContactMailtoUrl,
  type ContactFormInput,
  validateContactForm,
} from '../utils/portfolioLogic';
import { MagneticButton } from './MagneticButton';
import { SocialLinksBar } from './SocialLinksBar';

export function ContactSection() {
  const [form, setForm] = useState<ContactFormInput>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormInput, string>>>({});
  const [toast, setToast] = useState<{ message: string; mailtoUrl: string } | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 7000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = validateContactForm(form);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    const senderName = form.name.trim();
    const mailtoUrl = buildContactMailtoUrl(PROFILE.email, form);
    setErrors({});
    setForm({ name: '', email: '', message: '' });
    setToast({
      message: `Opening your email client to send ${senderName}'s message to ${PROFILE.email}.`,
      mailtoUrl,
    });
    window.location.href = mailtoUrl;
  };

  return (
    <>
      <section id="contact" className="relative scroll-mt-20 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <p className="rainbow-text inline-block font-mono text-xs font-medium tracking-wider">
              06. Contact
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FAF7F2] sm:text-4xl">
              Let’s build something resilient together
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#CFC8D4]">
              Open to AI Engineering, Cybersecurity, and Full-Stack internships, collaborations,
              and research opportunities.
            </p>
          </motion.div>

          {/* Open 2-column layout (zero boxed cards, zero rectangular inputs) */}
          <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
            {/* Direct Contact Column */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="flex flex-col justify-between lg:col-span-5"
            >
              <div>
                <h3 className="font-display text-xl font-semibold text-[#FAF7F2]">
                  Direct Contact
                </h3>
                <p className="mt-2 text-sm text-[#B8B0C0]">
                  Reach out directly via email or phone, or connect on social platforms.
                </p>

                <div className="mt-8 space-y-6 border-t border-white/10 pt-7">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#FF6B8B]" />
                    <div>
                      <p className="text-xs text-[#9E95A8]">Location</p>
                      <p className="mt-0.5 text-sm font-medium text-[#FAF7F2]">
                        {PROFILE.location}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#FFB347]" />
                    <div>
                      <p className="text-xs text-[#9E95A8]">Email</p>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="mt-0.5 inline-block text-sm font-medium text-[#FAF7F2] transition-colors hover:text-[#FFB347]"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#34D399]" />
                    <div>
                      <p className="text-xs text-[#9E95A8]">Phone</p>
                      <a
                        href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                        className="mt-0.5 inline-block font-mono text-sm font-medium text-[#FAF7F2] transition-colors hover:text-[#34D399]"
                      >
                        {PROFILE.phone}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-10 border-t border-white/10 pt-6">
                <p className="mb-3 text-xs text-[#9E95A8]">Connect Online</p>
                <SocialLinksBar showHandles />
              </div>
            </motion.div>

            {/* Borderless Underline Contact Form */}
            <motion.form
              noValidate
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="flex flex-col justify-between lg:col-span-7"
            >
              <div>
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs font-medium text-[#C8C2CC]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className="mt-1.5 w-full rounded-none border-0 border-b border-white/20 bg-transparent px-0 py-3 text-base text-[#FAF7F2] placeholder-[#6E667A] transition-colors focus:border-[#FF6B8B] focus:outline-none"
                    />
                    {errors.name && (
                      <p id="contact-name-error" role="alert" className="mt-2 text-xs text-[#FF8FA3]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs font-medium text-[#C8C2CC]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className="mt-1.5 w-full rounded-none border-0 border-b border-white/20 bg-transparent px-0 py-3 text-base text-[#FAF7F2] placeholder-[#6E667A] transition-colors focus:border-[#FFB347] focus:outline-none"
                    />
                    {errors.email && (
                      <p id="contact-email-error" role="alert" className="mt-2 text-xs text-[#FF8FA3]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-8 flex flex-col">
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs font-medium text-[#C8C2CC]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="Tell me about your role, project, or collaboration idea..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className="mt-1.5 min-h-[140px] w-full resize-none rounded-none border-0 border-b border-white/20 bg-transparent px-0 py-3 text-base text-[#FAF7F2] placeholder-[#6E667A] transition-colors focus:border-[#34D399] focus:outline-none"
                  />
                  {errors.message && (
                    <p id="contact-message-error" role="alert" className="mt-2 text-xs text-[#FF8FA3]">
                      {errors.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-9 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-[#9E95A8]">
                  Redirects to your email app addressed to{' '}
                  <span className="font-mono text-[#E4DFEA]">{PROFILE.email}</span>.
                </p>
                <MagneticButton type="submit" variant="primary">
                  <span>Send Message</span>
                  <Send className="h-4 w-4" />
                </MagneticButton>
              </div>
            </motion.form>
          </div>
        </div>
      </section>

      {/* Open Footer */}
      <footer className="relative pt-1 pb-12">
        <div aria-hidden="true" className="rainbow-rule-fade mx-auto mb-10 h-px max-w-6xl" />
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-5 sm:flex-row sm:px-6 lg:px-8">
          <div className="text-center sm:text-left">
            <p className="font-display text-sm font-semibold text-[#FAF7F2]">
              {PROFILE.name}
            </p>
            <p className="mt-1 text-xs text-[#9E95A8]">
              © {new Date().getFullYear()} Nikhil Chaudhary · {PROFILE.location}
            </p>
          </div>
          <SocialLinksBar compact />
        </div>
      </footer>

      {/* Floating Pill Toast Confirmation */}
      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="fixed bottom-6 right-6 z-50 flex max-w-md items-start gap-3 rounded-3xl bg-[#130F1D]/96 px-5 py-4 text-sm text-[#FAF7F2] shadow-[0_20px_52px_rgba(0,0,0,0.72),0_0_28px_rgba(255,94,126,0.2)]"
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#34D399]" />
            <div className="flex flex-col gap-1.5">
              <span className="leading-snug">{toast.message}</span>
              <a
                href={toast.mailtoUrl}
                className="rainbow-text inline-flex w-fit items-center text-xs font-semibold underline decoration-[#FFB347]/50 underline-offset-4 hover:text-white"
              >
                Open email app again
              </a>
            </div>
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Dismiss notification"
              className="ml-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#9E95A8] hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
