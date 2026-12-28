'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { Suspense, useEffect, useState } from 'react'
import { ErrorNote } from '@/components/Bits'
import { post, type CodeRequest, type Session } from '@/lib/api'
import { useAuth } from '@/lib/auth'

function LoginForm() {
  const { user, loading, completeSignIn } = useAuth()
  const router = useRouter()
  const param = useSearchParams().get('next')
  const next = param && param.startsWith('/') && !param.startsWith('//') ? param : '/discover'
  const [step, setStep] = useState<'email' | 'code'>('email')
  const [email, setEmail] = useState('')
  // Prefilled from the home page's sign-in arch, which leaves the address in session storage.
  useEffect(() => {
    try {
      const e = sessionStorage.getItem('homie-login-email')
      sessionStorage.removeItem('homie-login-email')
      if (e && /^[^\s@]{1,64}@[^\s@]{1,120}$/.test(e)) setEmail(e)
    } catch {
      /* storage blocked */
    }
  }, [])
  const [code, setCode] = useState('')
  const [demoCode, setDemoCode] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [cooldown, setCooldown] = useState(0)
  const [resent, setResent] = useState(false)

  // Count down before another code can be requested (the API enforces 30 s too).
  useEffect(() => {
    if (cooldown <= 0) return
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000)
    return () => clearTimeout(t)
  }, [cooldown])

  useEffect(() => {
    if (!loading && user) router.replace(user.has_profile ? next : '/onboarding')
  }, [loading, user, next, router])

  const run = async (fn: () => Promise<void>) => {
    setBusy(true)
    setError(null)
    try {
      await fn()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Try again.')
    } finally {
      setBusy(false)
    }
  }

  const sendCode = (e: React.FormEvent) => {
    e.preventDefault()
    if (!/@usc\.edu$/i.test(email.trim())) {
      setError('Use your @usc.edu email address.')
      return
    }
    void run(async () => {
      const res = await post<CodeRequest>('/auth/request-code', { email })
      setEmail(res.email)
      setDemoCode(res.demo_code)
      setStep('code')
      setCooldown(30)
    })
  }

  const resend = () =>
    void run(async () => {
      const res = await post<CodeRequest>('/auth/request-code', { email })
      setDemoCode(res.demo_code)
      setCode('')
      setResent(true)
      setCooldown(30)
    })

  const verify = (e: React.FormEvent) => {
    e.preventDefault()
    void run(async () => {
      const res = await post<Session>('/auth/verify', { email, code: code.trim() })
      completeSignIn(res.token, res.user)
    })
  }

  if (step === 'code') {
    return (
      <form onSubmit={verify} className="grid gap-5 px-7 pb-8 sm:px-9">
        <div>
          <h1 className="display text-center text-[2.6rem]">Enter your code.</h1>
          {demoCode ? (
            <div className="mt-4 rounded-[4px] border border-dashed border-line bg-surface-2 p-4 text-sm leading-relaxed">
              <p className="font-semibold">Demo mode: email delivery is not set up yet.</p>
              <p className="mt-1 text-ink-soft">
                Your code for {email} is{' '}
                <span className="display text-2xl font-bold tracking-widest text-accent">{demoCode}</span>
              </p>
            </div>
          ) : (
            <p className="mt-3 text-ink-soft">
              We emailed a 6-digit code to <strong className="text-ink">{email}</strong>. It expires in
              10 minutes. Check your spam or junk folder if it is not in your inbox within a minute.
            </p>
          )}
        </div>
        <div>
          <label htmlFor="code" className="label">6-digit code</label>
          <input
            id="code"
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="\d{6}"
            maxLength={6}
            required
            autoFocus
            className="input display py-4 text-center text-4xl tracking-[0.4em]"
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
          />
        </div>
        <ErrorNote message={error} />
        <button type="submit" className="btn btn-gold py-3.5" disabled={busy || code.length !== 6}>
          {busy ? 'Signing in…' : 'Sign in'}
        </button>
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
          <button
            type="button"
            className="font-semibold text-accent disabled:text-ink-soft"
            disabled={busy || cooldown > 0}
            onClick={resend}
          >
            {cooldown > 0 ? `Resend code in ${cooldown}s` : 'Resend code'}
          </button>
          <button
            type="button"
            className="font-semibold text-accent"
            onClick={() => {
              setStep('email')
              setCode('')
              setError(null)
              setResent(false)
            }}
          >
            Use a different email
          </button>
        </div>
        {resent && cooldown > 0 && <p className="text-sm text-ink-soft">A new code is on its way. Only the newest code works.</p>}
      </form>
    )
  }

  return (
    <form onSubmit={sendCode} className="grid gap-5 px-7 pb-8 sm:px-9" noValidate>
      <div>
        <h1 className="display text-center text-[2.6rem]">Trojans only.</h1>
        <p className="mt-3 text-ink-soft">
          HOMIE is only for USC students. Enter your @usc.edu email and we will send a 6-digit code.
          No password.
        </p>
      </div>
      <div>
        <label htmlFor="email" className="label">USC email</label>
        <input
          id="email"
          type="email"
          inputMode="email"
          required
          autoFocus
          autoComplete="email"
          placeholder="ttrojan@usc.edu"
          className="input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <ErrorNote message={error} />
      <button type="submit" className="btn btn-gold py-3.5" disabled={busy}>
        {busy ? 'Sending code…' : 'Send code'}
      </button>
    </form>
  )
}

export default function LoginPage() {
  return (
    <div className="brick brick-lg -mb-24">
      <div className="shell grid min-h-[78dvh] place-items-center py-14">
        {/* A doorway in the wall: only Trojans past this point. */}
        <div className="lintel arch relative w-full max-w-md border-x p-3">
          <span
            className="lintel absolute top-0 left-1/2 z-10 h-11 w-12 -translate-x-1/2 -translate-y-1 border-x"
            style={{ clipPath: 'polygon(0 0, 100% 0, 82% 100%, 18% 100%)' }}
            aria-hidden
          />
          <div className="arch overflow-hidden bg-surface pt-24 text-ink shadow-[inset_0_18px_40px_-16px_rgba(0,0,0,0.6)]">
            <Suspense>
              <LoginForm />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  )
}
