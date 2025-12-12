# IE2.1 - Frontend con JavaScript y Responsividad

## Indicador de Evaluación
**"Incorpora frontend basado en tecnología JS para la construcción de una aplicación web, integrando elementos de responsividad para el desarrollo de páginas web simples."**

---

## ✅ Cumplimiento en GameLevelUp

### 1. Tecnología JavaScript/TypeScript

El frontend está desarrollado con:

| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| **React** | 18.3 | Librería de UI |
| **TypeScript** | 5.x | Tipado estático |
| **Vite** | 6.x | Build tool |
| **React Router** | 6.x | Navegación SPA |

---

### 2. Componentes React con TypeScript

#### Componente Funcional con Hooks
```tsx
// ProductCard.tsx
import React, { useState } from 'react';

interface Product {
  id: number;
  nombre: string;
  precio: number;
  imagen: string;
  categoria: string;
}

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const [isHovered, setIsHovered] = useState(false);

  const formatPrice = (price: number): string => {
    return price.toLocaleString('es-CL', {
      style: 'currency',
      currency: 'CLP'
    });
  };

  return (
    <article 
      className="product-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img src={product.imagen} alt={product.nombre} />
      <h3>{product.nombre}</h3>
      <p className="price">{formatPrice(product.precio)}</p>
      <button 
        onClick={() => onAddToCart(product)}
        className={isHovered ? 'btn-active' : ''}
      >
        Agregar al Carrito
      </button>
    </article>
  );
};

export default ProductCard;
```

#### Hooks Utilizados
```tsx
// useState - Estado local
const [productos, setProductos] = useState<Product[]>([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState<string | null>(null);

// useEffect - Efectos secundarios
useEffect(() => {
  const fetchProductos = async () => {
    try {
      const data = await productoService.getAll();
      setProductos(data);
    } catch (err) {
      setError('Error al cargar productos');
    } finally {
      setLoading(false);
    }
  };
  
  fetchProductos();
}, []);

// useNavigate - Navegación
const navigate = useNavigate();
navigate('/catalogo');

// useParams - Parámetros de ruta
const { id } = useParams<{ id: string }>();
```

---

### 3. Diseño Responsivo

#### Media Queries
```css
/* Mobile First - Base para móviles */
.product-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  padding: 1rem;
}

/* Tablets (768px+) */
@media (min-width: 768px) {
  .product-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
    padding: 1.5rem;
  }
  
  .header {
    padding: 1rem 2rem;
  }
  
  .nav-menu {
    display: flex;
  }
  
  .hamburger {
    display: none;
  }
}

/* Desktop (1024px+) */
@media (min-width: 1024px) {
  .product-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 2rem;
    padding: 2rem;
  }
}

/* Large Desktop (1440px+) */
@media (min-width: 1440px) {
  .product-grid {
    grid-template-columns: repeat(4, 1fr);
    max-width: 1400px;
    margin: 0 auto;
  }
}
```

#### Viewport Meta Tag
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

#### Unidades Relativas
```css
/* rem para tamaños escalables */
.title {
  font-size: 2rem;      /* Relativo al root */
}

/* em para espaciado relativo */
.card {
  padding: 1.5em;       /* Relativo al font-size del elemento */
}

/* % y vw/vh para dimensiones fluidas */
.container {
  width: 100%;
  max-width: 1200px;
  padding: 0 5vw;
}

.hero {
  min-height: 80vh;
}
```

---

### 4. CSS Grid y Flexbox

#### Grid para Layout de Productos
```css
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}
```

#### Flexbox para Header y Navegación
```css
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
}

.nav-links {
  display: flex;
  gap: 1rem;
  align-items: center;
}

.card-content {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100%;
}
```

---

### 5. Imágenes Responsivas

```css
/* Imágenes fluidas */
img {
  max-width: 100%;
  height: auto;
}

/* Imágenes de producto */
.product-image {
  width: 100%;
  aspect-ratio: 4/3;
  object-fit: cover;
}
```

```jsx
// Lazy loading de imágenes
<img 
  src={producto.imagen} 
  alt={producto.nombre}
  loading="lazy"
/>
```

---

### 6. Menú Hamburguesa para Móviles

```tsx
const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  
  return (
    <header className="header">
      <div className="logo">🎮 GameLevelUp</div>
      
      {/* Menú hamburguesa - visible en móvil */}
      <button 
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Menú"
      >
        ☰
      </button>
      
      {/* Navegación - se oculta/muestra en móvil */}
      <nav className={`nav-menu ${menuOpen ? 'open' : ''}`}>
        <Link to="/">Inicio</Link>
        <Link to="/catalogo">Catálogo</Link>
        <Link to="/carrito">Carrito</Link>
      </nav>
    </header>
  );
};
```

```css
/* Estilos móvil */
.hamburger {
  display: block;
  font-size: 1.5rem;
  background: none;
  border: none;
  cursor: pointer;
}

.nav-menu {
  display: none;
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: var(--bg-dark);
  flex-direction: column;
  padding: 1rem;
}

.nav-menu.open {
  display: flex;
}

/* Estilos desktop */
@media (min-width: 768px) {
  .hamburger {
    display: none;
  }
  
  .nav-menu {
    display: flex;
    position: static;
    flex-direction: row;
    background: transparent;
  }
}
```

---

### 7. Navegación SPA con React Router

```tsx
// App.tsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalogo" element={<Catalogo />} />
          <Route path="/producto/:id" element={<ProductoDetalle />} />
          <Route path="/carrito" element={<Carrito />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin/*" element={<AdminRoutes />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
};
```

---

## 📁 Archivos Relevantes

- `src/main/resources/static/react1/src/App.tsx` - Componente principal
- `src/main/resources/static/react1/src/App.css` - Estilos responsivos
- `src/main/resources/static/react1/src/components/` - Componentes React
- `src/main/resources/static/react1/src/pages/` - Páginas de la app

---

## 🎯 Demostración

Para verificar la responsividad:
1. Abrir la aplicación en el navegador
2. Abrir DevTools (F12)
3. Activar "Toggle Device Toolbar" (Ctrl+Shift+M)
4. Probar diferentes tamaños de pantalla
5. Verificar que el layout se adapta correctamente

---

**Fecha:** Diciembre 2024  
**Proyecto:** GameLevelUp - E-Commerce Gaming
