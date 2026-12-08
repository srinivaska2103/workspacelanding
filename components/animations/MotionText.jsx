'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { fadeInUp } from './animationVariants';

export function MotionText({
  children,
  className = '',
  as = 'div',
  delay = 0,
  entrance = false,
  ...props
}) {
  const shouldReduceMotion = useReducedMotion();
  const Component = motion[as] || motion.div;

  if (shouldReduceMotion) {
    const Tag = as;
    return (
      <Tag className={className} {...props}>
        {children}
      </Tag>
    );
  }

  return (
    <Component
      variants={fadeInUp}
      initial="hidden"
      {...(entrance
        ? { animate: 'visible' }
        : { whileInView: 'visible', viewport: { once: true, amount: 0.2 } })}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      {...props}
    >
      {children}
    </Component>
  );
}
