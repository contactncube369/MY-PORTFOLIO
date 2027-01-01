import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolio';

const CERT_COLORS = [
  'text-[#FF6B8B]',
  'text-[#FFB347]',
  'text-[#34D399]',
  'text-[#38BDF8]',
  'text-[#C084FC]',
];

export function CertificationsSection() {
  return (
    <section id="certifications" className="relative scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs font-medium tracking-wider text-[#C084FC]">
            05. Certifications
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FAF7F2] sm:text-4xl">
            Verified credentials & specialized training
          </h2>
        </motion.div>

        {/* Open Horizontal Credential Rows (zero cards or squares) */}
        <div className="mt-12 border-t border-white/10">
          {CERTIFICATIONS.map((cert, idx) => {
            const colorClass = CERT_COLORS[idx % CERT_COLORS.length];
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="group grid grid-cols-1 gap-2 border-b border-white/10 py-6 transition-transform duration-200 hover:translate-x-1 md:grid-cols-12 md:items-center md:gap-6"
              >
                <div className="flex items-start gap-3.5 md:col-span-6">
                  <Award className={`mt-0.5 h-5 w-5 shrink-0 ${colorClass}`} />
                  <h3 className="font-display text-lg font-semibold leading-snug text-[#FAF7F2]">
                    {cert.title}
                  </h3>
                </div>

                <p className="pl-8.5 text-sm text-[#B8B0C0] md:col-span-3 md:pl-0">
                  {cert.issuer}
                </p>

                <div className="flex items-center gap-3 pl-8.5 font-mono text-xs md:col-span-3 md:justify-end md:pl-0">
                  <span className="text-[#9E95A8]">{cert.domain}</span>
                  {cert.code && (
                    <>
                      <span aria-hidden="true" className="text-white/25">·</span>
                      <span className={colorClass}>{cert.code}</span>
                    </>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
