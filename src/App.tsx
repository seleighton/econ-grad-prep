import { HashRouter, Route, Routes } from 'react-router'
import { BottomNav } from './components/Layout'
import { LabScreen } from './screens/Lab'
import { LearnHome, ModuleScreen, NotFound, SectionScreen } from './screens/Learn'
import { ProgressScreen } from './screens/Progress'
import { ReviewScreen } from './screens/Review'

// Hash routing: works on GitHub Pages (no server rewrites) and offline from the precache.
export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<LearnHome />} />
        <Route path="/m/:moduleId" element={<ModuleScreen />} />
        <Route path="/m/:moduleId/:sectionId" element={<SectionScreen />} />
        <Route path="/review" element={<ReviewScreen />} />
        <Route path="/lab" element={<LabScreen />} />
        <Route path="/progress" element={<ProgressScreen />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <BottomNav />
    </HashRouter>
  )
}
