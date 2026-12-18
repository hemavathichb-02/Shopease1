import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [bagCount, setBagCount] = useState(0)

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="Aromale perfume bottle showcase" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>ShopEase — Aromale Perfume Store</h1>
          <p>
            Signature Eau de Parfum, attars, and discovery sets crafted for everyday wear, office, and evenings.
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setBagCount((count) => count + 1)}
        >
          Sample Bag: {bagCount}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <h2>Fragrance Notes</h2>
          <p>Explore our core scent families</p>
          <ul>
            <li>Oud &amp; Amber — rich evening reserves</li>
            <li>Floral &amp; Citrus — fresh daytime sprays</li>
          </ul>
        </div>
        <div id="social">
          <h2>Store Highlights</h2>
          <p>Planned in project-brief.md</p>
          <ul>
            <li>Browse bottles &amp; concentration details</li>
            <li>Add perfumes &amp; sample packs to cart</li>
            <li>Checkout &amp; order tracking</li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App