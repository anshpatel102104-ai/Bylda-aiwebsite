import { useEffect, useState, type FormEvent } from 'react'
import { AUDIENCES, CTA } from '../../data/site'
import { openAccess } from '../../lib/site-store'
import { usePauseAnimations, useReducedMotion } from '../../lib/prefs'

/** Audience word that rolls in place. Every word sits in one grid cell, so the line never reflows. */
function RollingWord({ suffix = '' }: { suffix?: string }) {
  const [i, setI] = useState(0)
  const reduced = useReducedMotion()
  const paused = usePauseAnimations()
  useEffect(() => {
    if (reduced || paused) return
    const id = window.setInterval(() => setI(n => (n + 1) % AUDIENCES.length), 2600)
    return () => window.clearInterval(id)
  }, [reduced, paused])
  return (
    <span className="roll" aria-live="off">
      {AUDIENCES.map((w, k) => (
        <span key={w} className="roll-word" data-state={k === i ? 'on' : k === (i - 1 + AUDIENCES.length) % AUDIENCES.length ? 'out' : 'in'} aria-hidden={k !== i}>
          {w}{suffix}
        </span>
      ))}
    </span>
  )
}

export function Hero() {
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const email = String(new FormData(e.currentTarget).get('email') ?? '')
    openAccess(email, 'hero')
  }
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="studio-kicker">Behavioral sales intelligence</p>
          <h1 id="hero-title" className="display-hero">
            <span>Know why</span>{' '}
            <span className="studio-hero-accent">revenue</span>{' '}
            <span>happens.</span>
          </h1>
          <p className="hero-lede">
            Bylda turns every sales call into behaviors, patterns and outcomes. Built for <RollingWord suffix="." />
          </p>
          <form className="hero-form" onSubmit={submit}>
            <label className="hero-label" htmlFor="hero-email">Work email</label>
            <input id="hero-email" name="email" type="email" autoComplete="email" placeholder="you@company.com" />
            <button type="submit" className="btn btn-ink">{CTA}</button>
          </form>
          <a className="reel-link" href="#showreel">
            <span className="reel-live" aria-hidden="true"><i /><i /><i /></span>
            Watch it run, no clicks needed
          </a>
        </div>
        <figure className="studio-product-frame">
          <div className="studio-product-label">
            <span>Studio dashboard</span>
            <span>Sample data</span>
          </div>
          <img
            src="/studio/share.jpg?v=bylda-3"
            alt="Bylda Studio’s coaching brief shows 25 missed chances to clarify objections, with sample calls to review and a team behavior breakdown."
            width={1440}
            height={960}
            fetchPriority="high"
          />
        </figure>
      </div>
    </section>
  )
}
