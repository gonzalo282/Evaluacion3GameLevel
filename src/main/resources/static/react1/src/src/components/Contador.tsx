import { useState } from 'react'

export default function Contador() {
  const [contador, setContador] = useState(0)

  // Clase de fondo según el valor
  const claseFondo =
    contador > 0
      ? "bg-success bg-opacity-25"
      : contador < 0
      ? "bg-danger bg-opacity-25"
      : "bg-light"

  return (
    <div className={`p-3 border rounded text-center ${claseFondo}`} style={{ width: '220px' }}>
      <h5>Contador</h5>
      <p className="fs-3 fw-bold">{contador}</p>

      <div className="d-flex justify-content-center gap-2">
        <button
          className="btn btn-primary"
          onClick={() => setContador((c) => c + 1)}
        >
          +1
        </button>

        <button
          className="btn btn-outline-secondary"
          onClick={() => setContador((c) => c - 1)}
        >
          -1
        </button>

        <button className="btn btn-danger" onClick={() => setContador(0)}>
          Reset
        </button>
      </div>
    </div>
  )
}
