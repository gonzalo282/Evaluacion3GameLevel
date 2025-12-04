
import { Link } from 'react-router-dom'

type NavbarProps = {
  cartCount?: number
}

export default function Navbar({ cartCount = 0 }: NavbarProps) {
  return (
    <header className="navbar" role="banner">
      <div className="navbar__brand">
        <Link to="/" className="navbar__logo" aria-label="Inicio Level-Up Gamer">
          <img src="/images/logo.png" alt="Level-Up Gamer" />
        </Link>
      </div>

      <nav className="navbar__nav" role="navigation" aria-label="Principal">
        <Link className="nav__link" to="/">Inicio</Link>
        <Link className="nav__link" to="/catalogo">Catálogo</Link>
        <Link className="nav__link" to="/registro">Registro</Link>
        <Link className="nav__link" to="/login">Mi Cuenta</Link>
        <Link className="nav__link" to="/carrito" aria-label="Carrito">
          Carrito <span id="cart-badge" className="badge" aria-live="polite">{cartCount}</span>
        </Link>
        <Link className="nav__link" to="/admin/login">Productos</Link>
      </nav>

      {/* Redes sociales en el header */}
      <div className="navbar__social" aria-label="Síguenos en redes">
        <span className="social__label hide-xs">Síguenos</span>

        <a className="soc soc--fb" href="https://facebook.com/tu-pagina" target="_blank" rel="noopener" aria-label="Facebook">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M22 12.07C22 6.48 17.52 2 11.93 2 6.35 2 1.87 6.48 1.87 12.07c0 4.99 3.65 9.13 8.43 9.93v-7.02H7.9v-2.91h2.4V9.41c0-2.37 1.41-3.68 3.57-3.68 1.03 0 2.11.18 2.11.18v2.32h-1.19c-1.17 0-1.54.73-1.54 1.49v1.79h2.63l-.42 2.91h-2.21v7.02c4.78-.8 8.43-4.94 8.43-9.93z"/>
          </svg>
        </a>

        <a className="soc soc--tw" href="https://twitter.com/tu-usuario" target="_blank" rel="noopener" aria-label="X/Twitter">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M17.21 3H20l-6.54 7.47L21 21h-5.98l-4.68-5.6L4.84 21H2l7.16-8.17L3 3h6.08l4.26 5.06L17.21 3Zm-1.52 16.03h2.07L8.41 4.9H6.26l9.43 14.13Z"/>
          </svg>
        </a>

        <a className="soc soc--ig" href="https://instagram.com/tu-usuario" target="_blank" rel="noopener" aria-label="Instagram">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.96.24 2.67.52.72.28 1.33.66 1.93 1.26.6.6.98 1.21 1.26 1.93.28.71.47 1.5.52 2.67.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.24 1.96-.52 2.67-.28.72-.66 1.33-1.26 1.93-.6.6-1.21.98-1.93 1.26-.71.28-1.5.47-2.67.52-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.96-.24-2.67-.52a5.35 5.35 0 0 1-1.93-1.26 5.35 5.35 0 0 1-1.26-1.93c-.28-.71-.47-1.5-.52-2.67C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.24-1.96.52-2.67.28-.72.66-1.33 1.26-1.93.6-.6 1.21-.98 1.93-1.26.71-.28 1.5-.47 2.67-.52C8.42 2.17 8.8 2.16 12 2.16Zm0 1.8c-3.14 0-3.51.01-4.75.07-.98.05-1.51.21-1.86.35-.47.18-.8.39-1.15.73-.34.35-.55.68-.73 1.15-.14.35-.3.88-.35 1.86-.06 1.24-.07 1.61-.07 4.75s.01 3.51.07 4.75c.05.98.21 1.51.35 1.86.18.47.39.8.73 1.15.35.34.68.55 1.15.73.35.14.88.3 1.86.35 1.24.06 1.61.07 4.75.07s3.51-.01 4.75-.07c.98-.05 1.51-.21 1.86-.35.47-.18.8-.39 1.15-.73.34-.35.55-.68.73-1.15.14-.35.3-.88.35-1.86.06-1.24.07-1.61.07-4.75s-.01-3.51-.07-4.75c-.05-.98-.21-1.51-.35-1.86a3.59 3.59 0 0 0-.73-1.15 3.59 3.59 0 0 0-1.15-.73c-.35-.14-.88-.3-1.86-.35-1.24-.06-1.61-.07-4.75-.07Zm0 3.41a4.63 4.63 0 1 1 0 9.26 4.63 4.63 0 0 1 0-9.26Zm0 1.8a2.83 2.83 0 1 0 0 5.66 2.83 2.83 0 0 0 0-5.66Zm5.89-2.02a1.08 1.08 0 1 1 0 2.16 1.08 1.08 0 0 1 0-2.16Z"/>
          </svg>
        </a>
      </div>
    </header>
  )
}