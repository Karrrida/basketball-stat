import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import { Main } from './routes/main/Main'
import { Welcome } from './routes/welcome/Welcome'

export const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/app" element={<Main />} />

        <Route path="*" element={<Navigate to="/welcome" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
