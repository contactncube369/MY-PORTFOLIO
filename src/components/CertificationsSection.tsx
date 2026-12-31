import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolio';
import { TiltCard } from './TiltCard';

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
          <p className="font-mono text-xs font-medium tracking-wider text-[#00F0FF]">
            05. Certifications
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Verified credentials & specialized training
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.07 }}
              className="h-full"
            >
              <TiltCard
                maxTilt={4}
                className="glass-panel glass-panel-hover flex h-full flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#00F0FF]/18 to-[#7C3AED]/25 text-[#00F0FF] shadow-[0_0_24px_rgba(0,240,255,0.16)]">
                      <Award className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-[11px] text-[#94A3B8]">
                      {cert.domain}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-semibold leading-snug text-white">
                    {cert.title}
                  </h3>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/8 pt-4 text-xs">
                  <span className="text-[#A7B3CA]">{cert.issuer}</span>
                  {cert.code && (
                    <span className="font-mono text-[#00F0FF]">{cert.code}</span>
                  )}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
