import React, { useEffect } from 'react'
import './Prices.css'

const Prices: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="prices-page">
      <section className="prices-hero">
        <div className="container">
          <h1>Цены</h1>
        </div>
      </section>
      <main className="prices-content container">
        <p>Скоро появятся</p>
      </main>
    </div>
  )
}

export default Prices
