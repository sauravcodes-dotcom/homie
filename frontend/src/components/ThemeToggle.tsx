'use client'

import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { laPhase } from '@/lib/la'
import { Icon } from './Icon'

type Choice = 'dark' | 'light' | 'la'
const NEXT: Record<Choice, Choice> = { dark: 'light', light: 'la', la: 'dark' }
const LABEL: Record<Choice, string> = { dark: 'Dark theme', light: 'Light theme', la: 'Follows daylight in LA' }

/** Light during the LA day, dark from dusk. Mirrors the inline script in layout.tsx. */
export const laTheme = () => (['day', 'dawn', 'golden'].includes(laPhase()) ? 'light' : 'dark')

function apply(choice: Choice) {
  document.documentElement.dataset.theme = choice === 'la' ? laTheme() : choice
  document.documentElement.dataset.themeChoice = choice
}

/** Cycles dark → light → "LA time" (switches itself at sunrise and dusk in Los Angeles). */
export function ThemeToggle() {
  const [choice, setChoice] = useState<Choice | null>(null)

  useEffect(() => {
    let saved: string | null = null
    try {
      saved = localStorage.getItem('homie-theme')
    } catch {
      /* private mode */
    }
    const initial: Choice =
      saved === 'light' || saved === 'dark' || saved === 'la'
        ? saved
        : window.matchMedia('(prefers-color-scheme: light)').matches
          ? 'light'
          : 'dark'
    setChoice(initial)
  }, [])

  // In LA mode, re-check every few minutes so the theme turns at sunset on its own.
  useEffect(() => {
    if (choice !== 'la') return
    const id = setInterval(() => apply('la'), 5 * 60_000)
    return () => clearInterval(id)
  }, [choice])

  const cycle = () => {
    const next = NEXT[choice ?? 'dark']
    apply(next)
    try {
      localStorage.setItem('homie-theme', next)
    } catch {
      /* not persisted */
    }
    setChoice(next)
  }

  return (
    <button
      type="button"
      onClick={cycle}
      aria-label={`${LABEL[choice ?? 'dark']}. Switch to ${LABEL[NEXT[choice ?? 'dark']].toLowerCase()}`}
      title={LABEL[choice ?? 'dark']}
      className="relative grid size-9 place-items-center overflow-hidden rounded-[3px] border border-[#f6e3cf]/25 text-[#f6e3cf]/85 hover:border-[#ffcc00]/70 hover:text-white"
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={choice ?? 'none'}
          className="grid place-items-center"
          initial={{ y: 14, rotate: -60 }}
          animate={{ y: 0, rotate: 0 }}
          exit={{ y: -14, rotate: 60 }}
          transition={{ duration: 0.25 }}
        >
          <Icon name={choice === 'light' ? 'moon' : choice === 'la' ? 'dusk' : 'sun'} />
        </motion.span>
      </AnimatePresence>
      {choice === 'la' && <span className="absolute right-1 bottom-1 size-1.5 rounded-[1px] bg-[#ffcc00]" aria-hidden />}
    </button>
  )
}
