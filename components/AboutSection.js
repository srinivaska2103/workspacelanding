'use client';

import { motion, useReducedMotion } from 'framer-motion';
import {
  ChartNoAxesCombined,
  CircleCheck,
  ContactRound,
  LayoutDashboard,
  ListChecks,
  MessagesSquare,
  UsersRound,
} from 'lucide-react';

const leftFeatures = [
  { label: 'One centralized workspace', Icon: LayoutDashboard },
  { label: 'Clear project accountability', Icon: ListChecks },
  { label: 'Real-time collaboration', Icon: MessagesSquare },
];

const rightFeatures = [
  { label: 'Better team coordination', Icon: UsersRound },
  { label: 'Organized employee management', Icon: ContactRound },
  { label: 'Improved business visibility', Icon: ChartNoAxesCombined },
];

function FeatureCard({ label, Icon, direction = 'left', delay = 0 }) {
  const shouldReduceMotion = useReducedMotion();
  const initialX = shouldReduceMotion ? 0 : direction === 'left' ? -20 : direction === 'right' ? 20 : 0;
  const initialY = shouldReduceMotion ? 0 : direction === 'bottom' ? 18 : 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: initialX, y: initialY }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay, ease: 'easeOut' }}
      whileHover={shouldReduceMotion ? undefined : { y: -3 }}
      className="flex items-center gap-3.5 rounded-2xl border border-[#ece7f3] bg-white px-5 py-4 shadow-sm shadow-[#160e22]/5 transition-shadow hover:border-[#d5c6ee] hover:shadow-md"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f5eeff] text-[#7c16e8]">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className="text-sm font-semibold text-[#160e22]">{label}</span>
    </motion.div>
  );
}

export function AboutSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="bg-gradient-to-b from-[#faf8fd] via-[#f7f4fc] to-white py-20 md:py-28" id="about">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        {/* Centered Heading */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-xs font-bold tracking-widest text-[#7c16e8] uppercase">
            ABOUT FREELANCE TECH
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#160e22] sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
            Less Complexity. More Productivity.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#5c546a] sm:text-lg">
            Freelance Tech built Freelance Workspace to help businesses coordinate people,
            projects and daily operations in one place.
          </p>
        </motion.div>

        {/* Three-Column Layout */}
        <div className="mt-12 grid grid-cols-1 items-center gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-6">
          {/* Left Column: 3 Cards */}
          <div className="order-2 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:order-1 lg:col-span-3 lg:grid-cols-1">
            {leftFeatures.map((item, idx) => (
              <FeatureCard
                key={item.label}
                label={item.label}
                Icon={item.Icon}
                direction="left"
                delay={idx * 0.08}
              />
            ))}
          </div>

          {/* Center Column: Large 3D Duck Mascot */}
          <div className="order-1 flex flex-col items-center justify-center lg:order-2 lg:col-span-6">
            <div className="relative flex items-center justify-center">
              {/* Subtle purple glow underneath */}
              <div
                className="pointer-events-none absolute -bottom-3 h-16 w-3/4 rounded-full bg-[#7c16e8]/20 blur-2xl"
                aria-hidden="true"
              />
              <motion.img
                src="/about-mascot.png"
                alt="Freelance Workspace 3D duck mascot relaxing on a lime-green beanbag with an open book"
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { y: [0, -10, 0] }
                }
                transition={
                  shouldReduceMotion
                    ? undefined
                    : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
                }
                className="relative z-10 h-auto w-72 max-w-full object-contain sm:w-96 lg:w-[460px]"
              />
            </div>
          </div>

          {/* Right Column: 3 Cards */}
          <div className="order-3 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:order-3 lg:col-span-3 lg:grid-cols-1">
            {rightFeatures.map((item, idx) => (
              <FeatureCard
                key={item.label}
                label={item.label}
                Icon={item.Icon}
                direction="right"
                delay={idx * 0.08}
              />
            ))}
          </div>
        </div>

        {/* Bottom Centered Card */}
        <div className="mt-6 flex justify-center lg:mt-8">
          <div className="w-full max-w-xs">
            <FeatureCard
              label="Simplified daily operations"
              Icon={CircleCheck}
              direction="bottom"
              delay={0.15}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
