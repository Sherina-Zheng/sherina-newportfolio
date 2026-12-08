'use client'
import { useRef, useState } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { Bullet } from '../../components/Station'

const socials = [
  { letter: 'E', color: '#0039A6', label: 'Email',    value: 'zhengsherina@gmail.com', href: 'mailto:zhengsherina@gmail.com' },
  { letter: 'L', color: '#A7A9AC', label: 'LinkedIn', value: '/in/sherina-zheng',      href: 'https://www.linkedin.com/in/sherina-zheng-48b287224/' },
  { letter: 'T', color: '#00933C', label: 'Phone',    value: '+1 (347) 506-7548',      href: 'tel:+13475067548' },
]

const ease = [0.16, 1, 0.3, 1]

/* Scroll story, Apple-style:
   1. "Let's talk." fills the screen, then zooms toward you and dissolves.
   2. The question and "My inbox is open." emerge in its place.
   3. The contact panel grows from a small rounded card into the full page. */
export default function ContactPage() {
  const reduce = useReducedMotion()

  const heroRef = useRef(null)
  const { scrollYProgress: hpRaw } = useScroll({ target: heroRef, offset: ['start start', 'end end'] })
  // computed in JS (not the browser's native scroll timeline) so the end state holds after the range
  const hp = useTransform(hpRaw, v => Math.min(1, Math.max(0, v)))
  const titleScale = useTransform(hp, [0, 0.4], reduce ? [1, 1] : [1, 2.6])
  const titleOpacity = useTransform(hp, [0.1, 0.36], reduce ? [1, 1] : [1, 0])
  const titleBlur = useTransform(hp, [0.12, 0.36], reduce ? ['blur(0px)', 'blur(0px)'] : ['blur(0px)', 'blur(12px)'])
  const qOpacity = useTransform(hp, [0.4, 0.58], reduce ? [1, 1] : [0, 1])
  const qY = useTransform(hp, [0.4, 0.58], reduce ? [0, 0] : [60, 0])
  const inboxOpacity = useTransform(hp, [0.6, 0.78], reduce ? [1, 1] : [0, 1])
  const inboxScale = useTransform(hp, [0.6, 0.85], reduce ? [1, 1] : [0.7, 1])
  const cueOpacity = useTransform(hp, [0, 0.12], [1, 0])

  const stageRef = useRef(null)
  const { scrollYProgress: spRaw } = useScroll({ target: stageRef, offset: ['start end', 'start 15%'] })
  const sp = useTransform(spRaw, v => Math.min(1, Math.max(0, v)))
  const panelScale = useTransform(sp, [0, 1], reduce ? [1, 1] : [0.82, 1])
  const panelRadius = useTransform(sp, [0, 1], reduce ? [0, 0] : [56, 0])
  const panelY = useTransform(sp, [0, 1], reduce ? [0, 0] : [80, 0])

  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    setError('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('send failed')
      setSent(true)
      setForm({ name: '', email: '', message: '' })
    } catch {
      setError('That didn’t go through. Please email me directly at zhengsherina@gmail.com.')
    } finally {
      setSending(false)
    }
  }

  const rowIn = i => ({
    initial: reduce ? false : { opacity: 0, x: -48, scale: 0.96 },
    whileInView: { opacity: 1, x: 0, scale: 1 },
    viewport: { once: true, amount: 0.6 },
    transition: { delay: i * 0.08, type: 'spring', stiffness: 260, damping: 24 },
  })

  return (
    <>
      {/* ── 1–2: the zooming sign ── */}
      <section ref={heroRef} className="ct-hero" aria-label="Let’s talk">
        <div className="ct-sticky">
          <p className="ct-where">Contact · Long Island City, Queens</p>

          <motion.div className="ct-title" style={{ scale: titleScale, opacity: titleOpacity, filter: titleBlur }}>
            <Bullet letter="S" color="var(--me)" size="xl" />
            <h1>Let&rsquo;s talk.</h1>
          </motion.div>

          <div className="ct-next">
            <motion.p className="ct-q" style={{ opacity: qOpacity, y: qY }}>
              Hiring a Product Owner, want to collaborate, or just want to say hi?
            </motion.p>
            <motion.p className="ct-inbox" style={{ opacity: inboxOpacity, scale: inboxScale }}>
              My inbox is open.
            </motion.p>
          </div>

          <motion.span className="ct-cue" style={{ opacity: cueOpacity }} aria-hidden="true">Scroll ↓</motion.span>
        </div>
      </section>

      {/* ── 3: the panel expands ── */}
      <section ref={stageRef} className="ct-stage">
        <motion.div className="ct-panel" style={{ scale: panelScale, borderRadius: panelRadius, y: panelY }}>
          <div className="wrap contact-grid">
            <motion.div initial={reduce ? false : { opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.8, ease }}>
              <h2 className="contact-h">Send a message</h2>
              {sent ? (
                <div className="sent" role="status">
                  <span className="bul bul-lg" style={{ background: '#00933C' }}>✓</span>
                  <div>
                    <p className="sent-t">Message sent.</p>
                    <p className="sent-p">Thanks! I&rsquo;ll get back to you within a day or two.</p>
                    <button className="ride ghost" onClick={() => setSent(false)}>Send another</button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  {[
                    ['name', 'Name', 'text', 'name', 'Your name'],
                    ['email', 'Email', 'email', 'email', 'you@company.com'],
                  ].map(([k, label, type, ac, ph], i) => (
                    <motion.label key={k} className="field" {...rowIn(i)}>
                      <span>{label}</span>
                      <input type={type} required autoComplete={ac} placeholder={ph} value={form[k]} onChange={e => setForm(f => ({ ...f, [k]: e.target.value }))} />
                    </motion.label>
                  ))}
                  <motion.label className="field" {...rowIn(2)}>
                    <span>Message</span>
                    <textarea required rows={6} placeholder="What are you hiring for or working on?" value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} />
                  </motion.label>
                  <motion.div className="form-row" {...rowIn(3)}>
                    <button type="submit" className="ride" disabled={sending}>{sending ? 'Sending…' : 'Send message'}</button>
                    {error && <p className="form-error" role="alert">{error}</p>}
                  </motion.div>
                </form>
              )}
            </motion.div>

            <aside>
              <motion.h2 className="contact-h" initial={reduce ? false : { opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.8, ease }}>Find me here</motion.h2>
              <div className="board">
                {socials.map((s, i) => (
                  <motion.a key={s.label} href={s.href} target={s.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="board-row contact-row" {...rowIn(i)}>
                    <Bullet letter={s.letter} color={s.color} size="lg" />
                    <span className="board-k">{s.label}</span>
                    <span className="contact-v">{s.value}{s.href.startsWith('http') ? ' ↗' : ''}</span>
                  </motion.a>
                ))}
              </div>
              <motion.div className="status-card"
                initial={reduce ? false : { clipPath: 'inset(0 100% 0 0)' }} whileInView={{ clipPath: 'inset(0 0% 0 0)' }}
                viewport={{ once: true, amount: 0.8 }} transition={{ duration: 0.9, ease, delay: 0.2 }}>
                <span className="here">Now boarding</span>
                <p>Open to full-time product roles and interesting collaborations. I usually reply within 24–48 hours.</p>
              </motion.div>
            </aside>
          </div>
        </motion.div>
      </section>

      <style>{`
        /* hero: a tall section whose inner screen stays pinned while you scroll */
        .ct-hero { position: relative; height: 240vh; background: var(--black); color: #fff; }
        .ct-sticky { position: sticky; top: 0; height: 100svh; overflow: hidden; display: grid; place-items: center; padding: 64px var(--pad) 0; }
        .ct-where { position: absolute; top: calc(64px + 28px); left: var(--pad); font: 500 15px var(--sans); color: #cfcfcf; }
        .ct-title { grid-area: 1 / 1; display: flex; align-items: center; gap: clamp(16px, 2vw, 28px); will-change: transform, opacity, filter; }
        .ct-title h1 { font: 900 clamp(64px, 13vw, 200px)/.88 var(--sans); letter-spacing: -.05em; white-space: nowrap; }
        .ct-next { grid-area: 1 / 1; text-align: center; width: min(1100px, 100%); pointer-events: none; }
        .ct-q { font: 800 clamp(26px, 3.6vw, 52px)/1.15 var(--sans); letter-spacing: -.035em; max-width: 18em; margin: 0 auto; }
        .ct-inbox { margin-top: .5em; font: 900 clamp(44px, 7vw, 108px)/.95 var(--sans); letter-spacing: -.05em; color: var(--yellow); }
        .ct-cue { position: absolute; bottom: 28px; left: 50%; transform: translateX(-50%); font: 800 13px var(--sans); letter-spacing: .16em; text-transform: uppercase; color: #bdbdbd; }

        /* stage: cream panel grows out of the black */
        .ct-stage { background: var(--black); padding-bottom: 0; }
        .ct-panel { background: var(--tile); color: var(--ink); padding: clamp(64px, 10vh, 112px) 0; transform-origin: 50% 0; will-change: transform; overflow: hidden; }

        .contact-grid { display: grid; grid-template-columns: 1.2fr 1fr; gap: clamp(36px, 6vw, 96px); align-items: start; }
        .contact-h { font: 900 clamp(28px, 2.6vw, 40px)/1 var(--sans); letter-spacing: -.04em; margin-bottom: 24px; }
        .contact-form { display: grid; gap: 20px; }
        .field input, .field textarea { transition: border-color .2s, box-shadow .2s, transform .4s var(--spring); }
        .field input:focus, .field textarea:focus { transform: scale(1.015); }
        .form-row { display: flex; flex-wrap: wrap; align-items: center; gap: 16px; }
        .form-error { font: 800 15px/1.4 var(--sans); color: #B3261E; }
        .contact-row { grid-template-columns: 52px 110px 1fr; color: var(--ink); text-decoration: none; }
        .contact-row:hover .contact-v { text-decoration: underline; text-underline-offset: 5px; }
        .contact-v { font: 800 clamp(17px, 1.5vw, 21px)/1.3 var(--sans); overflow-wrap: anywhere; }
        .status-card { margin-top: 28px; background: var(--black); color: #fff; padding: 22px 24px; }
        .status-card p { margin-top: 12px; font: 500 17px/1.55 var(--sans); }
        .sent { display: flex; gap: 18px; align-items: flex-start; border: 2px solid var(--ink); background: #fff; padding: 24px; }
        .sent-t { font: 900 30px/1 var(--sans); letter-spacing: -.03em; }
        .sent-p { font: 500 17px/1.5 var(--sans); margin: 8px 0 18px; }

        @media (max-width: 900px) {
          .contact-grid { grid-template-columns: 1fr; }
          .contact-row { grid-template-columns: 52px 1fr; }
          .ct-hero { height: 200vh; }
          .ct-title h1 { font-size: clamp(52px, 17vw, 96px); }
        }
        @media (prefers-reduced-motion: reduce) {
          .ct-hero { height: auto; }
          .ct-sticky { position: relative; height: auto; min-height: 70svh; gap: 32px; padding-bottom: 48px; }
          .ct-title, .ct-next { grid-area: auto; }
          .ct-cue { display: none; }
        }
      `}</style>
    </>
  )
}
