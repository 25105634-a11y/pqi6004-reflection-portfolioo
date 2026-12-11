import { useState } from 'react'
import { toolkit } from '../data/portfolioData'

const marks = ['B', 'G', 'F', 'U', 'UDL', 'Py', 'A', '↗']

export default function ToolkitDock() {
  const [active, setActive] = useState(null)
  return <div className="site-container -mt-5 pb-20">
    <div className="toolkit-bar" onMouseLeave={() => setActive(null)}>
      {toolkit.map(([title, synergy, role], index) => <div key={title} className="toolkit-item-wrap">
        {active === index && <div className="toolkit-popover"><p className="eyebrow text-indigo-600">{role}</p><p className="mt-2 text-xs leading-5 text-slate-600">{synergy}</p></div>}
        <button onMouseEnter={() => setActive(index)} onFocus={() => setActive(index)} onClick={() => setActive(active === index ? null : index)} className={`toolkit-item ${active !== null && active !== index ? 'toolkit-dim' : ''}`} aria-label={`${title}: ${synergy}`}>
          <span className="toolkit-mark">{marks[index]}</span><span className="max-w-20 text-center text-[10px] leading-4 text-slate-500">{title}</span>
        </button>
      </div>)}
    </div>
  </div>
}
