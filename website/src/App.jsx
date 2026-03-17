import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import ProcessPage from './pages/ProcessPage'
import ExplorerPage from './pages/ExplorerPage'
import './index.css'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<ProcessPage />} />
        <Route path="/explorer" element={<ExplorerPage />} />
        <Route path="/explorer/:collectionName" element={<ExplorerPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
