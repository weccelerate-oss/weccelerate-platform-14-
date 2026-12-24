'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { useLanguage } from '@/lib/i18n';

const stepImages = [
  '/images/Cinematic_closeup_of_2k_202602191810.jpeg',
  '/images/Abstract_visualization_of_2k_202602191811.jpeg',
  '/images/A_hightech_digital_2k_202602191812.jpeg',
  '/images/Elegant_financial_growth_2k_202602191812.jpeg',
  '/images/Two_people_in_2k_202602191813.jpeg',
  '/images/Cinematic_closeup_of_2k_202602191810.jpeg',
  '/images/Abstract_visualization_of_2k_202602191811.jpeg',
];

// 7 steps: row1 = 2+1, row2 = 1+2, row3 = 3
const spanMap = ['md:col-span-2', '', '', 'md:col-span-2', 'md:col-span-2', '', 'md:col-span-3'];

interface StepData {
  id: string;
  title: string;
  text: string;
  highlights: string[];
  image: string;
  span: string;
}

function BentoCard({ step, index }: { step: StepData; index: number }) {
  const isFullWidth = step.span === 'md:col-span-3';
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ scale: 1.02 }}
      className={`on-dark relative group overflow-hidden rounded-sm border border-fg/15 cursor-default ${
        isFullWidth ? 'h-[220px] sm:h-[260px]' : 'h-[280px] sm:h-[320px]'
      }`}
    >
      <Image src={step.image} alt={step.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 50vw" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30 group-hover:from-black/70 group-hover:via-black/40 transition-all duration-500" />
      <div className="relative z-10 h-full flex flex-col justify-end p-6 sm:p-8">
        <div className="absolute top-5 right-5 sm:top-6 sm:right-6">
          <div className="w-10 h-10 rounded-sm bg-accent/33 border border-mark/30 backdrop-blur-sm flex items-center justify-center group-hover:bg-accent/55 transition-colors duration-500">
            <span className="text-mark font-bold text-sm">{step.id}</span>
          </div>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-fg mb-2 group-hover:text-fg transition-colors duration-300">{step.title}</h3>
        <p className={`text-fg/75 text-sm sm:text-[15px] leading-relaxed group-hover:text-fg/85 transition-colors duration-300 ${isFullWidth ? 'max-w-xl' : 'max-w-sm'}`}>{step.text}</p>
        {step.highlights.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {step.highlights.map((tag) => (
              <span key={tag} className="text-xs px-3 py-1 bg-accent/22 text-mark rounded-full border border-mark/30 font-medium">{tag}</span>
            ))}
          </div>
        )}
        <div className="absolute bottom-0 left-6 right-6 sm:left-8 sm:right-8 h-px bg-gradient-to-r from-transparent via-fg/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
    </motion.div>
  );
}

export default function BusinessTimeline() {
  const { t } = useLanguage();

  const steps: StepData[] = stepImages.map((image, i) => ({
    id: String(i + 1).padStart(2, '0'),
    title: t(`service.consulting.step${i + 1}.title`),
    text: t(`service.consulting.step${i + 1}.text`),
    highlights: [
      t(`service.consulting.step${i + 1}.h1`),
      t(`service.consulting.step${i + 1}.h2`),
      t(`service.consulting.step${i + 1}.h3`),
      t(`service.consulting.step${i + 1}.h4`),
    ],
    image,
    span: spanMap[i],
  }));

  return (
    <section className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-panel to-page" />
      <div className="container-corporate relative z-10 mb-12 sm:mb-16 text-center">
        <motion.span initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="inline-block text-mark text-sm font-bold mb-4">{t('service.consulting.timeline.tag')}</motion.span>
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-3xl sm:text-4xl md:text-5xl font-bold text-fg tracking-tight">{t('service.consulting.timeline.heading')}</motion.h2>
      </div>
      <div className="container-corporate relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {steps.map((step, index) => (
            <div key={step.id} className={step.span}>
              <BentoCard step={step} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
