

type ProductCardProps = {
  codigo: string
  nombre: string
  precio: number
  descripcion?: string
  imagen?: string
  categoria?: string
  cssClass?: string
  hoverDesc?: string
  onAddToCart?: (product: { codigo: string, nombre: string, precio: number }) => void
}

export default function ProductCard({ 
  codigo, 
  nombre, 
  precio, 
  descripcion,
  categoria,
  cssClass,
  hoverDesc,
  onAddToCart 
}: ProductCardProps) {
  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart({ codigo, nombre, precio })
    }
  }

  const formatPrice = (price: number) => {
    return `$${price.toLocaleString('es-CL')}`
  }

  return (
    <article 
      className="card product" 
      data-categoria={categoria}
      data-codigo={codigo} 
      data-nombre={nombre} 
      data-precio={precio}
    >
      <div className={`product__img ${cssClass || ''}`}></div>
      <h3 className="product__title">{nombre}</h3>
      <p className="product__desc">{descripcion}</p>
      <p className="product__price">{formatPrice(precio)}</p>
      <button className="btn btn--add add-to-cart" onClick={handleAddToCart}>
        Agregar
      </button>
      {hoverDesc && (
        <div className="hover-desc">
          {hoverDesc}
        </div>
      )}
    </article>
  )
}