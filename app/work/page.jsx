import Link from 'next/link'
import { tm } from '../../lib/tm'
import { projects } from '../../lib/projects'
import { Bullet } from '../../components/Station'
import { ScrollHero, ExpandPanel } from '../../components/ScrollStory'
import Reveal from '../../components/Reveal'

export const metadata = { title: 'Line map — Sherina Zheng' }

// A strip map, like the ones above subway doors: every project is a stop on one line.
export default function WorkPage() {
  const gradient = `linear-gradient(90deg, ${projects.map((p, i) => `${p.line} ${(i / projects.length) * 100}% ${((i + 1) / projects.length) * 100}%`).join(', ')})`
  const vGradient = gradient.replace('90deg', '180deg')

  return (
    <>
      <ScrollHero
        where="Work · every stop so far"
        title="Line map"
        bullet="S"
        lede="Products I’ve owned, operated and designed, from manufacturing software to payments. Pick a stop to get off and look around."
        tags={projects.map(p => ({ letter: p.bullet, color: p.line, label: p.title }))}
        breakAfter={3}
      />

      <ExpandPanel>
      <section className="strip-sec">
        <div className="wrap">
          <Reveal className="strip" style={{ '--n': projects.length }}>
            <div className="strip-track" style={{ '--g': gradient, '--vg': vGradient }} aria-hidden="true" />
            <ol className="strip-stops">
              {projects.map((p, i) => (
                <li key={p.slug} className="strip-stop rv" style={{ '--line': p.line, '--i': i + 1 }}>
                  <span className={`strip-dot ${i === 0 ? 'now' : ''}`} aria-hidden="true" />
                  <Link href={`/work/${p.slug}`} className="strip-card">
                    <span className="strip-meta"><Bullet letter={p.bullet} color={p.line} size="sm" />{p.year}</span>
                    <span className="strip-title">{tm(p.title)}</span>
                    <span className="strip-sub">{p.subtitle}</span>
                    <span className="strip-role">{p.role}</span>
                    {i === 0 && <span className="here">You are here</span>}
                    <span className="strip-go">Get off here →</span>
                  </Link>
                </li>
              ))}
            </ol>
          </Reveal>
          <p className="strip-note">Direction of travel: newest stop first. CognitMES™ is in progress; the others have shipped.</p>
        </div>
      </section>
      </ExpandPanel>

      <section className="dark-band">
        <div className="wrap work-cta">
          <h2 className="sec-title light">Hiring a Product Owner?</h2>
          <div className="work-cta-actions">
            <Link href="/contact" className="ride">Get in touch</Link>
            <Link href="/about" className="ride ghost on-black">About me</Link>
          </div>
        </div>
      </section>

      <style>{`
        .strip-sec { padding: clamp(64px, 10vh, 112px) 0; background-image: linear-gradient(rgba(15,15,15,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(15,15,15,.06) 1px, transparent 1px); background-size: 120px 60px; }
        .strip { position: relative; }
        .strip-track { position: absolute; left: 0; right: 0; top: 13px; height: 16px; border-radius: 8px; background: var(--g); }
        .strip-stops { list-style: none; display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); gap: 20px; position: relative; }
        .strip-dot { display: block; width: 42px; height: 42px; border-radius: 50%; background: #fff; border: 8px solid var(--ink); margin-bottom: 22px; }
        .strip-dot.now { background: var(--yellow); }
        .strip-card { display: flex; flex-direction: column; align-items: flex-start; gap: 10px; color: var(--ink); text-decoration: none; padding-right: 8px; }
        .strip-meta { display: inline-flex; align-items: center; gap: 10px; font: 800 14px var(--sans); letter-spacing: .06em; }
        .strip-title { font: 900 clamp(28px, 2.6vw, 40px)/.95 var(--sans); letter-spacing: -.04em; }
        .strip-sub { font: 500 16px/1.45 var(--sans); color: #333; }
        .strip-role { font: 800 14px var(--sans); color: var(--ink); border-left: 4px solid var(--line); padding-left: 8px; }
        .strip-go { margin-top: 6px; font: 800 15px var(--sans); border-bottom: 3px solid var(--line); padding-bottom: 2px; }
        .strip-card:hover .strip-title { text-decoration: underline; text-decoration-thickness: 5px; text-underline-offset: 6px; text-decoration-color: var(--line); }
        /* arrival: the line draws left to right, then each stop pops on */
        .reveal.armed .strip-track { clip-path: inset(0 100% 0 0 round 8px); transition: clip-path 1.1s cubic-bezier(.65,0,.35,1); }
        .reveal.in .strip-track { clip-path: inset(0 0 0 0 round 8px); }

        /* hover: the stop you point at grows, the others step back */
        .strip-stop { position: relative; }
        .strip-dot { transition: transform .45s var(--spring), background .3s ease, opacity .3s ease; }
        .strip-card { transform-origin: top left; transition: transform .5s var(--spring), opacity .3s ease; }
        @media (hover: hover) and (prefers-reduced-motion: no-preference) {
          .strip-stops:hover .strip-stop:not(:hover) .strip-card, .strip-stops:hover .strip-stop:not(:hover) .strip-dot { opacity: .4; }
          .strip-stop:hover { z-index: 2; }
          .strip-stop:hover .strip-dot { transform: scale(1.45); background: var(--line); }
          .strip-stop:hover .strip-card { transform: scale(1.1) translateY(-4px); }
          .strip-stop:hover .strip-meta .bul { transform: scale(1.3) rotate(-10deg); }
          .strip-stop:hover .strip-go { border-bottom-width: 6px; }
        }
        .strip-note { margin-top: 48px; font: 500 15px/1.5 var(--sans); color: #444; }
        .work-cta { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 24px; }
        .work-cta .sec-title { margin: 0; }
        .work-cta-actions { display: flex; flex-wrap: wrap; gap: 12px; }
        @media (max-width: 900px) {
          .strip-track { left: 13px; right: auto; top: 0; bottom: 0; width: 16px; height: auto; background: var(--vg); }
          .strip-stops { grid-template-columns: 1fr; gap: 44px; }
          .strip-stop { display: grid; grid-template-columns: 42px 1fr; gap: 20px; }
          .strip-dot { margin: 0; }
          .reveal.armed .strip-track { clip-path: inset(0 0 100% 0 round 8px); }
          .reveal.in .strip-track { clip-path: inset(0 0 0 0 round 8px); }
        }
      `}</style>
    </>
  )
}
