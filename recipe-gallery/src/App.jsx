import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { images } from './Gallery'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <div>
          <h2>Building an Interactive Recipe Gallery with React</h2>
          <p>
            Check out these delicious mouth-watering meals.
          </p>
        </div>
        <div>
        <button
          type="button"
          className="previous" 
          onClick={() => setCount((count) => count - 1)}
        >
          Previous
        </button>

        <button
          type="button"
          className="next"
          onClick={() => setCount((count) => count + 1)}
        >
          Next
        </button> 
        </div>
        
      </section>

      <div className="ticks"></div>
    

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
