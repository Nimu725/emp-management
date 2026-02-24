import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Pc from './components/ProfileCard.jsx'
import Sp from './components/StatusPanel.jsx'
import StaleState from './components/StaleState.jsx'

function App() {

  return (
    <>
      <StaleState />
    </>
  )
}

export default App