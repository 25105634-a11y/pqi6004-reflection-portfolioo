import { useState } from 'react'
import { ChevronDown, X, ArrowDown, Sparkles } from 'lucide-react'
import { goals } from '../data/portfolioData'

export default function HeroGoals() {
  const [active, setActive] = useState(null)
  const selected = active === null ? null : goals[active]
  return (
    <section id="top" className="hero-grid relative overflow-hidden">
      <div className="site-container relative py-20 sm:py-28">
        <div className="max-w-4xl">
          <div className="eyebrow mb-6"><Sparkles size={13} /> PQI6004 <span className="text-slate-300">•</span> DIGITAL REFLECTION PORTFOLIO</div>
          <h1 className="max-w-4xl text-4xl font-semibold leading-[1.12] tracking-[-.045em] text-slate-950 sm:text-6xl lg:text-[4.35rem]">Bridging Curriculum Theory <span className="text-indigo-600">&amp; Physics Pedagogy.</span></h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">Exploring how foundational curriculum frameworks, instructional design, and digital learning environments transform how I teach and inspire learners—first across education, then in the Physics classroom.</p>
          <a href="#reflections" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-indigo-700 hover:text-indigo-900">Explore my reflections <ArrowDown size={16} /></a>
        </div>
        <div className="mt-16 border-t border-slate-200/80 pt-7">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">MY THREE LEARNING GOALS</p>
              <p className="mt-2 text-sm text-slate-500">Click a goal to explore my process</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {goals.map((goal, index) => <button key={goal.title} onClick={() => setActive(active === index ? null : index)} className={`goal-pill ${active === index ? 'goal-pill-active' : ''}`}>
                <span className="font-mono text-[11px] text-indigo-600">0{index + 1}</span> {goal.title}<ChevronDown size={15} className={`transition-transform ${active === index ? 'rotate-180' : ''}`} />
              </button>)}
            </div>
          </div>
          {selected && <div className="relative mt-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-soft sm:p-8">
            <button onClick={() => setActive(null)} aria-label="Close learning goal" className="absolute right-4 top-4 rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-800"><X size={18} /></button>
            <p className="eyebrow mb-5">GOAL 0{active + 1} / HOW IT TOOK SHAPE</p>
            <div className="grid gap-6 md:grid-cols-3">
              {[['How I Formulated This Goal', selected.formulated], ['Challenges Faced', selected.challenge], ['How I Achieved It', selected.achieved]].map(([heading, text]) => <article key={heading}>
                <h3 className="text-sm font-semibold text-slate-900">{heading}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </article>)}
            </div>
          </div>}
        </div>
      </div>
    </section>
  )
}
