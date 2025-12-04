import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/AdminLogin.css'

// Configuración de la API
const API_URL = 'http://localhost:8081/api/auth'

export default function AdminLogin() {
  const [credentials, setCredentials] = useState({
    correo: '',
    password: ''
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      // Intentar login con JWT
      const response = await fetch(`${API_URL}/admin/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(credentials)
      })

      if (response.ok) {
        const data = await response.json()
        
        // Guardar token JWT y datos de sesión
        localStorage.setItem('token', data.token)
        localStorage.setItem('isAdmin', 'true')
        localStorage.setItem('userEmail', data.correo)
        localStorage.setItem('userRole', data.role)
        
        navigate('/admin/productos')
      } else {
        const errorMsg = await response.text()
        setError(errorMsg || 'Credenciales incorrectas')
      }
    } catch (err) {
      // Fallback a autenticación local si el backend no está disponible
      if (credentials.correo === 'admin@gamelevelup.com' && credentials.password === 'admin123') {
        localStorage.setItem('isAdmin', 'true')
        localStorage.setItem('userEmail', credentials.correo)
        localStorage.setItem('userRole', 'ADMIN')
        navigate('/admin/productos')
      } else if (credentials.correo === 'admin' && credentials.password === 'admin123') {
        // Compatibilidad con credenciales anteriores
        localStorage.setItem('isAdmin', 'true')
        localStorage.setItem('userRole', 'ADMIN')
        navigate('/admin/productos')
      } else {
        setError('Error de conexión. Verifique que el servidor esté activo.')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value
    })
    setError('')
  }

  return (
    <div className="admin-login-container">
      <div className="admin-login-card">
        <h1>🔐 Acceso Administrador</h1>
        <p className="admin-subtitle">Panel de gestión de productos</p>
        
        <form onSubmit={handleSubmit} className="admin-login-form">
          <div className="form-group">
            <label htmlFor="correo">Correo / Usuario</label>
            <input
              type="text"
              id="correo"
              name="correo"
              value={credentials.correo}
              onChange={handleChange}
              placeholder="admin@gamelevelup.com"
              required
              autoComplete="username"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Contraseña</label>
            <input
              type="password"
              id="password"
              name="password"
              value={credentials.password}
              onChange={handleChange}
              placeholder="Ingrese su contraseña"
              required
              autoComplete="current-password"
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="btn-admin-login" disabled={loading}>
            {loading ? 'Verificando...' : 'Iniciar Sesión'}
          </button>
        </form>

        <div className="admin-footer">
          <small>⚠️ Acceso restringido solo para administradores</small>
          <br />
          <small style={{ color: '#888', fontSize: '0.75rem' }}>
            Demo: admin@gamelevelup.com / admin123
          </small>
        </div>
      </div>
    </div>
  )
}
