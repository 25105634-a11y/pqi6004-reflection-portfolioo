import React from 'react'
import { createRoot } from 'react-dom/client'
import Navbar from './components/Navbar'
import HeroGoals from './components/HeroGoals'
import CourseReflections from './components/CourseReflections'
import ToolkitDock from './components/ToolkitDock'
import PhysicsCarousel from './components/PhysicsCarousel'
import JourneyTimeline from './components/JourneyTimeline'
import ArtifactsAndFolders from './components/ArtifactsAndFolders'
import './styles.css'

function App() {
  return <>
    <Navbar />
    <main>
      <HeroGoals />
      <CourseReflections />
      <ToolkitDock />
      <PhysicsCarousel />
      <JourneyTimeline />
      <ArtifactsAndFolders />
    </main>
    <footer className="border-t border-slate-200 bg-white py-8">
      <div className="site-container flex flex-col gap-3 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p><span className="font-semibold text-slate-800">PQI6004</span> · Curriculum Development and Implementation</p>
        <p>Designed as a living reflection on Physics education · 2026</p>
        <a href="#top" className="font-semibold text-indigo-600 hover:text-indigo-800">Back to top ↑</a>
      </div>
    </footer>
  </>
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>)
