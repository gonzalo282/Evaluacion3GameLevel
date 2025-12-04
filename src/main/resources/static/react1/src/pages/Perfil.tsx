import React from 'react'

export default function Perfil() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Aquí iría la lógica de autenticación
    alert('Función de login en construcción')
  }

  return (
    <main className="main">
      <section className="section">
        <div className="container">
          <h1 className="section__title">🎮 Perfil Fulano</h1>

          <div style={{ maxWidth: '400px', margin: '0 auto' }}>
            <form onSubmit={handleSubmit}>
              <div className="card" style={{ padding: '32px' }}>
                <div style={{ marginBottom: '20px' }}>
                  <label 
                    
                    style={{ 
                      display: 'block', 
                      marginBottom: '8px', 
                      fontWeight: '500',
                      color: 'var(--accent-primary)'
                    }}
                  >
                    Nombre :Manuela Gonzala Carvajal    
                  </label>
                 
                </div>

                <div style={{ marginBottom: '24px' }}>
                  <label 
                   
                    style={{ 
                      display: 'block', 
                      marginBottom: '8px', 
                      fontWeight: '500',
                      color: 'var(--accent-primary)'
                    }}
                  >
                    Email:soy_rosita@gmailcom
                  </label>
                  
                </div>

                  <div style={{ marginBottom: '24px' }}>
                  <label 
                   
                    style={{ 
                      display: 'block', 
                      marginBottom: '8px', 
                      fontWeight: '500',
                      color: 'var(--accent-primary)'
                    }}
                  >
                    Telefono: +56 9 87654321
                  </label>
                  
                </div>

                  <div style={{ marginBottom: '24px' }}>
                  <label 
                   
                    style={{ 
                      display: 'block', 
                      marginBottom: '8px', 
                      fontWeight: '500',
                      color: 'var(--accent-primary)'
                    }}
                  >
                    Direccion : Chicureo 69
                  </label>
                  
                </div>

              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  )
}