type CardProps = {
  title: string
  text: string
  width?: number
  color?: string   // color de fondo (ej: primary, danger, warning, light...)
}

export default function Card({ title, text, width = 350, color = "light" }: CardProps) {
  // Detectar si el color es "oscuro"
  const isDark = ["primary", "secondary", "success", "danger", "dark"].includes(color)

  return (
    <div
      className={`card border-0 bg-${color} ${isDark ? "text-light" : "text-dark"}`}
      style={{ width: `${width}px` }}
    >
      <div className="card-body">
        <h5 className="card-title">{title}</h5>
        <p className="card-text">{text}</p>
        <a href="#" className={`btn ${isDark ? "btn-light" : "btn-dark"}`}>
          Acción
        </a>
      </div>
    </div>
  )
}
