import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Layout } from '@/components/Layout'
import { RecordPage } from '@/pages/RecordPage'
import { ChamberPage } from '@/pages/ChamberPage'
import { EchoPage } from '@/pages/EchoPage'
import { InsightsPage } from '@/pages/InsightsPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<RecordPage />} />
          <Route path="chamber" element={<ChamberPage />} />
          <Route path="echo/:id" element={<EchoPage />} />
          <Route path="insights" element={<InsightsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
