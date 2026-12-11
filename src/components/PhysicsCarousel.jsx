import { useState } from 'react'
import { ArrowLeft, ArrowRight, MoveHorizontal } from 'lucide-react'
import { physicsSlides } from '../data/portfolioData'

export default function PhysicsCarousel() {
  const [slide, setSlide] = useState(0)
  const [touchStart, setTouchStart] = useState(null)
  const change = (direction) => setSlide((current) => (current + direction + physicsSlides.length) % physicsSlides.length)
  const handleTouchEnd = (event) => {
    if (touchStart === null) return
    const distance = touchStart - event.changedTouches[0].clientX
    if (Math.abs(distance) > 45) change(distance > 0 ? 1 : -1)
    setTouchStart(null)
  }
  return <section id="physics" className="section-pad section-muted">
    <div className="site-container">
      <div className="section-heading">
        <div><p className="eyebrow">02 // APPLIED PEDAGOGY</p><h2 className="section-title">Physics in Practice<span className="text-indigo-600">.</span></h2></div>
        <div className="flex items-center gap-4">
          <div className="hidden items-center gap-2 font-mono text-[10px] tracking-wide text-slate-400 sm:flex"><MoveHorizontal size={14} /> DRAG OR CLICK</div>
          <div className="flex gap-2">
            <button onClick={() => change(-1)} aria-label="Previous Physics reflection" className="round-control"><ArrowLeft size={17} /></button>
            <button onClick={() => change(1)} aria-label="Next Physics reflection" className="round-control"><ArrowRight size={17} /></button>
          </div>
        </div>
      </div>
      <div className="carousel-stage" onTouchStart={(event) => setTouchStart(event.touches[0].clientX)} onTouchEnd={handleTouchEnd}>
        {[-1, 0, 1].map((offset) => {
          const index = (slide + offset + physicsSlides.length) % physicsSlides.length
          const current = physicsSlides[index]
          return <button key={`${index}-${offset}`} onClick={() => offset && setSlide(index)} className={`carousel-card ${offset === 0 ? 'carousel-active' : 'carousel-preview'} ${offset < 0 ? 'carousel-left' : ''}`} aria-label={`Show slide ${index + 1}: ${current.title}`}>
            <div className="flex items-center justify-between"><span className="eyebrow">{current.tag}</span><span className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-50 text-2xl text-indigo-600">{current.icon}</span></div>
            <h3 className="mt-8 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">{current.title}</h3>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">{current.text}</p>
            <div className="mt-8 flex items-center gap-2 font-mono text-xs text-slate-400"><span className="h-px w-8 bg-indigo-300" />0{index + 1} / 04</div>
          </button>
        })}
      </div>
      <div className="mt-6 flex justify-center gap-2">{physicsSlides.map((item, index) => <button key={item.title} onClick={() => setSlide(index)} aria-label={`Go to slide ${index + 1}`} className={`carousel-dot ${slide === index ? 'carousel-dot-active' : ''}`} />)}</div>
      <div className="mt-14"><p className="eyebrow">INTERACTIVE PHYSICS SANDBOX</p><h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">Live Pedagogy Demo: Projectile Motion Explorer</h3></div>
      <div id="simulator" className="mt-6"><ProjectileMotion /></div>
    </div>
  </section>
}

function ProjectileMotion() {
  const [angle, setAngle] = useState(45)
  const [velocity, setVelocity] = useState(30)
  const [progress, setProgress] = useState(1)
  const radians = (angle * Math.PI) / 180
  const gravity = 9.81
  const flight = (2 * velocity * Math.sin(radians)) / gravity
  const range = (velocity ** 2 * Math.sin(2 * radians)) / gravity
  const height = (velocity ** 2 * Math.sin(radians) ** 2) / (2 * gravity)
  const scaleX = 440 / Math.max(50, range)
  const scaleY = 180 / Math.max(5, height)
  const points = Array.from({ length: 41 }, (_, index) => {
    const time = (flight * index) / 40
    const x = velocity * Math.cos(radians) * time
    const y = velocity * Math.sin(radians) * time - 0.5 * gravity * time ** 2
    return `${index === 0 ? 'M' : 'L'} ${(36 + x * scaleX).toFixed(1)} ${(222 - y * scaleY).toFixed(1)}`
  }).join(' ')
  const clampedProgress = Math.min(1, Math.max(0, progress))
  const currentTime = flight * clampedProgress
  const dotX = 36 + velocity * Math.cos(radians) * currentTime * scaleX
  const dotY = 222 - (velocity * Math.sin(radians) * currentTime - 0.5 * gravity * currentTime ** 2) * scaleY
  const launch = () => {
    setProgress(0)
    const start = performance.now()
    const duration = 1800
    const animate = (now) => {
      const next = Math.min(1, (now - start) / duration)
      setProgress(next)
      if (next < 1) requestAnimationFrame(animate)
    }
    requestAnimationFrame(animate)
  }
  return <div className="sim-card">
    <div className="grid lg:grid-cols-[1.35fr_.8fr]">
      <div className="border-b border-slate-200 p-4 sm:p-7 lg:border-b-0 lg:border-r">
        <div className="mb-4 flex items-center justify-between"><p className="eyebrow">TRAJECTORY PLOT</p><button className="button-secondary !px-3 !py-2" onClick={launch}>{progress >= 1 ? 'Launch' : 'Replay'} <ArrowRight size={14} /></button></div>
        <svg viewBox="0 0 500 260" className="w-full overflow-visible" role="img" aria-label={`Projectile trajectory at ${angle} degrees and ${velocity} meters per second`}>
          <defs><pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M 32 0 L 0 0 0 32" fill="none" stroke="#E2E8F0" strokeWidth="1" /></pattern></defs>
          <rect x="36" y="24" width="440" height="198" fill="url(#grid)" />
          <path d="M36 222 H476 M36 222 V24" stroke="#94A3B8" strokeWidth="1.2" />
          <path d={`M36 ${Math.max(28, 222 - height * scaleY)} H${36 + range * scaleX}`} stroke="#94A3B8" strokeDasharray="4 4" />
          <path d={points} fill="none" stroke="#4F46E5" strokeWidth="3" strokeLinecap="round" />
          <circle cx={dotX} cy={dotY} r="6" fill="#0284C7" stroke="white" strokeWidth="2"><animate attributeName="r" values="5;6;5" dur="1.2s" repeatCount="indefinite" /></circle>
          <text x="38" y="245" fill="#64748B" fontSize="10">0 m</text><text x="230" y="250" fill="#64748B" fontSize="10">Horizontal distance</text><text x="8" y="22" fill="#64748B" fontSize="10">y</text>
        </svg>
        <p className="mt-1 text-xs text-slate-400">Idealized projectile · level launch and landing · air resistance omitted</p>
      </div>
      <div className="p-5 sm:p-7">
        <label className="flex items-center justify-between text-sm font-semibold text-slate-800" htmlFor="angle">Launch angle <span className="font-mono text-indigo-600">{angle}°</span></label>
        <input id="angle" className="range-control mt-3" type="range" min="15" max="75" value={angle} onChange={(event) => { setAngle(Number(event.target.value)); setProgress(1) }} />
        <div className="mb-6 flex justify-between text-[10px] font-mono text-slate-400"><span>15°</span><span>75°</span></div>
        <label className="flex items-center justify-between text-sm font-semibold text-slate-800" htmlFor="velocity">Initial velocity <span className="font-mono text-indigo-600">{velocity} m/s</span></label>
        <input id="velocity" className="range-control mt-3" type="range" min="10" max="50" value={velocity} onChange={(event) => { setVelocity(Number(event.target.value)); setProgress(1) }} />
        <div className="mb-6 flex justify-between text-[10px] font-mono text-slate-400"><span>10 m/s</span><span>50 m/s</span></div>
        <div className="grid grid-cols-3 gap-2">
          {[['MAX HEIGHT', `${height.toFixed(1)} m`], ['RANGE', `${range.toFixed(1)} m`], ['FLIGHT TIME', `${flight.toFixed(2)} s`]].map(([label, value]) => <div key={label} className="metric-pill"><span>{label}</span><strong>{value}</strong></div>)}
        </div>
        <details className="group mt-5 border-t border-slate-100 pt-4">
          <summary className="cursor-pointer list-none text-xs font-semibold text-indigo-700">How this supports learning <span className="float-right transition group-open:rotate-180">⌄</span></summary>
          <p className="mt-3 text-xs leading-5 text-slate-500">Learners predict first (Gagné Event 3), test a hypothesis using the controls (Event 6), then transfer the model to real-world engineering through UbD.</p>
        </details>
      </div>
    </div>
    <div className="border-t border-slate-100 px-5 py-3 text-xs text-slate-400">Model uses <span className="font-mono">g = 9.81 m/s²</span> · Change one variable at a time to compare predictions.</div>
  </div>
}
