export default function Footer() {
  return (
    <footer className="pro-footer">
      <div className="pro-footer__inner container">
        <a className="brand" href="#">
          <img src="/images/logo.png" alt="Level-Up Gamer" loading="lazy" />
        </a>

        <div className="cols">
          <div className="col">
            <h4>Horario de Atención</h4>
            <ul>
              <li>Lunes a Viernes</li>
              <li>08:00 a 17:30</li>
              <li>Email: <a href="mailto:soporte@levelupgamer.com">soporte@levelupgamer.com</a></li>
            </ul>
          </div>
          <div className="col">
            <h4>Corporativo</h4>
            <ul>
              <li><a href="#">Conoce Nuestras Tiendas</a></li>
              <li><a href="#">Política de Devoluciones</a></li>
              <li><a href="#">Seguimientos de Pedidos</a></li>
              <li><a href="#">Lo Mejor del Gamer</a></li>
            </ul>
          </div>
          <div className="col">
            <h4>Mi Cuenta</h4>
            <ul>
              <li><a href="#">Historial de pedidos</a></li>
              <li><a href="#">Favoritos</a></li>
              <li><a href="#">Mi cuenta</a></li>
              <li><a href="#">Mis direcciones</a></li>
            </ul>
          </div>
          <div className="cta">
            <a className="wa" href="https://wa.me/56900000000" target="_blank" rel="noopener">📲 Escríbenos por WhatsApp</a>
          </div>
        </div>

        <div className="copy">© 2025 Level-Up Gamer. Todos los derechos reservados.</div>
      </div>
    </footer>
  )
}