import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__content">
        <h1 className="hero__title">Sube de nivel tu setup 🎮</h1>
        <p className="hero__subtitle">
          Consolas, accesorios, PC gamers y más — despacho a todo Chile.
        </p>
        <div className="hero__actions">
          <Link to="/catalogo" className="btn btn--primary">
            Ver catálogo
          </Link>
          <a className="btn btn--ghost" href="#categorias">
            Explorar categorías
          </a>
        </div>
      </div>
    </section>
  )
}