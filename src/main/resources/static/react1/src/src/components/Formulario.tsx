import { useState } from 'react'

type Persona = {
  nombre: string
  direccion: string
  edad: string
}

export default function Formulario() {
  const [nombre, setNombre] = useState("")
  const [direccion, setDireccion] = useState("")
  const [edad, setEdad] = useState("")
  const [registros, setRegistros] = useState<Persona[]>([]) // lista de envíos

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const nuevoRegistro: Persona = { nombre, direccion, edad }
    setRegistros([...registros, nuevoRegistro])

    // limpiar campos
    setNombre("")
    setDireccion("")
    setEdad("")
  }

  // Función para eliminar un registro por índice
  const eliminarRegistro = (index: number) => {
    const nuevaLista = registros.filter((_, i) => i !== index)
    setRegistros(nuevaLista)
  }

  return (
    <div className="p-3 border rounded" style={{ width: '350px' }}>
      <h5>Formulario</h5>

      <form onSubmit={handleSubmit}>
        {/* Nombre */}
        <input
          type="text"
          className="form-control mb-3"
          placeholder="Escribe tu nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />

        {/* Dirección */}
        <input
          type="text"
          className="form-control mb-3"
          placeholder="Escribe tu dirección"
          value={direccion}
          onChange={(e) => setDireccion(e.target.value)}
          required
        />

        {/* Edad */}
        <input
          type="number"
          className="form-control mb-3"
          placeholder="Escribe tu edad"
          value={edad}
          onChange={(e) => setEdad(e.target.value)}
          required
        />

        {/* Botón enviar */}
        <button type="submit" className="btn btn-primary w-100">
          Enviar
        </button>
      </form>

      {/* Lista de registros */}
      {registros.length > 0 && (
        <div className="mt-4">
          <h6>Registros guardados:</h6>
          <ul className="list-group">
            {registros.map((r, index) => (
              <li key={index} className="list-group-item d-flex justify-content-between align-items-center">
                <span>
                  <strong>{r.nombre}</strong> — {r.direccion}, {r.edad} años
                </span>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => eliminarRegistro(index)}
                >
                  Eliminar
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
