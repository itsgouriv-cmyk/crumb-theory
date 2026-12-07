import { motion } from 'motion/react';
import { ABOUT_CONTENT } from '../data/siteContent';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-16 py-20 sm:py-28 bg-[#F2EAE0]/50 border-b border-[#E3D8CA]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="aspect-[4/3] overflow-hidden bg-[#EAE0D2]">
              <ResilientImage
                src={ABOUT_CONTENT.image}
                fallbackSrc={ABOUT_CONTENT.fallbackImage}
                alt={ABOUT_CONTENT.imageAlt}
                fallbackTitle="Crumb Theory Home Kitchen"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6D5547] mb-2.5">
              {ABOUT_CONTENT.eyebrow}
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold text-[#2C1E16] tracking-tight mb-5"
              style={{ textWrap: 'balance' }}
            >
              {ABOUT_CONTENT.heading}
            </h2>

            <div className="space-y-4 text-base text-[#6D5547] leading-[1.7] max-w-[60ch]">
              {ABOUT_CONTENT.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 pt-8 border-t border-[#D4C5B4] grid grid-cols-1 sm:grid-cols-3 gap-6">
              {ABOUT_CONTENT.pillars.map((pillar) => (
                <div key={pillar.title}>
                  <h3 className="font-display text-base font-semibold text-[#2C1E16] mb-1">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#6D5547] leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
