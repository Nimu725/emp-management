import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import StaleState from './components/StaleState.jsx'
import ResponsiveAppBar from './ResponsiveAppBar.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    {/* <App1/> */}
    {/* <StaleDemo/> */}
    {/* <StaleState/> */}
    <ResponsiveAppBar/>
  </StrictMode>,
)
