import { useState } from 'react'
import calculateKaRankine from './formulas'
import './App.css'

function App() {
  const [phi, setPhi] = useState(30)
  const ka = calculateKaRankine(phi)

  const handleInputChange = (e) => {
    const value = parseFloat(e.target.value)
    if (!isNaN(value)) {
      setPhi(value)
    }
  }

  return (
    <>
      <section id="center">
        <div>
          <h1>Calculadora de Ka (Rankine)</h1>
          <p>Coeficiente de empuje activo del suelo</p>
        </div>

        <div className="form-container">
          <div className="form-group">
            <label htmlFor="phi">Ángulo de fricción (φ) en grados</label>
            <div className="input-wrapper">
              <input
                id="phi"
                type="number"
                value={phi}
                onChange={handleInputChange}
                min="0"
                max="90"
                step="0.1"
                className="input-field"
              />
              <span className="unit">°</span>
            </div>
          </div>

          <div className="result-box">
            <p className="result-label">Coeficiente Ka</p>
            <p className="result-value">{ka.toFixed(4)}</p>
            <p className="formula">Ka = tan²(45° - φ/2)</p>
          </div>
        </div>

        <div className="info-box">
          <h3>Fórmula de Rankine</h3>
          <p>
            El coeficiente de empuje activo (Ka) representa la relación entre
            las presiones horizontales y verticales en un suelo en estado activo.
          </p>
          <p className="range-info">Rango típico de φ: 0° - 45°</p>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App