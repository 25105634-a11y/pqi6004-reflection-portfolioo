import { useState } from 'react'
import { FileText, ArrowUpRight } from 'lucide-react'
import { journey } from '../data/portfolioData'
import ResumeModal from './ResumeModal'

export default function JourneyTimeline() {
  const [resumeOpen, setResumeOpen] = useState(false)
  return <section id="journey" className="section-pad">
    <div className="site-container">
      <div className="section-heading">
        <div><p className="eyebrow">03 // GROWTH &amp; READINESS</p><h2 className="section-title">My journey so far.</h2></div>
        <div className="flex flex-col items-start gap-4 sm:items-end"><p className="text-sm text-slate-500">From Applied Physics to Physics Education</p><button onClick={() => setResumeOpen(true)} className="button-secondary">View Educator Resume <FileText size={15} /></button></div>
      </div>
      <div className="timeline-grid">
        {journey.map((node, index) => <article key={node.label} className={`timeline-node timeline-node-${index + 1}`}>
          <span className="timeline-connector" /><div className="timeline-pin" />
          <p className="eyebrow text-indigo-600">{node.label} <span className="text-slate-400">· {node.date}</span></p>
          <h3 className="mt-3 text-lg font-semibold text-slate-900">{node.title}</h3>
          <p className="mt-1 text-sm font-medium text-slate-600">{node.place}</p>
          <p className="mt-3 text-sm leading-6 text-slate-500">{node.detail}</p>
        </article>)}
      </div>
      <div className="mt-8 flex justify-end"><button className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600" onClick={() => setResumeOpen(true)}>Open the full profile <ArrowUpRight size={15} /></button></div>
    </div>
    <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
  </section>
}
