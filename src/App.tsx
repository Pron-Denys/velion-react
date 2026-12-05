import './App.css'
import { Routes, Route } from 'react-router-dom'
import NotFound from './components/NotFound'
import Layout from './components/Layout'
import { AccountInfo } from './components/Account/AccountInfo'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route path="Account" element={<AccountInfo />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
