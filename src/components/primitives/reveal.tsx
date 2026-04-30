import { motion, type HTMLMotionProps } from 'framer-motion';
import type { ReactNode } from 'react';

interface RevealProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: ReactNode;
  delay?: number;
  y?: number;
  duration?: number;
}

export function Reveal({ children, delay = 0, y = 16, duration = 0.6, ...rest }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration, ease: [0.16, 1, 0.3, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function Stagger({
  children,
  delay = 0.1,
  step = 0.07,
}: {
  children: ReactNode[];
  delay?: number;
  step?: number;
}) {
  return (
    <>
      {children.map((c, i) => (
        <Reveal key={i} delay={delay + i * step}>
          {c}
        </Reveal>
      ))}
    </>
  );
}
