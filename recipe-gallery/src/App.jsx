import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { images } from './Gallery'

function App() {
  const [index, setIndex] = useState(0)

  const nextImage = () => {
    setIndex((prev) => (prev +1) % images.length)
    // Using the modulo operator (%) allows the gallery to loop back to start/end - pretty cool
    //by using the jsx syntax => to execute functions we are saving a lot of code and it's more readable.
  }

  const prevImage = () => {
    setIndex((prev) => (prev - 1 + images.length) % images.length)
  }
//this keeps jsx clean as opposed to writing images [index.url] and images [index.description] in the jsx below.
  const currentItem = images[index]

  return (
    <>
      <section id="center">
        <div>
          <h2>Building an Interactive Recipe Gallery with React</h2>
          <p>
            Check out these delicious mouth-watering meals.
          </p>
        </div>

        {/*Display Container */}
        <div className="gallery-display">
          <img
            src={currentItem.url}
            alt={currentItem.description}
            style={{ width: '750px', height:'auto'}}
          />
          <p>{currentItem.description}</p>
          </div>

        <div>
        <button
          type="button"
          className="previous" 
          onClick={prevImage}
        >
          Previous
        </button>

        <button
          type="button"
          className="next"
          onClick={nextImage}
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
