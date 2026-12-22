import type { CSSProperties } from 'react'

const BASE = import.meta.env.BASE_URL

/**
 * Wordmark fills. The chrome sweep is sampled from the official artwork and is
 * for dark surfaces; on light surfaces the same sweep is deepened to gunmetal so
 * the letters keep their contrast. Defined in tokens.css.
 */
const FILLS = {
  dark: 'var(--wordmark-gunmetal)',
  light: 'var(--wordmark-chrome)',
} as const

/** Official wordmark artwork, width / height. */
const WORDMARK_RATIO = 1108 / 251

/**
 * BYLDA, the official wordmark: traced from the logo artwork to /brand/bylda-wordmark.svg
 * and used as a mask over the chrome fill, so the custom letterforms (B and D spurs,
 * the long A crossbar) stay exact at every size.
 */
export function Wordmark({ tone = 'dark', height = 20, title = 'Bylda', className = '', style }: {
  tone?: keyof typeof FILLS; height?: number; title?: string | null; className?: string; style?: CSSProperties
}) {
  return (
    <span
      className={`wordmark ${className}`}
      role={title ? 'img' : undefined}
      aria-label={title ?? undefined}
      aria-hidden={title ? undefined : true}
      style={{
        // height is the cap height, as with the official artwork
        width: Math.round(height * WORDMARK_RATIO),
        height,
        background: FILLS[tone],
        ...style,
      }}
    />
  )
}

/** The official mark: chrome hex ribbon around the Phantom. Raster until a vector source exists. */
export function Mark({ size = 28, className = '', style }: { size?: number; className?: string; style?: CSSProperties }) {
  return (
    <img
      src={size > 64 ? `${BASE}brand/bylda-mark-375.webp` : `${BASE}brand/bylda-mark-128.webp`}
      alt="" width={Math.round(size * 333 / 375)} height={size}
      className={className} style={style} decoding="async"
    />
  )
}

/** Studio signature for the marketing preview. */
export function Logo({ tone = 'dark', height = 22, className = '' }: { tone?: keyof typeof FILLS; height?: number; className?: string }) {
  return (
    <svg className={`studio-signature ${className}`} style={{ height: height * 1.45, color: tone === 'light' ? 'var(--pearl-0)' : 'var(--ink)' }} viewBox="0 0 154 45" role="img" aria-label="Bylda">
      <g fill="currentColor" fillRule="evenodd">
        <path d="M46 4h7v12q2.7-4 8-4c14 0 14 23 0 23q-5.3 0-8-4v3.5h-7Zm7 19.5a5.6 5.9 0 1 0 11.2 0 5.6 5.9 0 1 0-11.2 0" />
        <path d="M70 12.5h7.6l5.2 14.2L88 12.5h7.2L85.5 37c-2.2 5.4-6.8 6.2-13 5.4V37c4.8.4 6.4-.6 6.6-3Z" />
        <path d="M96 4h7v30.5h-7Z" />
        <path d="M122 4h7v30.5h-7V31q-2.6 4-7.4 4c-14 0-14-23 0-23q4.8 0 7.4 4Zm-11 19.5a5.6 5.9 0 1 0 11.2 0 5.6 5.9 0 1 0-11.2 0" />
        <path d="M131 19.3q.9-7.4 11-7.4c7.4 0 10.7 3.2 10.7 9.6v13h-6.8V32q-2.5 3.2-7.8 3.2c-9.6 0-10.5-12-.9-13.6l8.4-1.3q0-3.6-4-3.6-3.2 0-3.9 2.6Zm14.7 5-5.8 1c-4 .7-3.8 5 .4 5 3.3 0 5.4-2.3 5.4-6Z" />
      </g>
      <g fill="var(--studio-accent,#8d2436)" transform="translate(2 0) skewX(-12)">
        <path d="M5 19 12 13V37L5 31Z" />
        <path d="M14.5 11 21.5 5V37H14.5Z" />
        <path d="M24 5 31 10V32L24 37Z" />
        <path d="M33.5 13 40 19V24L33.5 30Z" />
      </g>
    </svg>
  )
}
