import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import PredictionPage from './pages/PredictionPage'
import PredictionHistory from './pages/PredictionHistory'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <PredictionPage/>
    <PredictionHistory/>
    </>
  )
}

export default App
