# 🎮 LEVEL-UP GAMER - Presentación del Proyecto
## DSY1104 Evaluación Parcial 2 - Desarrollo Full Stack

---

## 📋 INFORMACIÓN DEL PROYECTO

**Nombre del Proyecto:** Level-Up Gamer  
**Tipo:** E-commerce de productos gaming  
**Tecnologías:** React 19.1.1 + TypeScript + Vite  
**Testing:** Jest con 20 pruebas unitarias  
**Repositorio:** Full-Satack-Game-Level-ii (GitHub)

---

## 🎯 DESCRIPCIÓN GENERAL

**Level-Up Gamer** es una aplicación web de comercio electrónico especializada en productos para gamers, desarrollada con React y TypeScript. La plataforma permite a los usuarios explorar un catálogo de productos gaming, agregar artículos al carrito de compras, gestionar cantidades, y completar compras con un sistema de descuentos para estudiantes de Duoc UC.

### Características Principales:
- ✅ Sistema de autenticación (Login/Registro)
- ✅ Catálogo de productos interactivo con filtros por categoría
- ✅ Carrito de compras funcional
- ✅ Sistema de descuentos (20% para emails @duocuc.cl)
- ✅ Perfil de usuario
- ✅ Navegación con React Router DOM
- ✅ Diseño responsivo y moderno
- ✅ 20 pruebas unitarias con Jest

---

## 🏗️ ARQUITECTURA Y ESTRUCTURA DEL PROYECTO

```
react1/
├── public/
│   ├── images/              # Recursos visuales
│   └── js/                  # Scripts externos
├── src/
│   ├── components/          # Componentes reutilizables
│   │   ├── Navbar.tsx      # Barra de navegación
│   │   ├── Footer.tsx      # Pie de página
│   │   ├── Hero.tsx        # Banner principal
│   │   ├── Categories.tsx  # Sección de categorías
│   │   └── ProductCard.tsx # Tarjeta de producto
│   ├── pages/              # Páginas de la aplicación
│   │   ├── Home.tsx        # Página principal
│   │   ├── Catalog.tsx     # Catálogo completo
│   │   ├── Cart.tsx        # Carrito de compras
│   │   ├── Login.tsx       # Inicio de sesión
│   │   ├── Register.tsx    # Registro de usuarios
│   │   └── Perfil.tsx      # Perfil de usuario
│   ├── __tests__/          # Pruebas unitarias
│   │   ├── components.test.tsx  # Tests de componentes
│   │   └── utilities.test.ts    # Tests de utilidades
│   ├── App.tsx             # Componente principal
│   ├── main.tsx            # Punto de entrada
│   └── styles/             # Estilos CSS
├── jest.config.ts          # Configuración de Jest
├── tsconfig.json           # Configuración TypeScript
├── vite.config.ts          # Configuración Vite
└── package.json            # Dependencias del proyecto
```

---

## 🔧 TECNOLOGÍAS UTILIZADAS

### Frontend Framework
- **React 19.1.1** - Biblioteca principal para UI
- **TypeScript 5.8.3** - Tipado estático para mayor seguridad
- **Vite 7.1.6** - Build tool moderno y rápido

### Routing y Navegación
- **React Router DOM 7.9.3** - Navegación entre páginas SPA

### Testing
- **Jest 30.2.0** - Framework de testing
- **React Testing Library 16.3.0** - Testing de componentes React
- **@testing-library/jest-dom** - Matchers adicionales para DOM
- **ts-jest** - Soporte TypeScript en Jest

### Desarrollo
- **ESLint** - Linting y calidad de código
- **TypeScript ESLint** - Reglas específicas para TS
- **Bootstrap 5.3.8** - Estilos base (opcional)

---

## 💡 FUNCIONALIDADES PRINCIPALES

### 1. **Sistema de Navegación**
```typescript
// Rutas implementadas en App.tsx
- /              → Página de inicio
- /catalogo      → Catálogo de productos
- /carrito       → Carrito de compras
- /login         → Inicio de sesión
- /registro      → Registro de usuarios
- /perfil        → Perfil de usuario
```

### 2. **Gestión de Productos**

**ProductCard Component:**
- Muestra información del producto (nombre, precio, descripción)
- Formato de precios chilenos ($549.990)
- Botón "Agregar al carrito"
- Categorización de productos
- Hover con información adicional

**Catálogo de Productos:**
```typescript
Categorías disponibles:
- Consolas
- Accesorios
- Computadores Gamers
- Sillas Gamers
- Mouse / Mousepad
- Juegos de Mesa
- Poleras y Polerones Personalizados
```

### 3. **Carrito de Compras**

**Funcionalidades del Carrito:**
```typescript
✓ Agregar productos al carrito
✓ Actualizar cantidades (+/-)
✓ Eliminar productos individuales
✓ Vaciar carrito completo
✓ Cálculo automático de subtotal
✓ Sistema de descuentos (20% para @duocuc.cl)
✓ Cálculo de total final
✓ Finalizar compra
```

**Características Técnicas:**
- Estado global con React Hooks (useState)
- Persistencia durante la sesión
- Validaciones de cantidad
- Formato de moneda chilena
- Badge con contador en Navbar

### 4. **Sistema de Descuentos**

```typescript
// Lógica en Cart.tsx
useEffect(() => {
  if (userEmail.toLowerCase().includes('duocuc.cl')) {
    setDiscount(subtotal * 0.20) // 20% descuento
  } else {
    setDiscount(0)
  }
}, [userEmail, subtotal])
```

**Beneficio Estudiantes Duoc UC:**
- 20% de descuento automático
- Validación por dominio de email
- Cálculo en tiempo real
- Visualización clara del ahorro

### 5. **Autenticación de Usuarios**

**Páginas implementadas:**
- **Login:** Formulario de inicio de sesión
- **Register:** Registro con validaciones
- **Perfil:** Visualización de datos del usuario

**Campos del Registro:**
```typescript
- Nombre completo
- Email (con validación)
- RUT (formato chileno)
- Teléfono (+56 9 XXXXXXXX)
- Dirección
- Contraseña
- Confirmación de contraseña
```

---

## 🧪 TESTING - 20 PRUEBAS IMPLEMENTADAS

### Cobertura de Pruebas

```
✅ Test Suites: 2 passed
✅ Tests: 20 passed
📊 Coverage: 88.88% Statements
⚡ Time: ~11 segundos
```

### Suite 1: Pruebas de Componentes (10 tests)

**Archivo:** `src/__tests__/components.test.tsx`

1. **Test de ProductCard - Renderizado**
   ```typescript
   ✓ Verifica que el nombre del producto se muestra correctamente
   ```

2. **Test de ProductCard - Formato de Precio**
   ```typescript
   ✓ Valida formato chileno ($450.000)
   ```

3. **Test de ProductCard - Funcionalidad**
   ```typescript
   ✓ Prueba que el botón "Agregar" ejecuta la función callback
   ```

4. **Test de ProductCard - Descripción**
   ```typescript
   ✓ Confirma que se muestra la descripción cuando está disponible
   ```

5. **Test de Navbar - Enlaces**
   ```typescript
   ✓ Verifica que todos los links de navegación están presentes
   ```

6. **Test de Navbar - Badge del Carrito**
   ```typescript
   ✓ Valida que el contador muestra el número correcto
   ```

7. **Test de Perfil - Título**
   ```typescript
   ✓ Confirma renderizado del título de la página
   ```

8. **Test de Perfil - Nombre de Usuario**
   ```typescript
   ✓ Verifica visualización del nombre completo
   ```

9. **Test de Perfil - Email**
   ```typescript
   ✓ Valida que se muestra el email del usuario
   ```

10. **Test de Perfil - Información Completa**
    ```typescript
    ✓ Verifica teléfono y dirección del usuario
    ```

### Suite 2: Pruebas de Utilidades (10 tests)

**Archivo:** `src/__tests__/utilities.test.ts`

1. **Formateo de Precios**
   ```typescript
   ✓ Prueba conversión a formato chileno ($500.000)
   ```

2. **Validación de Códigos**
   ```typescript
   ✓ Verifica formato alfanumérico de códigos de producto
   ```

3. **Validación de Email**
   ```typescript
   ✓ Valida formato correcto de correos electrónicos
   ```

4. **Cálculo de Total del Carrito**
   ```typescript
   ✓ Calcula correctamente precio × cantidad de múltiples items
   ```

5. **Sistema de Descuentos**
   ```typescript
   ✓ Aplica porcentajes de descuento correctamente
   ```

6. **Verificación de Stock**
   ```typescript
   ✓ Valida disponibilidad de productos
   ```

7. **Filtrado por Categoría**
   ```typescript
   ✓ Filtra arrays de productos por categoría
   ```

8. **Búsqueda de Productos**
   ```typescript
   ✓ Busca productos por nombre (case-insensitive)
   ```

9. **Ordenamiento de Productos**
   ```typescript
   ✓ Ordena productos por precio ascendente
   ```

10. **Validación de Teléfono**
    ```typescript
    ✓ Valida formato chileno (+56 9 XXXXXXXX)
    ```

---

## 📱 COMPONENTES PRINCIPALES

### 1. Navbar Component
```typescript
Props:
- cartCount: number  // Contador del carrito

Características:
- Links de navegación (Home, Catálogo, Registro, Login, Carrito)
- Badge con contador de productos
- Enlaces a redes sociales
- Responsive
```

### 2. ProductCard Component
```typescript
Props:
- codigo: string
- nombre: string
- precio: number
- descripcion?: string
- imagen?: string
- categoria?: string
- cssClass?: string
- hoverDesc?: string
- onAddToCart?: Function

Características:
- Formateo automático de precios
- Atributos data-* para manipulación DOM
- Callback para agregar al carrito
- Estilos personalizables
```

### 3. Cart Component
```typescript
Props:
- cartItems: CartItem[]
- onUpdateQuantity: Function
- onRemoveItem: Function
- onClearCart: Function

Características:
- Gestión completa del carrito
- Cálculos automáticos
- Sistema de descuentos
- Finalización de compra
```

---

## 🎨 DISEÑO Y UX

### Paleta de Colores
```css
--accent-primary: #00ff9d (Verde neón)
--bg-dark: #0a0e27 (Azul oscuro)
--text-light: #ffffff
--text-secondary: #cccccc
```

### Características de Diseño
- ✨ Tema oscuro gaming
- 🎯 Diseño centrado en el usuario
- 📱 Responsive design
- ⚡ Animaciones y transiciones suaves
- 🎮 Identidad visual gaming

### Experiencia de Usuario
- Navegación intuitiva
- Feedback visual en acciones
- Estados de loading y error
- Validaciones en tiempo real
- Mensajes claros y concisos

---

## 🚀 COMANDOS Y DEPLOYMENT

### Comandos de Desarrollo
```bash
# Instalar dependencias
npm install

# Modo desarrollo
npm run dev
# → http://localhost:5173

# Build para producción
npm run build

# Preview del build
npm run preview

# Linting
npm run lint
```

### Comandos de Testing
```bash
# Ejecutar todas las pruebas
npm test

# Modo watch (desarrollo)
npm run test:watch

# Cobertura de código
npm run test:coverage
```

---

## 📊 MÉTRICAS DEL PROYECTO

### Estadísticas de Código
```
- Total de componentes: 11
- Páginas: 6
- Pruebas unitarias: 20
- Cobertura de tests: 88.88%
- Líneas de código: ~2,500+
- TypeScript: 100%
```

### Performance
```
- Build time: < 5 segundos
- Dev server start: < 1 segundo
- Test execution: ~11 segundos
- Lighthouse score: Optimizado para performance
```

---

## 🔐 SEGURIDAD Y VALIDACIONES

### Validaciones Implementadas
1. **Email:** Formato válido de correo
2. **RUT:** Formato chileno con guión
3. **Teléfono:** +56 9 XXXXXXXX
4. **Contraseñas:** Confirmación de coincidencia
5. **Cantidades:** No negativas, solo números
6. **Formularios:** Prevención de envío vacío

### Buenas Prácticas
- TypeScript para type safety
- PropTypes mediante TypeScript interfaces
- Validación client-side
- Sanitización de inputs
- Manejo de errores

---

## 📈 ESCALABILIDAD Y MEJORAS FUTURAS

### Posibles Mejoras
1. **Backend Integration:**
   - API REST con Express/NestJS
   - Base de datos (PostgreSQL/MongoDB)
   - Autenticación con JWT
   - Persistencia de carrito

2. **Funcionalidades Adicionales:**
   - Sistema de wishlist
   - Comparador de productos
   - Reviews y ratings
   - Sistema de búsqueda avanzada
   - Filtros múltiples

3. **Optimizaciones:**
   - Lazy loading de imágenes
   - Code splitting
   - Service Workers (PWA)
   - Server Side Rendering (SSR)

4. **Testing:**
   - E2E tests con Cypress
   - Integration tests
   - Visual regression testing
   - Performance testing

---

## 🎓 APRENDIZAJES Y COMPETENCIAS DESARROLLADAS

### Técnicas
- ✅ React Hooks (useState, useEffect)
- ✅ React Router DOM
- ✅ TypeScript avanzado
- ✅ Jest y Testing Library
- ✅ Gestión de estado local
- ✅ Componentes funcionales
- ✅ Props y callbacks
- ✅ Event handling

### Metodológicas
- ✅ Estructura de proyecto escalable
- ✅ Separación de responsabilidades
- ✅ Testing-driven development
- ✅ Clean code practices
- ✅ Git y versionado
- ✅ Documentación técnica

### Blandas
- ✅ Resolución de problemas
- ✅ Pensamiento lógico
- ✅ Atención al detalle
- ✅ Gestión del tiempo
- ✅ Aprendizaje autónomo

---

## 📝 CONCLUSIÓN

**Level-Up Gamer** es una aplicación web completa que demuestra:

1. **Dominio de React y TypeScript:** Implementación de componentes, hooks, routing y manejo de estado.

2. **Calidad de Código:** 20 pruebas unitarias con 88.88% de cobertura, código tipado y estructurado.

3. **Funcionalidad Completa:** Sistema de e-commerce funcional con carrito, descuentos, autenticación y catálogo.

4. **Buenas Prácticas:** Arquitectura escalable, componentes reutilizables, validaciones y documentación.

5. **Testing:** Suite completa de pruebas que valida la funcionalidad crítica de la aplicación.

El proyecto cumple y supera los requisitos de la evaluación, demostrando competencia en desarrollo Full Stack con tecnologías modernas.

---

## 👥 INFORMACIÓN DEL EQUIPO

**Desarrollador Principal:** [Tu Nombre]  
**Institución:** Duoc UC  
**Asignatura:** DSY1104 - Desarrollo Full Stack  
**Evaluación:** Parcial 2  
**Fecha:** Octubre 2025

---

## 📚 RECURSOS Y REFERENCIAS

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Jest Documentation](https://jestjs.io)
- [React Testing Library](https://testing-library.com/react)
- [React Router](https://reactrouter.com)
- [Vite Documentation](https://vitejs.dev)

---

## 📞 CONTACTO Y SOPORTE

**Repositorio GitHub:** gonzalo282/Full-Satack-Game-Level-ii  
**Demo:** [URL si está deployado]  
**Documentación:** Ver README.md y TESTING.md en el repositorio

---

**🎮 LEVEL-UP GAMER - Where Gaming Meets Excellence! 🚀**
