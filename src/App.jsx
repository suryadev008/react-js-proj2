import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ContainerExample from './components/ContainerExample'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <ContainerExample/>
    </>
  )
}

export default App
