import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

type CartItem = {
  codigo: string
  nombre: string
  precio: number
  cantidad: number
}

type CartProps = {
  cartItems: CartItem[]
  onUpdateQuantity: (codigo: string, cantidad: number) => void
  onRemoveItem: (codigo: string) => void
  onClearCart: () => void
}

export default function Cart({ 
  cartItems, 
  onUpdateQuantity, 
  onRemoveItem, 
  onClearCart 
}: CartProps) {
  const [userEmail, setUserEmail] = useState('')
  const [discount, setDiscount] = useState(0)

  const subtotal = cartItems.reduce((total, item) => total + (item.precio * item.cantidad), 0)
  const total = subtotal - discount

  useEffect(() => {
    // Verificar si hay descuento por email de Duoc
    if (userEmail.toLowerCase().includes('duocuc.cl')) {
      setDiscount(subtotal * 0.20)
    } else {
      setDiscount(0)
    }
  }, [userEmail, subtotal])

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
      minimumFractionDigits: 0
    }).format(price)
  }

  const handleFinalizePurchase = () => {
    if (cartItems.length === 0) {
      alert('Tu carrito está vacío')
      return
    }
    alert('¡Compra finalizada! Gracias por tu compra en Level-Up Gamer 🎮')
    onClearCart()
  }

  return (
    <main className="main">
      <section className="section">
        <div className="container">
          <h1 className="section__title" style={{ color: 'var(--accent-primary)' }}>
            🛒 Tu carrito
          </h1>

          {cartItems.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '48px' }}>
              <p style={{ 
                fontSize: '1.2rem', 
                marginBottom: '24px',
                color: '#ffffff'
              }}>
                Tu carrito está vacío
              </p>
              <Link to="/catalogo" className="btn btn--primary">
                Ir a comprar
              </Link>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '32px', alignItems: 'start' }}>
              {/* Lista de items */}
              <div>
                <h2 style={{ marginBottom: '24px', color: 'var(--accent-primary)' }}>Productos en tu carrito</h2>
                {cartItems.map((item) => (
                  <div 
                    key={item.codigo}
                    className="card"
                    style={{ 
                      padding: '24px', 
                      marginBottom: '16px',
                      display: 'grid',
                      gridTemplateColumns: '1fr auto auto',
                      alignItems: 'center',
                      gap: '24px'
                    }}
                  >
                    {/* Información del producto */}
                    <div>
                      <h3 style={{ 
                        margin: '0 0 8px 0', 
                        fontSize: '1.2rem',
                        color: '#ffffff',
                        fontWeight: '600'
                      }}>
                        {item.nombre}
                      </h3>
                      <p style={{ 
                        margin: '0 0 8px 0', 
                        fontSize: '0.9rem',
                        color: '#cccccc'
                      }}>
                        Código: {item.codigo}
                      </p>
                      <p style={{ 
                        color: 'var(--accent-primary)', 
                        fontWeight: 'bold', 
                        fontSize: '1.3rem',
                        margin: '0'
                      }}>
                        {formatPrice(item.precio)}
                      </p>
                    </div>

                    {/* Controles de cantidad */}
                    <div style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '8px',
                      background: 'rgba(57, 255, 20, 0.1)',
                      padding: '8px 12px',
                      borderRadius: '8px',
                      border: '1px solid var(--accent-primary)'
                    }}>
                      <button
                        onClick={() => onUpdateQuantity(item.codigo, Math.max(1, item.cantidad - 1))}
                        style={{
                          background: 'var(--accent-primary)',
                          color: '#000',
                          border: 'none',
                          borderRadius: '4px',
                          padding: '4px 8px',
                          cursor: 'pointer',
                          fontWeight: 'bold',
                          minWidth: '28px',
                          height: '28px'
                        }}
                      >
                        -
                      </button>
                      
                      <span style={{ 
                        minWidth: '40px', 
                        textAlign: 'center', 
                        fontWeight: 'bold',
                        fontSize: '1.1rem',
                        color: 'var(--accent-primary)'
                      }}>
                        {item.cantidad}
                      </span>
                      
                      <button
                        onClick={() => onUpdateQuantity(item.codigo, item.cantidad + 1)}
                        style={{
                          background: 'var(--accent-primary)',
                          color: '#000',
                          border: 'none',
                          borderRadius: '4px',
                          padding: '4px 8px',
                          cursor: 'pointer',
                          fontWeight: 'bold',
                          minWidth: '28px',
                          height: '28px'
                        }}
                      >
                        +
                      </button>
                    </div>

                    {/* Botón eliminar */}
                    <button
                      onClick={() => onRemoveItem(item.codigo)}
                      style={{
                        background: '#dc3545',
                        color: 'white',
                        border: 'none',
                        borderRadius: '8px',
                        padding: '10px 16px',
                        cursor: 'pointer',
                        fontWeight: '500',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseOver={(e) => e.currentTarget.style.background = '#c82333'}
                      onMouseOut={(e) => e.currentTarget.style.background = '#dc3545'}
                    >
                      🗑️ Eliminar
                    </button>
                  </div>
                ))}
              </div>

              {/* Resumen del pedido */}
              <div style={{ position: 'sticky', top: '100px' }}>
                <div className="card" style={{ padding: '28px' }}>
                  <h3 style={{ 
                    marginBottom: '20px', 
                    color: 'var(--accent-primary)', 
                    textAlign: 'center',
                    fontSize: '1.4rem'
                  }}>
                    Resumen del pedido
                  </h3>
                  
                  {/* Input de email para descuento */}
                  <div style={{ marginBottom: '20px' }}>
                    <label htmlFor="email" style={{ 
                      display: 'block', 
                      marginBottom: '8px',
                      color: 'var(--accent-primary)',
                      fontWeight: '600'
                    }}>
                      Email (para descuentos):
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={userEmail}
                      onChange={(e) => setUserEmail(e.target.value)}
                      placeholder="tu@duocuc.cl"
                      style={{
                        width: '100%',
                        padding: '12px',
                        borderRadius: '8px',
                        border: '2px solid var(--ring)',
                        background: 'var(--card)',
                        color: 'var(--ink)',
                        fontSize: '1rem'
                      }}
                    />
                    {userEmail.toLowerCase().includes('duocuc.cl') && (
                      <p style={{ 
                        color: 'var(--accent-primary)', 
                        fontSize: '0.8rem', 
                        marginTop: '4px',
                        fontWeight: '500'
                      }}>
                        ✅ Descuento Duoc UC aplicado (20%)
                      </p>
                    )}
                  </div>

                  {/* Desglose de precios */}
                  <div style={{ 
                    background: 'rgba(57, 255, 20, 0.05)',
                    padding: '16px',
                    borderRadius: '8px',
                    marginBottom: '20px',
                    border: '1px solid rgba(57, 255, 20, 0.2)'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                      <span style={{ color: '#ffffff', fontWeight: '500' }}>Subtotal:</span>
                      <strong style={{ color: '#ffffff' }}>{formatPrice(subtotal)}</strong>
                    </div>
                    
                    {discount > 0 && (
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <span style={{ color: 'var(--accent-primary)', fontWeight: '500' }}>Descuento Duoc UC:</span>
                        <strong style={{ color: 'var(--accent-primary)' }}>
                          -{formatPrice(discount)}
                        </strong>
                      </div>
                    )}
                    
                    <hr style={{ 
                      border: 'none', 
                      borderTop: '2px solid var(--accent-primary)', 
                      margin: '12px 0' 
                    }} />
                    
                    <div style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between',
                      fontSize: '1.3rem',
                      fontWeight: 'bold'
                    }}>
                      <span style={{ color: '#ffffff' }}>Total:</span>
                      <strong style={{ color: 'var(--accent-primary)' }}>{formatPrice(total)}</strong>
                    </div>
                  </div>

                  {/* Botones de acción */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <button 
                      className="btn btn--primary"
                      onClick={handleFinalizePurchase}
                      style={{ 
                        width: '100%',
                        padding: '14px',
                        fontSize: '1.1rem',
                        fontWeight: 'bold'
                      }}
                    >
                      🛒 Finalizar compra
                    </button>
                    <button 
                      className="btn btn--secondary"
                      onClick={onClearCart}
                      style={{ width: '100%' }}
                    >
                      🗑️ Vaciar carrito
                    </button>
                  </div>
                </div>

                {/* Información adicional */}
                <div style={{ 
                  marginTop: '16px', 
                  padding: '16px',
                  background: 'rgba(57, 255, 20, 0.1)',
                  borderRadius: '8px',
                  border: '1px solid rgba(57, 255, 20, 0.3)'
                }}>
                  <p className="muted" style={{ 
                    textAlign: 'center', 
                    margin: '0',
                    fontSize: '0.9rem'
                  }}>
                    💡 <strong>Tip:</strong> Usa tu email de Duoc UC para obtener <strong>20% de descuento</strong> automáticamente.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}