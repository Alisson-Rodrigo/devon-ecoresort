/* Adapted from FORME by Somnath Khadanga (MIT). See licenses/FORME-MIT.txt. */
'use client';
import { motion } from 'motion/react';
export function Reveal({
  children,
  className = '',
  staticContent = false,
}: {
  children: React.ReactNode;
  className?: string;
  staticContent?: boolean;
}) {
  if (staticContent) return <div className={className}>{children}</div>;
  return (
    <motion.div
      data-forme-reveal=""
      className={className}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
