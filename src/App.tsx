import { useState } from 'react'
import './App.css'
import Pricing from "./pages/Home";

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <div>
          <Pricing />
        </div>
      </section>
    </>
  )
}

export default App
