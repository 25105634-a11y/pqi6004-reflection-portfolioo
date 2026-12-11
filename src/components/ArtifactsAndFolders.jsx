import { useState } from 'react'
import { ArrowUpRight, Check, ChevronRight, ExternalLink, FolderOpen, RotateCcw, X } from 'lucide-react'
import { artifacts, folders, quizQuestions, simulatorPresets } from '../data/portfolioData'

const colors = ['bg-indigo-100 text-indigo-700', 'bg-rose-100 text-rose-700', 'bg-emerald-100 text-emerald-700', 'bg-amber-100 text-amber-700']
const dimensionDetails = {
  Intellectual: 'Interpret a motion graph, compare a model with evidence, and explain an energy transfer.',
  Spiritual: 'Discuss stewardship, honesty in reporting results, and ethical use of shared resources.',
  Emotional: 'Practice curiosity, perseverance after a failed trial, and respectful group reflection.',
  Physical: 'Handle apparatus safely, calibrate sensors, and develop practical laboratory skills.',
}

function safeEmbed(value, kind) {
  if (!value.trim()) return ''
  try {
    const url = new URL(value.trim())
    if (url.protocol !== 'https:') return ''
    const host = url.hostname.toLowerCase()
    if (kind === 'video') {
      if (host === 'youtu.be') return `https://www.youtube-nocookie.com/embed/${url.pathname.slice(1)}`
      if (host === 'www.youtube.com' || host === 'youtube.com') {
        const id = url.searchParams.get('v')
        return id ? `https://www.youtube-nocookie.com/embed/${id}` : host.includes('youtube.com') && url.pathname.startsWith('/embed/') ? url.href : ''
      }
      if (host === 'drive.google.com' && url.pathname.includes('/file/d/')) {
        const id = url.pathname.split('/file/d/')[1]?.split('/')[0]
        return id ? `https://drive.google.com/file/d/${id}/preview` : ''
      }
    }
    if (kind === 'form' && (host === 'docs.google.com' || host === 'forms.gle')) {
      if (host === 'forms.gle') return url.href
      return url.pathname.endsWith('/viewform') ? `${url.origin}${url.pathname.replace(/\/viewform$/, '/viewform?embedded=true')}` : url.href
    }
    return ''
  } catch {
    return ''
  }
}

function ArtifactDialog({ index, onClose }) {
  const [dimension, setDimension] = useState('Intellectual')
  const [phase, setPhase] = useState('pre')
  const [embedInput, setEmbedInput] = useState('')
  const artifact = artifacts[index]
  if (!artifact) return null
  const embed = safeEmbed(embedInput, 'video')
  return <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
    <article className="modal-panel max-h-[92vh] overflow-y-auto p-6 sm:p-9" role="dialog" aria-modal="true" aria-labelledby="artifact-title">
      <button onClick={onClose} aria-label="Close artifact" className="modal-close"><X size={19} /></button>
      <p className="eyebrow">{artifact.kind.toUpperCase()} / REFLECTION ARTIFACT</p>
      <h2 id="artifact-title" className="mt-3 pr-7 text-2xl font-semibold text-slate-900">{artifact.title}</h2>
      <p className="mt-2 text-sm leading-6 text-slate-500">{artifact.detail}</p>
      {index === 0 && <div className="mt-6">
        <label className="eyebrow" htmlFor="video-url">PASTE A YOUTUBE OR GOOGLE DRIVE EMBED URL</label>
        <input id="video-url" className="text-input mt-2" placeholder="https://youtu.be/..." value={embedInput} onChange={(event) => setEmbedInput(event.target.value)} />
        {embed && <iframe className="mt-4 aspect-video w-full rounded-xl border border-slate-200" src={embed} title="Video reflection" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />}
        {!embed && <div className="video-placeholder mt-4"><span className="text-3xl text-indigo-300">▶</span><p className="mt-3 text-sm font-medium text-slate-600">Add a supported video link to embed your reflection</p></div>}
        <ul className="mt-5 space-y-2 text-sm text-slate-600">{['Start with a phenomenon learners can observe.', 'Use questions to surface prior ideas before introducing equations.', 'Make room for collaboration, evidence, and reflection.'].map((text) => <li className="flex gap-2" key={text}><Check size={15} className="mt-0.5 text-indigo-600" />{text}</li>)}</ul>
      </div>}
      {index === 1 && <div className="mt-7">
        <div className="mindmap">
          <div className="mindmap-center">FPK<br /><span>Holistic Physics</span></div>
          {Object.keys(dimensionDetails).map((name, i) => <button key={name} onClick={() => setDimension(name)} className={`mindmap-node mindmap-node-${i + 1} ${dimension === name ? 'mindmap-selected' : ''}`}>{name}</button>)}
        </div>
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4"><p className="eyebrow">{dimension.toUpperCase()} IN THE CLASSROOM</p><p className="mt-2 text-sm leading-6 text-slate-600">{dimensionDetails[dimension]}</p></div>
      </div>}
      {index === 2 && <div className="mt-7">
        <div className="grid gap-3 sm:grid-cols-2">
          <button onClick={() => setPhase('pre')} className={`phase-card ${phase === 'pre' ? 'phase-selected' : ''}`}><span className="eyebrow">PRE-CLASS / EVENTS 1–3</span><strong>Hook, objectives &amp; recall</strong><span>Phenomenon video or offline prompt: why does a rocket accelerate?</span></button>
          <button onClick={() => setPhase('class')} className={`phase-card ${phase === 'class' ? 'phase-selected' : ''}`}><span className="eyebrow">IN-CLASS / EVENTS 4–9</span><strong>Guided active lab</strong><span>Model momentum, test predictions, receive feedback, and transfer.</span></button>
        </div>
        <p className="mt-4 text-sm leading-6 text-slate-500">{phase === 'pre' ? 'The pre-class pathway builds readiness without assuming reliable video access: provide a short illustrated reading as an equivalent route.' : 'The in-class pathway moves quickly into structured practice, actionable feedback, assessment evidence, and reflection on transfer.'}</p>
      </div>}
      {index === 3 && <div className="mt-7 overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full min-w-[560px] text-left text-sm"><thead className="bg-slate-50 text-xs font-mono uppercase text-slate-500"><tr><th className="p-3">Domain</th><th className="p-3">Sample Kinematics / Forces objective</th><th className="p-3">Evidence</th></tr></thead><tbody className="divide-y divide-slate-100 text-slate-600">
          <tr><td className="p-3 font-semibold text-slate-800">Cognitive</td><td className="p-3">Interpret a velocity-time graph and calculate acceleration with 4/5 correct.</td><td className="p-3">Graph annotation</td></tr>
          <tr><td className="p-3 font-semibold text-slate-800">Affective</td><td className="p-3">Contribute one evidence-based idea and acknowledge a teammate’s reasoning.</td><td className="p-3">Peer reflection</td></tr>
          <tr><td className="p-3 font-semibold text-slate-800">Psychomotor</td><td className="p-3">Set up a motion sensor safely and collect three repeatable trials.</td><td className="p-3">Lab checklist</td></tr>
        </tbody></table>
      </div>}
    </article>
  </div>
}

function FolderDialog({ folder, onClose }) {
  const [answers, setAnswers] = useState({})
  const [question, setQuestion] = useState(0)
  const [tool, setTool] = useState('simulations')
  const [formUrl, setFormUrl] = useState('')
  const [showScore, setShowScore] = useState(false)
  const currentQuestion = quizQuestions[question]
  const preset = simulatorPresets[tool]
  const validFormUrl = safeEmbed(formUrl, 'form')
  if (!folder) return null
  const retake = () => { setAnswers({}); setQuestion(0); setShowScore(false) }
  return <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
    <article className={`modal-panel folder-dialog folder-${folder.color} max-h-[92vh] overflow-y-auto p-6 sm:p-9`} role="dialog" aria-modal="true" aria-labelledby="folder-title">
      <button onClick={onClose} aria-label="Close folder" className="modal-close"><X size={19} /></button>
      <p className="eyebrow">BEYOND THE TEXTBOOK / LEARNING FOLDER</p>
      <h2 id="folder-title" className="mt-3 pr-8 text-2xl font-semibold text-slate-900">{folder.title}</h2>
      <p className="mt-2 text-sm text-slate-600">{folder.description}</p>
      {folder.type === 'quiz' && <div className="mt-7">
        {showScore ? <div className="rounded-2xl border border-white/80 bg-white/80 p-6 text-center">
          <p className="eyebrow">QUIZ COMPLETE</p><p className="mt-3 text-4xl font-semibold text-indigo-600">{Object.values(answers).filter((answer, i) => answer === quizQuestions[i].answer).length}<span className="text-xl text-slate-400"> / 3</span></p>
          <div className="mt-5 space-y-3 text-left">{quizQuestions.map((item, i) => <div key={item.question} className="rounded-lg bg-white p-3"><p className="text-sm font-semibold text-slate-800">{item.question}</p><p className={`mt-1 text-xs ${answers[i] === item.answer ? 'text-emerald-700' : 'text-rose-700'}`}>{item.explanation}</p></div>)}</div>
          <button className="button-primary mt-5" onClick={retake}><RotateCcw size={15} /> Retake Quiz</button>
        </div> : <div className="rounded-2xl border border-white/80 bg-white/80 p-5">
          <div className="flex justify-between"><p className="eyebrow">QUESTION 0{question + 1} / 03</p><span className="font-mono text-xs text-slate-400">{Object.keys(answers).length} answered</span></div>
          <h3 className="mt-4 text-lg font-semibold text-slate-900">{currentQuestion.question}</h3>
          <div className="mt-4 space-y-2">{currentQuestion.choices.map((choice, index) => {
            const answered = answers[question] !== undefined
            const correct = index === currentQuestion.answer
            return <button key={choice} disabled={answered} onClick={() => setAnswers({ ...answers, [question]: index })} className={`quiz-option ${answered && correct ? 'quiz-correct' : ''} ${answered && answers[question] === index && !correct ? 'quiz-wrong' : ''}`}>{choice}</button>
          })}</div>
          {answers[question] !== undefined && <div className="mt-4 flex items-center justify-between gap-3"><p className="text-xs leading-5 text-slate-500">{currentQuestion.explanation}</p><button className="button-primary shrink-0" onClick={() => question === quizQuestions.length - 1 ? setShowScore(true) : setQuestion(question + 1)}>{question === quizQuestions.length - 1 ? 'See score' : 'Next'} <ChevronRight size={15} /></button></div>}
        </div>}
      </div>}
      {folder.type === 'simulator' && <div className="mt-7">
        <div className="grid grid-cols-2 gap-2">{Object.entries(simulatorPresets).map(([key, value]) => <button key={key} className={`tool-choice ${tool === key ? 'tool-choice-active' : ''}`} onClick={() => setTool(key)}>{value.label}</button>)}</div>
        <div className="mt-4 rounded-2xl border border-white/80 bg-white/85 p-5">
          <p className="eyebrow">MINI LESSON BLUEPRINT</p><h3 className="mt-2 text-lg font-semibold text-slate-900">{preset.label}</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2"><div><p className="eyebrow">BEST PHYSICS TOPIC FIT</p><p className="mt-1 text-sm text-slate-700">{preset.topic}</p></div><div><p className="eyebrow">CURRICULUM ALIGNMENT</p><div className="mt-2 flex flex-wrap gap-1.5">{preset.alignment.map((tag) => <span className="tag-pill" key={tag}>{tag}</span>)}</div></div></div>
          <p className="mt-4 rounded-lg bg-rose-50 p-3 text-xs leading-5 text-rose-900"><strong>Trade-off to watch:</strong> {preset.tradeoff}</p>
          <ol className="mt-4 space-y-2">{preset.steps.map((step, index) => <li className="flex gap-2 text-sm text-slate-600" key={step}><span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-indigo-100 font-mono text-[10px] text-indigo-700">{index + 1}</span>{step}</li>)}</ol>
        </div>
      </div>}
      {folder.type === 'feedback' && <div className="mt-7 grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-white/80 bg-white/80 p-5"><p className="eyebrow">ACCESS BY DESIGN</p><ul className="mt-3 space-y-3 text-sm leading-6 text-slate-600">{['Offer a downloadable or printed alternative when connectivity is limited.', 'Use short screen activities with discussion, hands-on work, and breaks.', 'Provide captions, readable contrast, keyboard access, and multiple ways to respond.'].map((text) => <li key={text} className="flex gap-2"><Check className="mt-1 shrink-0 text-emerald-600" size={15} />{text}</li>)}</ul></div>
        <div className="rounded-2xl border border-white/80 bg-white/80 p-5"><p className="eyebrow">VISITOR FEEDBACK FORM</p><label htmlFor="form-url" className="mt-3 block text-xs text-slate-500">Paste a Google Forms URL to open or embed it</label><input id="form-url" className="text-input mt-2" placeholder="https://docs.google.com/forms/..." value={formUrl} onChange={(event) => setFormUrl(event.target.value)} />
          {validFormUrl && <div className="mt-3 flex gap-2"><a className="button-secondary !py-2" href={validFormUrl} target="_blank" rel="noreferrer">Open form <ExternalLink size={14} /></a></div>}
          {validFormUrl.includes('docs.google.com/forms') && <iframe className="mt-4 h-[420px] w-full rounded-xl border border-slate-200 bg-white" src={validFormUrl} title="Visitor feedback Google Form" loading="lazy" />}
          {formUrl && !validFormUrl && <p className="mt-2 text-xs text-rose-600">Use a secure Google Forms link (docs.google.com or forms.gle).</p>}
        </div>
      </div>}
      {folder.type === 'labs' && <div className="mt-7 grid gap-3 sm:grid-cols-3">{[
        ['01 / MEASURE', 'HC-SR04 ultrasonic sensor', 'Collect repeated distance readings, compare with a meter stick, and discuss calibration and uncertainty.'],
        ['02 / PROTOTYPE', 'TinkerCAD enclosure', 'Design a simple protective mount so sensor placement is consistent and safe for a classroom demonstration.'],
        ['03 / INTERPRET', 'Python + Matplotlib', 'Plot distance or motion data, identify patterns, and support claims with a labeled graph.'],
      ].map(([label, title, body]) => <article key={title} className="rounded-xl border border-white/80 bg-white/80 p-4"><p className="eyebrow">{label}</p><h3 className="mt-2 font-semibold text-slate-900">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{body}</p></article>)}</div>}
      {folder.type === 'differentiation' && <div className="mt-7 grid gap-3 sm:grid-cols-3">{[
        ['FOUNDATION', 'Concrete to visual', 'Provide a worked example, labeled diagram, vocabulary bank, and guided calculation with fading prompts.'],
        ['CORE', 'Practice and explain', 'Use paired problem-solving with checkpoints; ask learners to connect equations, graphs, and physical meaning.'],
        ['EXTENSION', 'Challenge assumptions', 'Invite advanced learners to compare models, quantify uncertainty, or justify when air resistance matters.'],
      ].map(([label, title, body]) => <article key={title} className="rounded-xl border border-white/80 bg-white/80 p-4"><p className="eyebrow">{label}</p><h3 className="mt-2 font-semibold text-slate-900">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{body}</p></article>)}</div>}
      {folder.type === 'growth' && <div className="mt-7 rounded-2xl border border-white/80 bg-white/85 p-6">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-700">↗</div><p className="mt-4 text-lg font-medium leading-7 text-slate-800">I am learning to see Physics teaching as more than accurate explanations: it is the design of conditions where every learner can question, test, interpret, and grow.</p>
        <p className="mt-4 text-sm leading-6 text-slate-600">The move from Applied Physics to education asks me to pair disciplinary depth with empathy and reflective practice. I will continue to test my assumptions, use evidence to adapt instruction, and keep FPK’s holistic purpose visible in the small choices of every lesson.</p>
      </div>}
    </article>
  </div>
}

export default function ArtifactsAndFolders() {
  const [artifactOpen, setArtifactOpen] = useState(null)
  const [folderOpen, setFolderOpen] = useState(null)
  const artifactTransforms = ['-rotate-2', 'rotate-[1.5deg]', '-rotate-1', 'rotate-2']
  return <section id="artifacts" className="section-pad section-muted">
    <div className="site-container">
      <div className="section-heading">
        <div><p className="eyebrow">04 // ARTIFACTS &amp; INTERACTIVE HUB</p><h2 className="section-title">Beyond the Textbook<span className="text-indigo-600">.</span></h2></div>
        <p className="max-w-md text-sm leading-6 text-slate-500">A collection of planning artifacts, classroom ideas, and small interactive tools built from this course.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {artifacts.map((artifact, index) => <button key={artifact.title} onClick={() => setArtifactOpen(index)} className={`artifact-card ${artifactTransforms[index]}`}>
          <span className={`artifact-icon ${colors[index]}`}>{['▶', '◎', '↗', '▦'][index]}</span><span className="eyebrow mt-6">{artifact.kind}</span><strong className="mt-2 text-lg leading-6 text-slate-900">{artifact.title}</strong><span className="mt-3 text-sm leading-6 text-slate-500">{artifact.detail}</span><span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-indigo-600">Explore artifact <ArrowUpRight size={14} /></span>
        </button>)}
      </div>
      <div className="mt-20">
        <div className="mb-7 flex flex-col justify-between gap-2 sm:flex-row sm:items-end"><div><p className="eyebrow">INTERACTIVE LEARNING HUB</p><h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">Small tools, practical ideas.</h3></div><p className="text-sm text-slate-500">Select a folder to open its activity</p></div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {folders.map((folder, index) => <button key={folder.title} onClick={() => setFolderOpen(folder)} className={`folder-card folder-${folder.color}`}><span className="folder-tab" /><span className="flex items-start justify-between"><span className="grid h-10 w-10 place-items-center rounded-xl bg-white/80 text-indigo-700"><FolderOpen size={19} /></span><span className="font-mono text-xs text-slate-500">0{index + 1}</span></span><strong className="mt-6 block text-lg leading-6 text-slate-900">{folder.title}</strong><span className="mt-2 block text-sm leading-6 text-slate-600">{folder.description}</span><span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-indigo-700">Open folder <ChevronRight size={15} /></span></button>)}
        </div>
      </div>
    </div>
    <ArtifactDialog index={artifactOpen} onClose={() => setArtifactOpen(null)} />
    <FolderDialog folder={folderOpen} onClose={() => setFolderOpen(null)} />
  </section>
}
