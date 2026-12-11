import { useState } from 'react'
import { Accessibility, Atom, Code2, Cpu, Layers, ListOrdered, RefreshCw, Undo2 } from 'lucide-react'
import { toolkit } from '../data/portfolioData'

const icons = [Layers, ListOrdered, RefreshCw, Undo2, Accessibility, Code2, Cpu, Atom]
const tints = ['indigo', 'rose', 'emerald', 'amber', 'sky', 'violet', 'emerald', 'indigo']

export default function ToolkitDock() {
  const [active, setActive] = useState(null)
  return <section className="toolkit-section">
    <div className="site-container">
      <div className="toolkit-bar" onMouseLeave={() => setActive(null)}>
        <div className="toolkit-heading"><span>Pedagogical &amp; Digital Toolkit</span><span className="eyebrow">08 TOOLS IN PRACTICE</span></div>
        <div className="toolkit-items">
          {toolkit.map(([title, synergy, role], index) => {
            const Icon = icons[index]
            return <div key={title} className="toolkit-item-wrap">
              {active === index && <div className="toolkit-popover"><p className="eyebrow text-indigo-600">{role}</p><p className="mt-2 text-xs leading-5 text-slate-600">{synergy}</p></div>}
              <button onMouseEnter={() => setActive(index)} onFocus={() => setActive(index)} onClick={() => setActive(active === index ? null : index)} className={`toolkit-item ${active !== null && active !== index ? 'toolkit-dim' : ''}`} aria-label={`${title}: ${synergy}`}>
                <span className={`toolkit-mark toolkit-${tints[index]}`}><Icon size={22} strokeWidth={2} /></span><span className="toolkit-label">{title}</span>
              </button>
            </div>
          })}
        </div>
      </div>
    </div>
  </section>
}
