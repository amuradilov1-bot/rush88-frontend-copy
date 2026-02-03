'use client';

import type { ReactNode } from 'react';
import {
  AnimatePresence,
  motion,
  type Transition,
  type Variants,
} from 'framer-motion';

export const slideVariants: Variants = {
  initial: { x: 50, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  exit: { x: -50, opacity: 0 },
};

export type SlideTransitionProps = {
  viewKey: string;
  children: ReactNode;
  transition?: Transition;
};

export const SlideTransition = ({
  viewKey,
  children,
  transition = { duration: 0.2, ease: 'easeInOut' },
}: SlideTransitionProps) => (
  <AnimatePresence mode="wait">
    <motion.div
      key={viewKey}
      variants={slideVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={transition}
    >
      {children}
    </motion.div>
  </AnimatePresence>
);
