import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import '@testing-library/jest-dom'
import ProductCard from '../components/ProductCard'
import Navbar from '../components/Navbar'
import Perfil from '../pages/Perfil'

// Helper para renderizar componentes que usan react-router
const renderWithRouter = (component: React.ReactElement) => {
  return render(<BrowserRouter>{component}</BrowserRouter>)
}

describe('Suite de Pruebas - Level-Up Gamer', () => {
  
  // PRUEBA 1: Verificar que ProductCard renderiza correctamente
  test('1. ProductCard debe renderizar el nombre del producto', () => {
    render(
      <ProductCard 
        codigo="001" 
        nombre="PlayStation 5" 
        precio={500000} 
      />
    )
    
    expect(screen.getByText('PlayStation 5')).toBeInTheDocument()
  })

  // PRUEBA 2: Verificar formato de precio en ProductCard
  test('2. ProductCard debe formatear el precio correctamente', () => {
    render(
      <ProductCard 
        codigo="002" 
        nombre="Xbox Series X" 
        precio={450000} 
      />
    )
    
    expect(screen.getByText('$450.000')).toBeInTheDocument()
  })

  // PRUEBA 3: Verificar que el botón de agregar funciona
  test('3. ProductCard debe llamar a onAddToCart al hacer click en Agregar', () => {
    const mockAddToCart = jest.fn()
    
    render(
      <ProductCard 
        codigo="003" 
        nombre="Nintendo Switch" 
        precio={300000}
        onAddToCart={mockAddToCart}
      />
    )
    
    const addButton = screen.getByText('Agregar')
    fireEvent.click(addButton)
    
    expect(mockAddToCart).toHaveBeenCalledWith({
      codigo: '003',
      nombre: 'Nintendo Switch',
      precio: 300000
    })
  })

  // PRUEBA 4: Verificar que ProductCard muestra la descripción
  test('4. ProductCard debe mostrar la descripción cuando se proporciona', () => {
    render(
      <ProductCard 
        codigo="004" 
        nombre="Steam Deck" 
        precio={400000}
        descripcion="Consola portátil para PC gaming"
      />
    )
    
    expect(screen.getByText('Consola portátil para PC gaming')).toBeInTheDocument()
  })

  // PRUEBA 5: Verificar que Navbar renderiza todos los links
  test('5. Navbar debe renderizar todos los enlaces de navegación', () => {
    renderWithRouter(<Navbar cartCount={0} />)
    
    expect(screen.getByText('Inicio')).toBeInTheDocument()
    expect(screen.getByText('Catálogo')).toBeInTheDocument()
    expect(screen.getByText('Registro')).toBeInTheDocument()
    expect(screen.getByText('Mi Cuenta')).toBeInTheDocument()
  })

  // PRUEBA 6: Verificar contador del carrito en Navbar
  test('6. Navbar debe mostrar el contador del carrito correctamente', () => {
    renderWithRouter(<Navbar cartCount={5} />)
    
    const badge = screen.getByText('5')
    expect(badge).toBeInTheDocument()
    expect(badge).toHaveClass('badge')
  })

  // PRUEBA 7: Verificar que Perfil renderiza el título
  test('7. Perfil debe mostrar el título correctamente', () => {
    renderWithRouter(<Perfil />)
    
    expect(screen.getByText('🎮 Perfil Fulano')).toBeInTheDocument()
  })

  // PRUEBA 8: Verificar que Perfil muestra el nombre del usuario
  test('8. Perfil debe mostrar el nombre del usuario', () => {
    renderWithRouter(<Perfil />)
    
    expect(screen.getByText(/Manuela Gonzala Carvajal/)).toBeInTheDocument()
  })

  // PRUEBA 9: Verificar que Perfil muestra el email
  test('9. Perfil debe mostrar el email del usuario', () => {
    renderWithRouter(<Perfil />)
    
    expect(screen.getByText(/soy_rosita@gmailcom/)).toBeInTheDocument()
  })

  // PRUEBA 10: Verificar que Perfil muestra el teléfono y dirección
  test('10. Perfil debe mostrar información de contacto completa', () => {
    renderWithRouter(<Perfil />)
    
    expect(screen.getByText(/\+56 9 87654321/)).toBeInTheDocument()
    expect(screen.getByText(/Chicureo 69/)).toBeInTheDocument()
  })
})
