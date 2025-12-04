import Hero from '../components/Hero'
import Categories from '../components/Categories' 
import ProductCard from '../components/ProductCard'

// Productos destacados exactamente como en el HTML original
const featuredProducts = [
  {
    codigo: "CO001",
    nombre: "PlayStation 5",
    precio: 549990,
    descripcion: "Consola de nueva generación con cargas ultrarrápidas y gráficos impresionantes.",
    categoria: "Consolas",
    cssClass: "product--ps5",
    hoverDesc: "🚀 Experimenta la velocidad del SSD y gráficos con Ray Tracing en la consola más potente de Sony."
  },
  {
    codigo: "AC002",
    nombre: "HyperX Cloud II",
    precio: 79990,
    descripcion: "Sonido envolvente, micrófono desmontable y comodidad para largas sesiones.",
    categoria: "Accesorios",
    cssClass: "product--hyperx",
    hoverDesc: "HyperX Cloud II\n🎧 Audio envolvente 7.1, micrófono desmontable y comodidad premium para largas maratones de juego o stream."
  },
  {
    codigo: "MS001",
    nombre: "Logitech G502 HERO",
    precio: 49990,
    descripcion: "Sensor de alta precisión, pesos ajustables y botones programables.",
    categoria: "Mouse",
    cssClass: "product--logitech",
    hoverDesc: "Logitech G502 HERO\n⚡ Sensor HERO de 25.600 DPI, 11 botones programables y pesos ajustables para una precisión total en tus partidas."
  },
  {
    codigo: "PC001",
    nombre: "PC Gamer",
    precio: 980000,
    descripcion: "El mejor PC gamer del mercado pensado en la mejor jugabilidad posible.",
    categoria: "Computadores Gamers",
    cssClass: "product--pcgamer",
    hoverDesc: "PC Gamer\n💻 Una bestia con potencia de última generación, pensada para correr tus juegos favoritos en máxima calidad."
  }
];

type HomeProps = {
  onAddToCart?: (product: { codigo: string, nombre: string, precio: number }) => void
}

export default function Home({ onAddToCart }: HomeProps) {
  return (
    <main id="main" className="main">
      <Hero />
      <Categories />
      
      {/* DESTACADOS */}
      <section className="section destacados">
        <h2 className="section__title">🏆 Destacados</h2>
        <div className="grid grid--products" id="home-products">
          {featuredProducts.map(product => (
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
          ))}
        </div>
      </section>

      {/* VIDEO */}
      <section className="section video">
        <h2 className="section__title">🎬 Último review</h2>
        <div className="video__frame">
          <video controls autoPlay muted loop playsInline>
            <source src="/images/trailer.mp4" type="video/mp4" />
            Tu navegador no soporta la reproducción de video.
          </video>
        </div>
      </section>
    </main>
  )
}