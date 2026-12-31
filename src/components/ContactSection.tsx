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
            <p className="font-mono text-xs font-medium tracking-wider text-[#00F0FF]">
              06. Contact
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Let’s build something resilient together
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#AEB9CF]">
              Open to AI Engineering, Cybersecurity, and Full-Stack internships, collaborations,
              and research opportunities.
            </p>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Contact Info Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="glass-panel flex flex-col justify-between rounded-2xl p-7 lg:col-span-5"
            >
              <div>
                <h3 className="font-display text-xl font-semibold text-white">
                  Direct Contact
                </h3>
                <p className="mt-2 text-sm text-[#9DA9C1]">
                  Reach out directly via email or phone, or connect on social platforms.
                </p>

                <div className="mt-7 space-y-4">
                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#00F0FF]/12 text-[#00F0FF]">
                      <MapPin className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <p className="text-xs text-[#7E8AA3]">Location</p>
                      <p className="text-sm font-medium text-white">{PROFILE.location}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#7C3AED]/18 text-[#C4B5FD]">
                      <Mail className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <p className="text-xs text-[#7E8AA3]">Email</p>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="text-sm font-medium text-white transition-colors hover:text-[#00F0FF]"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#38BDF8]/15 text-[#7DD3FC]">
                      <Phone className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <p className="text-xs text-[#7E8AA3]">Phone</p>
                      <a
                        href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                        className="font-mono text-sm font-medium text-white transition-colors hover:text-[#00F0FF]"
                      >
                        {PROFILE.phone}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="mb-3 text-xs text-[#7E8AA3]">Connect Online</p>
                <div className="flex flex-wrap gap-2.5">
                  <SocialLinksBar showHandles />
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.form
              noValidate
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="glass-panel flex flex-col justify-between rounded-2xl p-7 lg:col-span-7"
            >
              <div>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#CBD5E1]"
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
                      className="mt-2 w-full rounded-xl border border-white/12 bg-[#090B14] px-4 py-3 text-sm text-white placeholder-[#5B6780] transition-colors focus:border-[#00F0FF]/60 focus:outline-none focus:ring-2 focus:ring-[#00F0FF]/25"
                    />
                    {errors.name && (
                      <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-[#FCA5A5]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#CBD5E1]"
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
                      className="mt-2 w-full rounded-xl border border-white/12 bg-[#090B14] px-4 py-3 text-sm text-white placeholder-[#5B6780] transition-colors focus:border-[#00F0FF]/60 focus:outline-none focus:ring-2 focus:ring-[#00F0FF]/25"
                    />
                    {errors.email && (
                      <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-[#FCA5A5]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-5 flex flex-col">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#CBD5E1]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={6}
                    value={form.message}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="Tell me about your role, project, or collaboration idea..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className="mt-2 min-h-[168px] w-full resize-none rounded-xl border border-white/12 bg-[#090B14] px-4 py-3 text-sm text-white placeholder-[#5B6780] transition-colors focus:border-[#00F0FF]/60 focus:outline-none focus:ring-2 focus:ring-[#00F0FF]/25"
                  />
                  {errors.message && (
                    <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-[#FCA5A5]">
                      {errors.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/8 pt-5">
                <p className="text-xs text-[#7E8AA3]">
                  Redirects to your email app addressed to{' '}
                  <span className="font-mono text-[#CBD5E1]">{PROFILE.email}</span>.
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

      {/* Footer */}
      <footer className="border-t border-white/8 bg-[#06060B] py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-5 sm:flex-row sm:px-6 lg:px-8">
          <div className="text-center sm:text-left">
            <p className="font-display text-sm font-semibold text-white">
              {PROFILE.name}
            </p>
            <p className="mt-1 text-xs text-[#7E8AA3]">
              © {new Date().getFullYear()} Nikhil Chaudhary · {PROFILE.location}
            </p>
          </div>
          <SocialLinksBar compact />
        </div>
      </footer>

      {/* Toast Confirmation */}
      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="fixed bottom-6 right-6 z-50 flex max-w-sm items-start gap-3 rounded-xl border border-[#00F0FF]/45 bg-[#0C1220] px-4 py-3.5 text-sm text-white shadow-[0_18px_48px_rgba(0,0,0,0.65)]"
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#00F0FF]" />
            <div className="flex flex-col gap-1.5">
              <span className="leading-snug">{toast.message}</span>
              <a
                href={toast.mailtoUrl}
                className="inline-flex w-fit items-center text-xs font-medium text-[#00F0FF] underline underline-offset-4 hover:text-white"
              >
                Open email app again
              </a>
            </div>
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Dismiss notification"
              className="ml-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[#94A3B8] hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
