import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { login } from '../services/authService'

export default function Login() {
  // Aquí usamos correo en vez de username
  const [correo, setCorreo] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await login({ correo, password })
      // Login exitoso → redirigimos al catálogo
      navigate('/catalog')      // ajusta la ruta si tu Route se llama distinto
    } catch (err) {
      setError('Correo o contraseña incorrectos')
      console.error('Error en login:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="main">
      <section className="section">
        <div className="container">
          <h1 className="section__title">🎮 Ingresa a tu Cuenta</h1>

          <div style={{ maxWidth: '400px', margin: '0 auto' }}>
            <form onSubmit={handleSubmit}>
              <div className="card" style={{ padding: '32px' }}>
                {error && (
                  <div
                    style={{
                      marginBottom: '20px',
                      padding: '12px',
                      background: '#ff4444',
                      borderRadius: '8px',
                      color: 'white',
                    }}
                  >
                    {error}
                  </div>
                )}

                <div style={{ marginBottom: '20px' }}>
                  <label
                    htmlFor="correo"
                    style={{
                      display: 'block',
                      marginBottom: '8px',
                      fontWeight: '500',
                      color: 'var(--accent-primary)',
                    }}
                  >
                    Correo electrónico
                  </label>
                  <input
                    id="correo"
                    type="email"
                    value={correo}
                    onChange={(e) => setCorreo(e.target.value)}
                    required
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '8px',
                      border: '1px solid var(--ring)',
                      background: 'var(--card)',
                      color: 'var(--ink)',
                      fontSize: '1rem',
                    }}
                    placeholder="ejemplo@correo.com"
                  />
                </div>

                <div style={{ marginBottom: '24px' }}>
                  <label
                    htmlFor="password"
                    style={{
                      display: 'block',
                      marginBottom: '8px',
                      fontWeight: '500',
                      color: 'var(--accent-primary)',
                    }}
                  >
                    Contraseña
                  </label>
                  <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '8px',
                      border: '1px solid var(--ring)',
                      background: 'var(--card)',
                      color: 'var(--ink)',
                      fontSize: '1rem',
                    }}
                    placeholder="••••••••"
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn--primary"
                  style={{ width: '100%', marginBottom: '16px' }}
                  disabled={loading}
                >
                  {loading ? 'Ingresando...' : 'Ingresar'}
                </button>

                <div style={{ textAlign: 'center' }}>
                  <p style={{ color: '#cccccc' }}>
                    ¿No tienes cuenta?{' '}
                    <Link to="/registro" style={{ color: 'var(--accent-primary)' }}>
                      Regístrate aquí
                    </Link>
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
