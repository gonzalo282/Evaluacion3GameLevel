# IE1.1 - Contenido Web con HTML5 y CSS3

## Indicador de Evaluación
**"Crea contenido web incorporando estructura y etiquetado de la versión actual de HTML, incorporando elementos de estilo de diseño en el sitio web usando versión actual de CSS."**

---

## ✅ Cumplimiento en GameLevelUp

### 1. Estructura HTML5 Semántica

El proyecto utiliza etiquetas HTML5 semánticas en todos los componentes React:

```html
<!-- Estructura principal del sitio -->
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>GameLevelUp - Tienda Gamer</title>
</head>
<body>
  <div id="root"></div>
</body>
</html>
```

### 2. Etiquetas Semánticas Utilizadas

| Etiqueta | Uso en el Proyecto |
|----------|-------------------|
| `<header>` | Cabecera con logo y navegación |
| `<nav>` | Menú de navegación principal |
| `<main>` | Contenido principal de cada página |
| `<section>` | Secciones de productos, categorías |
| `<article>` | Tarjetas de productos individuales |
| `<footer>` | Pie de página con información |
| `<aside>` | Carrito lateral, filtros |

### 3. Formularios Estructurados

```jsx
<form onSubmit={handleSubmit}>
  <label htmlFor="email">Correo electrónico</label>
  <input 
    type="email" 
    id="email" 
    name="email"
    required
    placeholder="ejemplo@correo.com"
  />
  
  <label htmlFor="password">Contraseña</label>
  <input 
    type="password" 
    id="password" 
    name="password"
    minLength={6}
    required
  />
  
  <button type="submit">Iniciar Sesión</button>
</form>
```

### 4. Estilos CSS3 Modernos

#### Variables CSS (Custom Properties)
```css
:root {
  --primary-color: #6366f1;
  --secondary-color: #8b5cf6;
  --bg-dark: #1a1a2e;
  --text-light: #ffffff;
  --success: #10b981;
  --danger: #ef4444;
}
```

#### Flexbox para Layouts
```css
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
}

.nav-links {
  display: flex;
  gap: 1.5rem;
}
```

#### CSS Grid para Productos
```css
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
  padding: 2rem;
}
```

#### Transiciones y Animaciones
```css
.product-card {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
```

### 5. Imágenes con Accesibilidad

```jsx
<img 
  src={producto.imagen} 
  alt={`Imagen de ${producto.nombre}`}
  loading="lazy"
/>
```

---

## 📁 Archivos Relevantes

- `src/main/resources/static/react1/index.html` - HTML principal
- `src/main/resources/static/react1/src/App.css` - Estilos globales
- `src/main/resources/static/react1/src/index.css` - Reset y base
- `src/main/resources/static/react1/src/components/` - Componentes con JSX

---

## 🎯 Demostración

La estructura HTML5 y CSS3 se puede verificar:
1. Abriendo las DevTools del navegador (F12)
2. Inspeccionando la pestaña "Elements"
3. Verificando las etiquetas semánticas en el DOM
4. Revisando los estilos computados en la pestaña "Styles"

---

**Fecha:** Diciembre 2024  
**Proyecto:** GameLevelUp - E-Commerce Gaming
