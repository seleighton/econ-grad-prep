import { useEffect, useState } from 'react'
import { HashRouter, Route, Routes, useLocation } from 'react-router'
import { BottomNav } from './components/Layout'
import { Scratchpad, ScratchpadButton } from './components/Scratchpad'
import { DiagnosticScreen } from './screens/Diagnostic'
import { LabScreen } from './screens/Lab'
import { LearnHome, ModuleScreen, NotFound, SectionScreen } from './screens/Learn'
import { ProgressScreen } from './screens/Progress'
import { ReviewScreen } from './screens/Review'
import { SymbolsScreen } from './screens/Symbols'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function ScratchpadHost() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  return open ? <Scratchpad storageKey={pathname} onClose={() => setOpen(false)} /> : <ScratchpadButton onClick={() => setOpen(true)} />
}

// Hash routing: works on GitHub Pages (no server rewrites) and offline from the precache.
export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<LearnHome />} />
        <Route path="/m/:moduleId" element={<ModuleScreen />} />
        <Route path="/m/:moduleId/:sectionId" element={<SectionScreen />} />
        <Route path="/review" element={<ReviewScreen />} />
        <Route path="/lab" element={<LabScreen />} />
        <Route path="/progress" element={<ProgressScreen />} />
        <Route path="/diagnostic" element={<DiagnosticScreen />} />
        <Route path="/symbols" element={<SymbolsScreen />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <BottomNav />
      <ScratchpadHost />
    </HashRouter>
  )
}
