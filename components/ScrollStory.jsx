'use client'
import { tm } from '../lib/tm'
import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { Bullet } from './Station'

// Shared Apple-style scroll intro used on Work, About and case pages (Contact has its own copy).
// 1. The title fills a pinned black screen, then zooms toward you and dissolves.
// 2. The lede and tags emerge in its place.
// Progress is clamped in JS so end states hold once you scroll past (the browser's native
// scroll timeline snaps back to the first frame).
const clamp = v => Math.min(1, Math.max(0, v))

export function ScrollHero({ where, title, bullet, color = 'var(--me)', lede, tags = [], breakAfter, footnote }) {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const p = useTransform(scrollYProgress, clamp)
  const still = (a, b) => (reduce ? [b, b] : [a, b])

  const titleScale = useTransform(p, [0, 0.45], reduce ? [1, 1] : [1, 2.4])
  const titleOpacity = useTransform(p, [0.1, 0.4], reduce ? [1, 1] : [1, 0])
  const titleBlur = useTransform(p, [0.12, 0.4], reduce ? ['blur(0px)', 'blur(0px)'] : ['blur(0px)', 'blur(12px)'])
  const ledeOpacity = useTransform(p, [0.42, 0.62], still(0, 1))
  const ledeY = useTransform(p, [0.42, 0.62], still(60, 0))
  const tagsOpacity = useTransform(p, footnote ? [0.7, 0.88] : [0.58, 0.8], still(0, 1))
  const tagsScale = useTransform(p, footnote ? [0.7, 0.92] : [0.58, 0.85], still(0.8, 1))
  const noteOpacity = useTransform(p, [0.5, 0.68], still(0, 1))
  const noteY = useTransform(p, [0.5, 0.68], still(40, 0))
  const cueOpacity = useTransform(p, [0, 0.12], [1, 0])

  return (
    <section ref={ref} className={`ss-hero ${reduce ? 'ss-static' : ''}`} aria-label={title}>
      <div className="ss-sticky">
        {where && <p className="ss-where">{where}</p>}
        <motion.div className="ss-title" style={{ scale: titleScale, opacity: titleOpacity, filter: titleBlur }}>
          {bullet && <Bullet letter={bullet} color={color} size="xl" />}
          <h1>{tm(title)}</h1>
        </motion.div>
        <div className="ss-next">
          {lede && <motion.p className="ss-lede" style={{ opacity: ledeOpacity, y: ledeY }}>{lede}</motion.p>}
          {footnote && <motion.p className="ss-note" style={{ opacity: noteOpacity, y: noteY }}>{footnote}</motion.p>}
          {tags.length > 0 && (
            <motion.div className="ss-tags" style={{ opacity: tagsOpacity, scale: tagsScale }}>
              {tags.map((t, i) => [
                <span key={t.label}><Bullet letter={t.letter} color={t.color} text={t.text} size="md" />{tm(t.label)}</span>,
                i + 1 === breakAfter && <i key="break" className="ss-break" aria-hidden="true" />,
              ])}
            </motion.div>
          )}
        </div>
        <motion.span className="ss-cue" style={{ opacity: cueOpacity }} aria-hidden="true">Scroll ↓</motion.span>
      </div>
    </section>
  )
}

// Content panel that grows from a small rounded card into the full page as it scrolls in.
export function ExpandPanel({ children }) {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 15%'] })
  const p = useTransform(scrollYProgress, clamp)
  const scale = useTransform(p, [0, 1], reduce ? [1, 1] : [0.82, 1])
  const radius = useTransform(p, [0, 1], reduce ? [0, 0] : [56, 0])
  const y = useTransform(p, [0, 1], reduce ? [0, 0] : [80, 0])
  return (
    <div ref={ref} className="ss-stage">
      <motion.div className="ss-panel" style={{ scale, borderRadius: radius, y }}>{children}</motion.div>
    </div>
  )
}
