'use client'

import { motion } from 'motion/react'

// A template re-mounts on every navigation. The new page is set down like a course of brick:
// a short drop that settles. It never starts hidden, so nothing waits on the animation.
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div initial={{ y: -6 }} animate={{ y: 0 }} transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}>
      {children}
    </motion.div>
  )
}
