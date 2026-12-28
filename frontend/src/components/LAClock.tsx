'use client'

import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { laNow, laPhase, laTimeLabel, PHASE_LABEL, type Phase } from '@/lib/la'

const DOT: Record<Phase, string> = {
  dawn: '#ffc9a0',
  day: '#ffe58a',
  golden: '#ffb347',
  dusk: '#ff6b5e',
  night: '#8fa2ff',
}

/** "6:42 pm in LA · golden hour". The 3D city on this page is lit to match. */
export function LAClock({ delay = 0 }: { delay?: number }) {
  const [now, setNow] = useState<{ label: string; phase: Phase } | null>(null)
  useEffect(() => {
    const tick = () => {
      const t = laNow()
      setNow({ label: laTimeLabel(t), phase: laPhase(t) })
    }
    tick()
    const id = setInterval(tick, 30_000)
    return () => clearInterval(id)
  }, [])
  if (!now) return null
  return (
    <motion.span
      initial={{ y: 8 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, delay }}
      className="inline-flex w-fit items-center gap-2 rounded-[3px] border border-[#f6e3cf]/25 bg-black/25 px-2.5 py-1 text-[12px] font-semibold text-[#f6e3cf]/90"
      title="The city behind this text is lit for the current time in Los Angeles"
    >
      <span className="size-2 rounded-[1px]" style={{ background: DOT[now.phase], color: DOT[now.phase] }} aria-hidden />
      {now.label} in LA · {PHASE_LABEL[now.phase]}
    </motion.span>
  )
}
