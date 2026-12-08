'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { defaultEase, staggerItem } from './animationVariants';

export function MotionCard({
  children,
  className = '',
  delay = 0,
  hover = true,
  ...props
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div className={className} {...props}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      variants={staggerItem}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay, ease: defaultEase }}
      whileHover={hover ? { y: -4, transition: { duration: 0.2, ease: defaultEase } } : undefined}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
