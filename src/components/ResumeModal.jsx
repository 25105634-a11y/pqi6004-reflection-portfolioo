import { useEffect } from 'react'
import { Printer, X } from 'lucide-react'
import { resume } from '../data/portfolioData'

export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined
    const closeOnEscape = (event) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', closeOnEscape)
    document.body.classList.add('modal-open')
    return () => {
      window.removeEventListener('keydown', closeOnEscape)
      document.body.classList.remove('modal-open')
    }
  }, [open, onClose])
  if (!open) return null
  return <div className="modal-backdrop print-static" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
    <article className="resume-panel modal-panel max-h-[92vh] overflow-y-auto p-6 sm:p-10" role="dialog" aria-modal="true" aria-labelledby="resume-title">
      <div className="no-print absolute right-5 top-5 flex gap-2">
        <button onClick={() => window.print()} className="button-primary !py-2"><Printer size={15} /> Print / Save PDF</button>
        <button onClick={onClose} aria-label="Close resume" className="modal-close !static"><X size={18} /></button>
      </div>
      <p className="eyebrow">EDUCATOR PROFILE / CURRICULUM VITAE</p>
      <h2 id="resume-title" className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">Zayd Bin Abdul Hafiz</h2>
      <p className="mt-1 text-sm font-medium text-indigo-700">Physics Educator · Applied Physics Graduate</p>
      <ResumeGroup title="Professional Objective"><p>{resume.objective}</p></ResumeGroup>
      <ResumeGroup title="Education"><ul>{resume.education.map((line) => <li key={line}>{line}</li>)}</ul></ResumeGroup>
      <ResumeGroup title="Transferable Experience"><ul>{resume.experience.map((line) => <li key={line}>{line}</li>)}</ul></ResumeGroup>
      <ResumeGroup title="Certifications & Leadership"><p>{resume.certifications}</p></ResumeGroup>
      <ResumeGroup title="Technical & Language Skills"><p>{resume.skills}</p><p className="mt-2">{resume.languages}</p></ResumeGroup>
    </article>
  </div>
}

function ResumeGroup({ title, children }) {
  return <section className="mt-7 border-t border-slate-200 pt-4"><h3 className="eyebrow">{title}</h3><div className="mt-3 space-y-2 text-sm leading-6 text-slate-600 [&_li]:ml-4 [&_li]:list-disc">{children}</div></section>
}
