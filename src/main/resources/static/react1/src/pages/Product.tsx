import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Register() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    password: '',
    confirmPassword: '',
    telefono: '',
    direccion: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()

  if (formData.password !== formData.confirmPassword) {
    alert('Las contraseñas no coinciden')
    return
  }

  try {
    const response = await fetch('http://localhost:8081/api/usuarios', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        nombre: formData.nombre,
        email: formData.email,
        password: formData.password,
        telefono: formData.telefono,
        direccion: formData.direccion
      })
    })

    if (!response.ok) {
      const errorText = await response.text()
      alert('Error al registrar usuario: ' + errorText)
      return
    }

    alert('Usuario registrado correctamente 🎮')

    // limpiar formulario
    setFormData({
      nombre: '',
      email: '',
      password: '',
      confirmPassword: '',
      telefono: '',
      direccion: ''
    })
  } catch (err) {
    console.error(err)
    alert('Error de conexión con el servidor')
  }
}


  return (
    <main className="main">
      <section className="section">
        <div className="container">
          <h1 className="section__title">🎮 Ingresa Producto</h1>

          <div style={{ maxWidth: '500px', margin: '0 auto' }}>
            <form onSubmit={handleSubmit}>
              <div className="card" style={{ padding: '32px' }}>
                
                <div style={{ marginBottom: '20px' }}>
                  <label 
                    htmlFor="nombre"
                    style={{ 
                      display: 'block', 
                      marginBottom: '8px', 
                      fontWeight: '500',
                      color: 'var(--accent-primary)'
                    }}
                  >
                    Nombre Producto
                  </label>
                  <input
                    id="nombre"
                    name="nombre"
                    type="text"
                    value={formData.nombre}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '8px',
                      border: '1px solid var(--ring)',
                      background: 'var(--card)',
                      color: 'var(--ink)',
                      fontSize: '1rem'
                    }}
                    placeholder="Juan Pérez"
                  />
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <label 
                    htmlFor="email"
                    style={{ 
                      display: 'block', 
                      marginBottom: '8px', 
                      fontWeight: '500',
                      color: 'var(--accent-primary)'
                    }}
                  >
                    Precio
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '8px',
                      border: '1px solid var(--ring)',
                      background: 'var(--card)',
                      color: 'var(--ink)',
                      fontSize: '1rem'
                    }}
                    placeholder="juan@duocuc.cl"
                  />
                  <p style={{ 
                    fontSize: '0.8rem', 
                    marginTop: '4px',
                    color: '#cccccc'
                  }}>
                    * Usa tu email de Duoc para obtener 20% de descuento
                  </p>
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <label 
                    htmlFor="telefono"
                    style={{ 
                      display: 'block', 
                      marginBottom: '8px', 
                      fontWeight: '500',
                      color: 'var(--accent-primary)'
                    }}
                  >
                    Stock
                  </label>
                  <input
                    id="telefono"
                    name="telefono"
                    type="tel"
                    value={formData.telefono}
                    onChange={handleChange}
                    style={{
                      width: '100%', 
                      padding: '12px',
                      borderRadius: '8px',
                      border: '1px solid var(--ring)',
                      background: 'var(--card)',
                      color: 'var(--ink)',
                      fontSize: '1rem'
                    }}
                    placeholder="+56 9 1234 5678"
                  />
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <label 
                    htmlFor="direccion"
                    style={{ 
                      display: 'block', 
                      marginBottom: '8px', 
                      fontWeight: '500',
                      color: 'var(--accent-primary)'
                    }}
                  >
                    Detalle del Producto
                  </label>
                  <input
                    id="direccion"
                    name="direccion"
                    type="text"
                    value={formData.direccion}
                    onChange={handleChange}
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '8px',
                      border: '1px solid var(--ring)',
                      background: 'var(--card)',
                      color: 'var(--ink)',
                      fontSize: '1rem'
                    }}
                    placeholder="Av. Providencia 1234, Santiago"
                  />
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <label 
                    htmlFor="password"
                    style={{ 
                      display: 'block', 
                      marginBottom: '8px', 
                      fontWeight: '500',
                      color: 'var(--accent-primary)'
                    }}
                  >
                    Contraseña
                  </label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '8px',
                      border: '1px solid var(--ring)',
                      background: 'var(--card)',
                      color: 'var(--ink)',
                      fontSize: '1rem'
                    }}
                    placeholder="••••••••"
                  />
                </div>

                <div style={{ marginBottom: '24px' }}>
                  <label 
                    htmlFor="confirmPassword"
                    style={{ 
                      display: 'block', 
                      marginBottom: '8px', 
                      fontWeight: '500',
                      color: 'var(--accent-primary)'
                    }}
                  >
                    Confirmar contraseña
                  </label>
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '8px',
                      border: '1px solid var(--ring)',
                      background: 'var(--card)',
                      color: 'var(--ink)',
                      fontSize: '1rem'
                    }}
                    placeholder="••••••••"
                  />
                </div>

                <button 
                  type="submit"
                  className="btn btn--primary"
                  style={{ width: '100%', marginBottom: '16px' }}
                >
                  Crear cuenta
                </button>

                <div style={{ textAlign: 'center' }}>
                  <p style={{ color: '#cccccc' }}>
                    ¿Ya tienes cuenta? <Link to="/login" style={{ color: 'var(--accent-primary)' }}>Ingresa aquí</Link>
                  </p>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  )
}