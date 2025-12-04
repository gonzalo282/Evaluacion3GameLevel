import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/AdminProductos.css'

type Producto = {
  id?: number
  codigo: string
  nombre: string
  precio: number
  descripcion: string
  categoria: string
  cssClass: string
  hoverDesc: string
  imagenUrl: string
}

const API_URL = 'http://localhost:8081/api/productos'

// Helper para obtener headers con JWT
const getAuthHeaders = () => {
  const token = localStorage.getItem('token')
  return {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` })
  }
}

export default function AdminProductos() {
  const [productos, setProductos] = useState<Producto[]>([])
  const [mostrarFormulario, setMostrarFormulario] = useState(false)
  const [productoEditando, setProductoEditando] = useState<Producto | null>(null)
  const [mensaje, setMensaje] = useState('')
  const navigate = useNavigate()

  const [formData, setFormData] = useState<Producto>({
    codigo: '',
    nombre: '',
    precio: 0,
    descripcion: '',
    categoria: '',
    cssClass: '',
    hoverDesc: '',
    imagenUrl: ''
  })

  // Verificar si es admin
  useEffect(() => {
    const isAdmin = localStorage.getItem('isAdmin')
    if (!isAdmin) {
      navigate('/admin/login')
    }
  }, [navigate])

  // Cargar productos
  useEffect(() => {
    cargarProductos()
  }, [])

  const cargarProductos = async () => {
    try {
      const response = await fetch(API_URL)
      const data = await response.json()
      setProductos(data)
    } catch (error) {
      console.error('Error al cargar productos:', error)
      mostrarMensaje('Error al cargar productos', 'error')
    }
  }

  const mostrarMensaje = (texto: string, tipo: 'success' | 'error' = 'success') => {
    setMensaje(texto)
    setTimeout(() => setMensaje(''), 3000)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const url = productoEditando
        ? `${API_URL}/${productoEditando.id}`
        : API_URL

      const method = productoEditando ? 'PUT' : 'POST'

      const response = await fetch(url, {
        method,
        headers: getAuthHeaders(), // Incluir token JWT
        body: JSON.stringify(formData)
      })

      if (response.ok) {
        mostrarMensaje(
          productoEditando ? 'Producto actualizado exitosamente' : 'Producto creado exitosamente',
          'success'
        )
        cargarProductos()
        cerrarFormulario()
      } else if (response.status === 403) {
        mostrarMensaje('No autorizado. Por favor inicie sesión nuevamente.', 'error')
        cerrarSesion()
      } else {
        const error = await response.text()
        mostrarMensaje(error || 'Error al guardar el producto', 'error')
      }
    } catch (error) {
      console.error('Error:', error)
      mostrarMensaje('Error al conectar con el servidor', 'error')
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: name === 'precio' ? parseFloat(value) || 0 : value
    })
  }

  const abrirFormularioNuevo = () => {
    setFormData({
      codigo: '',
      nombre: '',
      precio: 0,
      descripcion: '',
      categoria: '',
      cssClass: '',
      hoverDesc: '',
      imagenUrl: ''
    })
    setProductoEditando(null)
    setMostrarFormulario(true)
  }

  const abrirFormularioEditar = (producto: Producto) => {
    setFormData(producto)
    setProductoEditando(producto)
    setMostrarFormulario(true)
  }

  const cerrarFormulario = () => {
    setMostrarFormulario(false)
    setProductoEditando(null)
  }

  const eliminarProducto = async (id: number) => {
    if (!window.confirm('¿Está seguro de eliminar este producto?')) return

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders() // Incluir token JWT
      })

      if (response.ok) {
        mostrarMensaje('Producto eliminado exitosamente', 'success')
        cargarProductos()
      } else if (response.status === 403) {
        mostrarMensaje('No autorizado. Por favor inicie sesión nuevamente.', 'error')
        cerrarSesion()
      } else {
        mostrarMensaje('Error al eliminar el producto', 'error')
      }
    } catch (error) {
      console.error('Error:', error)
      mostrarMensaje('Error al conectar con el servidor', 'error')
    }
  }

  const cerrarSesion = () => {
    // Limpiar todos los datos de sesión incluyendo JWT
    localStorage.removeItem('isAdmin')
    localStorage.removeItem('token')
    localStorage.removeItem('userEmail')
    localStorage.removeItem('userRole')
    navigate('/admin/login')
  }

  return (
    <div className="admin-container">
      {/* Header */}
      <header className="admin-header">
        <div className="admin-header-content">
          <h1>🎮 Panel de Administración</h1>
          <button onClick={cerrarSesion} className="btn-logout">
            Cerrar Sesión
          </button>
        </div>
      </header>

      {/* Mensaje */}
      {mensaje && (
        <div className={`mensaje ${mensaje.includes('Error') ? 'mensaje-error' : 'mensaje-success'}`}>
          {mensaje}
        </div>
      )}

      {/* Contenido Principal */}
      <main className="admin-main">
        <div className="admin-toolbar">
          <h2>Gestión de Productos</h2>
          <button onClick={abrirFormularioNuevo} className="btn-nuevo">
            + Nuevo Producto
          </button>
        </div>

        {/* Tabla de Productos */}
        <div className="productos-table-container">
          <table className="productos-table">
            <thead>
              <tr>
                <th>Código</th>
                <th>Nombre</th>
                <th>Precio</th>
                <th>Categoría</th>
                <th>Descripción</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {productos.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center">
                    No hay productos registrados
                  </td>
                </tr>
              ) : (
                productos.map((producto) => (
                  <tr key={producto.id}>
                    <td>{producto.codigo}</td>
                    <td>{producto.nombre}</td>
                    <td>${producto.precio.toLocaleString('es-CL')}</td>
                    <td>{producto.categoria}</td>
                    <td className="descripcion-cell">{producto.descripcion}</td>
                    <td className="acciones-cell">
                      <button
                        onClick={() => abrirFormularioEditar(producto)}
                        className="btn-editar"
                      >
                        ✏️
                      </button>
                      <button
                        onClick={() => eliminarProducto(producto.id!)}
                        className="btn-eliminar"
                      >
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </main>

      {/* Modal Formulario */}
      {mostrarFormulario && (
        <div className="modal-overlay" onClick={cerrarFormulario}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{productoEditando ? '✏️ Editar Producto' : '➕ Nuevo Producto'}</h2>
              <button onClick={cerrarFormulario} className="btn-close">×</button>
            </div>

            <form onSubmit={handleSubmit} className="producto-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="codigo">Código *</label>
                  <input
                    type="text"
                    id="codigo"
                    name="codigo"
                    value={formData.codigo}
                    onChange={handleChange}
                    placeholder="Ej: PS001"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="categoria">Categoría *</label>
                  <select
                    id="categoria"
                    name="categoria"
                    value={formData.categoria}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Seleccione...</option>
                    <option value="Consolas">Consolas</option>
                    <option value="Accesorios">Accesorios</option>
                    <option value="Mouse">Mouse</option>
                    <option value="Mousepad">Mousepad</option>
                    <option value="Teclado">Teclado</option>
                    <option value="Monitor">Monitor</option>
                    <option value="Silla">Silla</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="nombre">Nombre del Producto *</label>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  placeholder="Ej: PlayStation 5"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="precio">Precio *</label>
                <input
                  type="number"
                  id="precio"
                  name="precio"
                  value={formData.precio}
                  onChange={handleChange}
                  placeholder="Ej: 549990"
                  min="0"
                  step="0.01"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="descripcion">Descripción *</label>
                <textarea
                  id="descripcion"
                  name="descripcion"
                  value={formData.descripcion}
                  onChange={handleChange}
                  placeholder="Descripción breve del producto"
                  rows={3}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="hoverDesc">Descripción Detallada</label>
                <textarea
                  id="hoverDesc"
                  name="hoverDesc"
                  value={formData.hoverDesc}
                  onChange={handleChange}
                  placeholder="Descripción que aparece al pasar el mouse"
                  rows={3}
                />
              </div>

              <div className="form-group">
                <label htmlFor="cssClass">Clase CSS</label>
                <input
                  type="text"
                  id="cssClass"
                  name="cssClass"
                  value={formData.cssClass}
                  onChange={handleChange}
                  placeholder="Ej: product--ps5"
                />
              </div>

              <div className="form-group">
                <label htmlFor="imagenUrl">URL de Imagen</label>
                <input
                  type="text"
                  id="imagenUrl"
                  name="imagenUrl"
                  value={formData.imagenUrl}
                  onChange={handleChange}
                  placeholder="https://ejemplo.com/imagen.jpg"
                />
              </div>

              <div className="form-actions">
                <button type="button" onClick={cerrarFormulario} className="btn-cancelar">
                  Cancelar
                </button>
                <button type="submit" className="btn-guardar">
                  {productoEditando ? 'Actualizar' : 'Crear'} Producto
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
