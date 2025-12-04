import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import ProductCard from '../components/ProductCard'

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

type CatalogProps = {
  onAddToCart?: (product: { codigo: string, nombre: string, precio: number }) => void
}

export default function Catalog({ onAddToCart }: CatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('')
  const [allProducts, setAllProducts] = useState<Producto[]>([])
  const [filteredProducts, setFilteredProducts] = useState<Producto[]>([])
  const [loading, setLoading] = useState(true)
  const location = useLocation()

  // Cargar productos desde el backend
  useEffect(() => {
    const cargarProductos = async () => {
      try {
        const response = await fetch('http://localhost:8081/api/productos')
        const data = await response.json()
        setAllProducts(data)
        setFilteredProducts(data)
        setLoading(false)
      } catch (error) {
        console.error('Error al cargar productos:', error)
        setLoading(false)
      }
    }

    cargarProductos()
  }, [])

  // Leer parámetro de categoría de la URL
  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const categoryFromUrl = params.get('cat') || ''
    setSelectedCategory(categoryFromUrl)
  }, [location])

  // Filtrar productos cuando cambia la categoría
  useEffect(() => {
    if (selectedCategory) {
      setFilteredProducts(allProducts.filter(product => 
        product.categoria === selectedCategory
      ))
    } else {
      setFilteredProducts(allProducts)
    }
  }, [selectedCategory, allProducts])

  const handleCategoryChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedCategory(event.target.value)
  }

  if (loading) {
    return (
      <main className="main">
        <section className="section">
          <h1 className="section__title">🎮 Catálogo</h1>
          <p style={{ textAlign: 'center', padding: '40px' }}>Cargando productos...</p>
        </section>
      </main>
    )
  }

  return (
    <main className="main">
      <section className="section">
        <h1 className="section__title">🎮 Catálogo</h1>

        <div className="filters" style={{ marginBottom: '12px' }}>
          <label htmlFor="sel-cat">Filtrar por categoría:</label>
          <select 
            id="sel-cat" 
            value={selectedCategory} 
            onChange={handleCategoryChange}
          >
            <option value="">Todas</option>
            <option>Consolas</option>
            <option>Accesorios</option>
            <option>Computadores Gamers</option>
            <option>Sillas Gamers</option>
            <option>Mouse</option>
            <option>Mousepad</option>
            <option>Juegos de Mesa</option>
            <option>Poleras Personalizadas</option>
            <option>Polerones Gamers Personalizados</option>
          </select>
        </div>

        {/* Productos */}
        <div id="catalog-grid" className="grid grid--products">
          {filteredProducts.length === 0 ? (
            <p style={{ textAlign: 'center', padding: '40px', gridColumn: '1/-1' }}>
              No hay productos disponibles
            </p>
          ) : (
            filteredProducts.map(product => (
              <ProductCard
                key={product.codigo}
                codigo={product.codigo}
                nombre={product.nombre}
                precio={product.precio}
                descripcion={product.descripcion}
                categoria={product.categoria}
                cssClass={product.cssClass}
                hoverDesc={product.hoverDesc}
                onAddToCart={onAddToCart}
              />
            ))
          )}
        </div>
      </section>
    </main>
  )
}