'use client';

import { motion, MotionConfig } from 'framer-motion';

export function MotionProvider({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function Reveal({ children, className, delay = 0, entrance = false }) {
  return (
    <motion.div className={className} data-reveal="" initial={{ opacity: 0, y: 12 }}
      {...(entrance ? { animate: { opacity: 1, y: 0 } } : { whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 'some' } })}
      transition={{ duration: 0.44, delay }}>
      {children}
    </motion.div>
  );
}
