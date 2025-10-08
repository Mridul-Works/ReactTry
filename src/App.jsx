import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header  from './assets/components/header'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
  <h1 class="text-3xl font-bold underline bg-green-600 p-4">
    Hello world!
  
  </h1>

    <Header />
    </>
  )
}

export default App
