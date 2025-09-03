import { useState } from 'react'
import './App.css'
import { NumberInput } from './NumberInput.tsx'

function App() {
  const [count, setCount] = useState('')

  return (
    <div>
      <NumberInput value={count} onValueChange={(details) => setCount(details.value)} />
    </div>
  )
}

export default App
