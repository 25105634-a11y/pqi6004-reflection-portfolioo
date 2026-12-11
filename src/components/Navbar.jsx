import { useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'

const links = [
  ['Reflections', 'reflections'],
  ['Physics Integration', 'physics'],
  ['Journey', 'journey'],
  ['Interactive Hub', 'artifacts'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/85 backdrop-blur-md">
      <nav className="site-container flex h-[72px] items-center justify-between" aria-label="Main navigation">
        <a href="#top" className="font-bold tracking-tight text-slate-900" onClick={close}>Zayd<span className="text-indigo-600">.</span></a>
        <div className="hidden items-center gap-8 md:flex">
          {links.map(([label, id]) => <a className="nav-link" href={`#${id}`} key={id}>{label}</a>)}
        </div>
        <a href="#simulator" className="hidden items-center gap-1 rounded-full bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 sm:inline-flex">
          Physics Sim <ArrowUpRight size={15} />
        </a>
        <button className="rounded-lg p-2 text-slate-700 md:hidden" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>
      {open && <div className="border-t border-slate-200 bg-white px-5 py-4 md:hidden">
        <div className="site-container flex flex-col gap-4">
          {links.map(([label, id]) => <a className="nav-link py-1" href={`#${id}`} key={id} onClick={close}>{label}</a>)}
          <a className="inline-flex items-center gap-1 font-semibold text-indigo-600" href="#simulator" onClick={close}>Physics Sim <ArrowUpRight size={15} /></a>
        </div>
      </div>}
    </header>
  )
}
