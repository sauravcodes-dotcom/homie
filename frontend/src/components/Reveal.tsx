'use client'

import { motion } from 'motion/react'

/** Sets content down as it scrolls into view: a short drop that settles, like a course of
 *  brick being laid. Always visible; only its position animates. */
export function Reveal({
  children,
  delay = 0,
  className,
  y = 14,
}: {
  children: React.ReactNode
  delay?: number
  className?: string
  y?: number
}) {
  return (
    <motion.div
      className={className}
      initial={{ y: -y }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}
