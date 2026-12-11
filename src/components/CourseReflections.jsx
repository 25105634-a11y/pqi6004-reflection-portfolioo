import { useState } from 'react'
import { X, BookOpen, ArrowUpRight } from 'lucide-react'
import { reflections } from '../data/portfolioData'

const icons = ['◎', '⌗', '↗', '◇']
const tints = ['bg-indigo-50 text-indigo-700', 'bg-sky-50 text-sky-700', 'bg-amber-50 text-amber-700', 'bg-emerald-50 text-emerald-700']

function ReflectionDialog({ reflection, index, onClose }) {
  if (!reflection) return null
  return <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
    <article className="modal-panel max-h-[90vh] overflow-y-auto p-6 sm:p-9" role="dialog" aria-modal="true" aria-labelledby="reflection-title">
      <button onClick={onClose} aria-label="Close reflection" className="modal-close"><X size={19} /></button>
      <p className="eyebrow">COURSE REFLECTION / 0{index + 1}</p>
      <h2 id="reflection-title" className="mt-3 pr-7 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">{reflection.title}</h2>
      <div className="mt-6 space-y-4 text-[15px] leading-7 text-slate-600">{reflection.paragraphs.map((text) => <p key={text}>{text}</p>)}</div>
      <div className="mt-7 rounded-2xl border border-indigo-100 bg-indigo-50/60 p-5">
        <p className="eyebrow text-indigo-700">CLASSROOM APPLICATION</p>
        <p className="mt-2 text-sm leading-6 text-slate-700">{reflection.application}</p>
      </div>
      <div className="mt-7">
        <p className="eyebrow">KEY TAKEAWAYS</p>
        <ul className="mt-3 space-y-2">{reflection.takeaways.map((item) => <li key={item} className="flex gap-2 text-sm leading-6 text-slate-600"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600" />{item}</li>)}</ul>
      </div>
    </article>
  </div>
}

export default function CourseReflections() {
  const [selected, setSelected] = useState(null)
  return <section id="reflections" className="section-pad">
    <div className="site-container">
      <div className="section-heading">
        <div><p className="eyebrow">01 // TEACHING FOUNDATIONS</p><h2 className="section-title">Course Foundations</h2></div>
        <p className="max-w-md text-sm leading-6 text-slate-500">Four curriculum pillars shaping my general teaching practice — click any card for the full reflection.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {reflections.map((reflection, index) => <article className="reflection-card" key={reflection.title}>
          <div className="flex items-start justify-between"><div className={`grid h-11 w-11 place-items-center rounded-xl text-xl ${tints[index]}`}>{icons[index]}</div><span className="font-mono text-xs text-slate-400">0{index + 1}</span></div>
          <h3 className="mt-6 text-lg font-semibold leading-6 text-slate-900">{reflection.title}</h3>
          <p className="mt-3 flex-1 text-sm leading-6 text-slate-500">{reflection.summary}</p>
          <button onClick={() => setSelected(index)} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-800">Read Full Reflection <ArrowUpRight size={15} /></button>
        </article>)}
      </div>
      <ReflectionDialog reflection={selected === null ? null : reflections[selected]} index={selected ?? 0} onClose={() => setSelected(null)} />
      <div className="mt-10"><div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-700"><BookOpen size={16} className="text-indigo-600" /> Pedagogical &amp; Digital Toolkit</div></div>
    </div>
  </section>
}
