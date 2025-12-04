# 🎨 SLIDES SUGERIDAS PARA PRESENTACIÓN
## Level-Up Gamer - Estructura Visual

---

## SLIDE 1: PORTADA
```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
         🎮 LEVEL-UP GAMER
    E-commerce de Productos Gaming
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

      React + TypeScript + Jest
         20 Pruebas Unitarias

    DSY1104 - Evaluación Parcial 2
           [Tu Nombre]
          Duoc UC - 2025
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

## SLIDE 2: AGENDA
```
┌─────────────────────────────────┐
│         📋 AGENDA               │
├─────────────────────────────────┤
│                                 │
│  1. Introducción al Proyecto   │
│  2. Tecnologías Utilizadas     │
│  3. Arquitectura               │
│  4. Funcionalidades            │
│  5. Testing (20 pruebas)       │
│  6. Demo en Vivo               │
│  7. Conclusiones               │
│  8. Preguntas                  │
│                                 │
└─────────────────────────────────┘
```

---

## SLIDE 3: ¿QUÉ ES LEVEL-UP GAMER?
```
┌────────────────────────────────────────┐
│      🎮 LEVEL-UP GAMER                 │
├────────────────────────────────────────┤
│                                        │
│  E-commerce especializado en           │
│  productos gaming                      │
│                                        │
│  ✓ Catálogo con 8 categorías          │
│  ✓ Carrito de compras funcional       │
│  ✓ Sistema de descuentos               │
│  ✓ Autenticación de usuarios          │
│  ✓ 20 pruebas unitarias                │
│                                        │
│  [Screenshot de la página principal]   │
│                                        │
└────────────────────────────────────────┘
```

---

## SLIDE 4: NÚMEROS DEL PROYECTO
```
┌─────────────────────────────────────────┐
│         📊 EN NÚMEROS                   │
├─────────────────────────────────────────┤
│                                         │
│        20                               │
│    ✅ Pruebas Unitarias                 │
│                                         │
│      88.88%                             │
│    📈 Cobertura de Código               │
│                                         │
│        11                               │
│    🧩 Componentes                       │
│                                         │
│         6                               │
│    📄 Páginas/Rutas                     │
│                                         │
│       100%                              │
│    💙 TypeScript                        │
│                                         │
└─────────────────────────────────────────┘
```

---

## SLIDE 5: STACK TECNOLÓGICO
```
┌──────────────────────────────────────────┐
│       🔧 TECNOLOGÍAS                     │
├──────────────────────────────────────────┤
│                                          │
│  FRONTEND                                │
│  ├─ ⚛️  React 19.1.1                    │
│  ├─ 💙 TypeScript 5.8.3                  │
│  └─ ⚡ Vite 7.1.6                        │
│                                          │
│  ROUTING                                 │
│  └─ 🛣️  React Router DOM 7.9.3          │
│                                          │
│  TESTING                                 │
│  ├─ 🧪 Jest 30.2.0                      │
│  ├─ 🎭 React Testing Library            │
│  └─ ✅ @testing-library/jest-dom        │
│                                          │
│  ESTILOS                                 │
│  └─ 🎨 CSS Custom + Bootstrap           │
│                                          │
└──────────────────────────────────────────┘
```

---

## SLIDE 6: ARQUITECTURA DEL PROYECTO
```
┌─────────────────────────────────────────┐
│      🏗️  ESTRUCTURA DEL PROYECTO        │
├─────────────────────────────────────────┤
│                                         │
│  react1/                                │
│  ├─ 📁 src/                             │
│  │  ├─ 🧩 components/                   │
│  │  │  ├─ Navbar.tsx                    │
│  │  │  ├─ Footer.tsx                    │
│  │  │  ├─ Hero.tsx                      │
│  │  │  ├─ Categories.tsx                │
│  │  │  └─ ProductCard.tsx               │
│  │  │                                   │
│  │  ├─ 📄 pages/                        │
│  │  │  ├─ Home.tsx                      │
│  │  │  ├─ Catalog.tsx                   │
│  │  │  ├─ Cart.tsx                      │
│  │  │  ├─ Login.tsx                     │
│  │  │  ├─ Register.tsx                  │
│  │  │  └─ Perfil.tsx                    │
│  │  │                                   │
│  │  ├─ 🧪 __tests__/                    │
│  │  │  ├─ components.test.tsx           │
│  │  │  └─ utilities.test.ts             │
│  │  │                                   │
│  │  ├─ App.tsx                          │
│  │  └─ main.tsx                         │
│  │                                      │
│  ├─ jest.config.ts                      │
│  ├─ tsconfig.json                       │
│  └─ package.json                        │
│                                         │
└─────────────────────────────────────────┘
```

---

## SLIDE 7: COMPONENTES PRINCIPALES
```
┌─────────────────────────────────────────┐
│      🧩 COMPONENTES CLAVE               │
├─────────────────────────────────────────┤
│                                         │
│  App.tsx                                │
│  ├─ Maneja estado global del carrito   │
│  ├─ Configura rutas                     │
│  └─ Coordina componentes                │
│                                         │
│  ProductCard.tsx                        │
│  ├─ Muestra info del producto           │
│  ├─ Formatea precios                    │
│  └─ Maneja "Agregar al carrito"         │
│                                         │
│  Cart.tsx                               │
│  ├─ Gestiona productos                  │
│  ├─ Calcula totales                     │
│  └─ Aplica descuentos                   │
│                                         │
│  Navbar.tsx                             │
│  ├─ Menú de navegación                  │
│  ├─ Badge del carrito                   │
│  └─ Links a redes sociales              │
│                                         │
└─────────────────────────────────────────┘
```

---

## SLIDE 8: FUNCIONALIDADES - CATÁLOGO
```
┌─────────────────────────────────────────┐
│      📦 CATÁLOGO DE PRODUCTOS           │
├─────────────────────────────────────────┤
│                                         │
│  8 CATEGORÍAS                           │
│  ├─ 🎮 Consolas                         │
│  ├─ 🎧 Accesorios                       │
│  ├─ 💻 Computadores Gamers              │
│  ├─ 🪑 Sillas Gamers                    │
│  ├─ 🖱️  Mouse                           │
│  ├─ 📏 Mousepad                         │
│  ├─ 🎲 Juegos de Mesa                   │
│  └─ 👕 Ropa Personalizada               │
│                                         │
│  FUNCIONALIDADES                        │
│  ✓ Filtrado por categoría               │
│  ✓ Agregar al carrito                   │
│  ✓ Hover con info adicional             │
│  ✓ Formato de precios chilenos          │
│                                         │
│  [Screenshot del catálogo]              │
│                                         │
└─────────────────────────────────────────┘
```

---

## SLIDE 9: FUNCIONALIDADES - CARRITO
```
┌─────────────────────────────────────────┐
│      🛒 CARRITO DE COMPRAS              │
├─────────────────────────────────────────┤
│                                         │
│  GESTIÓN DE PRODUCTOS                   │
│  ✓ Agregar productos                    │
│  ✓ Modificar cantidades (+/-)           │
│  ✓ Eliminar productos                   │
│  ✓ Vaciar carrito completo              │
│                                         │
│  CÁLCULOS AUTOMÁTICOS                   │
│  ✓ Subtotal dinámico                    │
│  ✓ Descuentos en tiempo real            │
│  ✓ Total final                          │
│                                         │
│  BADGE EN NAVBAR                        │
│  ✓ Contador de productos                │
│  ✓ Actualización automática             │
│                                         │
│  [Screenshot del carrito]               │
│                                         │
└─────────────────────────────────────────┘
```

---

## SLIDE 10: SISTEMA DE DESCUENTOS ⭐
```
┌─────────────────────────────────────────┐
│      🎓 SISTEMA DE DESCUENTOS           │
├─────────────────────────────────────────┤
│                                         │
│  DESCUENTO ESTUDIANTES DUOC UC          │
│                                         │
│    Email @duocuc.cl                     │
│           ↓                             │
│    20% de descuento                     │
│           ↓                             │
│   Aplicado automáticamente              │
│                                         │
│  ┌─────────────────────────────────┐   │
│  │ Subtotal:      $500.000         │   │
│  │ Descuento:     -$100.000 (20%)  │   │
│  │ ─────────────────────────────── │   │
│  │ TOTAL:         $400.000         │   │
│  └─────────────────────────────────┘   │
│                                         │
│  IMPLEMENTACIÓN                         │
│  useEffect + validación de dominio      │
│                                         │
└─────────────────────────────────────────┘
```

---

## SLIDE 11: AUTENTICACIÓN
```
┌─────────────────────────────────────────┐
│      🔐 AUTENTICACIÓN                   │
├─────────────────────────────────────────┤
│                                         │
│  LOGIN                                  │
│  ├─ Email                               │
│  ├─ Contraseña                          │
│  └─ Validaciones                        │
│                                         │
│  REGISTRO                               │
│  ├─ Nombre completo                     │
│  ├─ Email                               │
│  ├─ RUT                                 │
│  ├─ Teléfono (+56 9...)                 │
│  ├─ Dirección                           │
│  ├─ Contraseña                          │
│  └─ Confirmación                        │
│                                         │
│  PERFIL                                 │
│  └─ Visualización de datos              │
│                                         │
└─────────────────────────────────────────┘
```

---

## SLIDE 12: TESTING - SUITE 1
```
┌─────────────────────────────────────────┐
│   🧪 TESTING: COMPONENTES (10 tests)    │
├─────────────────────────────────────────┤
│                                         │
│  ProductCard                            │
│  ✅ Renderiza nombre                    │
│  ✅ Formatea precio ($450.000)          │
│  ✅ Ejecuta onAddToCart                 │
│  ✅ Muestra descripción                 │
│                                         │
│  Navbar                                 │
│  ✅ Renderiza todos los links           │
│  ✅ Muestra badge del carrito           │
│                                         │
│  Perfil                                 │
│  ✅ Muestra título                      │
│  ✅ Muestra nombre de usuario           │
│  ✅ Muestra email                       │
│  ✅ Muestra teléfono y dirección        │
│                                         │
│  Archivo: components.test.tsx           │
│                                         │
└─────────────────────────────────────────┘
```

---

## SLIDE 13: TESTING - SUITE 2
```
┌─────────────────────────────────────────┐
│   🧪 TESTING: UTILIDADES (10 tests)     │
├─────────────────────────────────────────┤
│                                         │
│  ✅ Formateo de precios chilenos        │
│  ✅ Validación de códigos               │
│  ✅ Validación de emails                │
│  ✅ Cálculo de totales del carrito      │
│  ✅ Aplicación de descuentos            │
│  ✅ Verificación de stock               │
│  ✅ Filtrado por categorías             │
│  ✅ Búsqueda de productos               │
│  ✅ Ordenamiento por precio             │
│  ✅ Validación de teléfonos             │
│                                         │
│  Archivo: utilities.test.ts             │
│                                         │
│  Cobertura: 88.88%                      │
│                                         │
└─────────────────────────────────────────┘
```

---

## SLIDE 14: RESULTADOS DE TESTING
```
┌─────────────────────────────────────────┐
│      📊 RESULTADOS DE TESTING           │
├─────────────────────────────────────────┤
│                                         │
│  Test Suites:  2 passed, 2 total       │
│  Tests:        20 passed, 20 total     │
│  Snapshots:    0 total                  │
│  Time:         ~11 seconds              │
│                                         │
│  ┌───────────────────────────────────┐ │
│  │  COVERAGE                         │ │
│  ├───────────────────────────────────┤ │
│  │  Statements:   88.88%             │ │
│  │  Branches:     57.14%             │ │
│  │  Functions:    83.33%             │ │
│  │  Lines:        88.88%             │ │
│  └───────────────────────────────────┘ │
│                                         │
│        ✅ TODAS LAS PRUEBAS             │
│           PASADAS                       │
│                                         │
└─────────────────────────────────────────┘
```

---

## SLIDE 15: DEMO EN VIVO
```
┌─────────────────────────────────────────┐
│        💻 DEMO EN VIVO                  │
├─────────────────────────────────────────┤
│                                         │
│  1️⃣  Navegación por la app             │
│     Home → Catálogo → Carrito           │
│                                         │
│  2️⃣  Agregar productos                 │
│     Agregar 3 productos al carrito      │
│                                         │
│  3️⃣  Sistema de descuentos             │
│     Email @duocuc.cl → 20% off          │
│                                         │
│  4️⃣  Filtrado de productos             │
│     Filtrar por categoría               │
│                                         │
│  5️⃣  Ejecutar pruebas                  │
│     npm test → 20 tests ✅              │
│                                         │
│  http://localhost:5173                  │
│                                         │
└─────────────────────────────────────────┘
```

---

## SLIDE 16: DESAFÍOS Y SOLUCIONES
```
┌─────────────────────────────────────────┐
│      🎯 DESAFÍOS SUPERADOS              │
├─────────────────────────────────────────┤
│                                         │
│  DESAFÍO                   SOLUCIÓN     │
│  ─────────────────────────────────────  │
│                                         │
│  Estado del carrito   →  Estado elevado │
│                          en App.tsx     │
│                                         │
│  Jest + TypeScript    →  tsconfig.test  │
│                          .json          │
│                                         │
│  Formato de precios   →  Función        │
│                          formatPrice()  │
│                                         │
│  Descuento dinámico   →  useEffect con  │
│                          validación     │
│                                         │
│  Testing con Router   →  Helper         │
│                          renderWith     │
│                          Router()       │
│                                         │
└─────────────────────────────────────────┘
```

---

## SLIDE 17: APRENDIZAJES
```
┌─────────────────────────────────────────┐
│      🎓 APRENDIZAJES                    │
├─────────────────────────────────────────┤
│                                         │
│  TÉCNICOS                               │
│  ✓ React Hooks avanzados                │
│  ✓ TypeScript en producción             │
│  ✓ Testing efectivo con Jest            │
│  ✓ Arquitectura escalable               │
│  ✓ React Router DOM                     │
│                                         │
│  METODOLÓGICOS                          │
│  ✓ Planificación de arquitectura        │
│  ✓ Testing-driven development           │
│  ✓ Clean code practices                 │
│  ✓ Documentación técnica                │
│  ✓ Control de versiones                 │
│                                         │
│  BLANDAS                                │
│  ✓ Resolución de problemas              │
│  ✓ Gestión del tiempo                   │
│  ✓ Aprendizaje autónomo                 │
│                                         │
└─────────────────────────────────────────┘
```

---

## SLIDE 18: MEJORAS FUTURAS
```
┌─────────────────────────────────────────┐
│      🚀 ROADMAP FUTURO                  │
├─────────────────────────────────────────┤
│                                         │
│  BACKEND                                │
│  ├─ API REST con Node.js                │
│  ├─ Base de datos PostgreSQL/MongoDB    │
│  ├─ Autenticación JWT                   │
│  └─ Persistencia del carrito            │
│                                         │
│  FUNCIONALIDADES                        │
│  ├─ Sistema de wishlist                 │
│  ├─ Reviews y ratings                   │
│  ├─ Búsqueda avanzada                   │
│  ├─ Comparador de productos             │
│  └─ Historial de compras                │
│                                         │
│  OPTIMIZACIONES                         │
│  ├─ Lazy loading                        │
│  ├─ Code splitting                      │
│  ├─ Service Workers (PWA)               │
│  └─ Server Side Rendering               │
│                                         │
└─────────────────────────────────────────┘
```

---

## SLIDE 19: CONCLUSIONES
```
┌─────────────────────────────────────────┐
│      ✨ CONCLUSIONES                    │
├─────────────────────────────────────────┤
│                                         │
│  Level-Up Gamer demuestra:              │
│                                         │
│  ✅ Dominio de React y TypeScript       │
│     Componentes, Hooks, Routing         │
│                                         │
│  ✅ Calidad de Código                   │
│     20 pruebas, 88.88% cobertura        │
│                                         │
│  ✅ Funcionalidad Completa              │
│     E-commerce funcional end-to-end     │
│                                         │
│  ✅ Buenas Prácticas                    │
│     Arquitectura, Testing, Docs         │
│                                         │
│  ✅ Preparación Profesional             │
│     Código listo para producción        │
│                                         │
│  Proyecto que supera los requisitos     │
│  de la evaluación                       │
│                                         │
└─────────────────────────────────────────┘
```

---

## SLIDE 20: CONTACTO
```
┌─────────────────────────────────────────┐
│      📞 CONTACTO                        │
├─────────────────────────────────────────┤
│                                         │
│  [Tu Nombre]                            │
│  Estudiante DSY1104                     │
│  Duoc UC - 2025                         │
│                                         │
│  GitHub Repository:                     │
│  gonzalo282/Full-Satack-Game-Level-ii   │
│                                         │
│  Documentación:                         │
│  ├─ README.md                           │
│  ├─ TESTING.md                          │
│  ├─ PRESENTACION.md                     │
│  └─ GUION_PRESENTACION.md               │
│                                         │
│  Demo Local:                            │
│  npm run dev                            │
│  http://localhost:5173                  │
│                                         │
│                                         │
│        ¡Gracias por su atención!        │
│      🎮 Level-Up Your Game! 🚀          │
│                                         │
└─────────────────────────────────────────┘
```

---

## SLIDE 21: PREGUNTAS
```
┌─────────────────────────────────────────┐
│                                         │
│                                         │
│                                         │
│              ❓ PREGUNTAS               │
│                                         │
│                                         │
│      Estoy disponible para responder   │
│         cualquier consulta sobre:      │
│                                         │
│           • El código                   │
│           • Las tecnologías             │
│           • Las decisiones técnicas     │
│           • El proceso de desarrollo    │
│           • Las pruebas                 │
│                                         │
│                                         │
│                                         │
│                                         │
└─────────────────────────────────────────┘
```

---

## 📝 NOTAS PARA CREAR LAS SLIDES

### Herramientas Recomendadas:
1. **Google Slides** (Gratis, en línea)
2. **PowerPoint** (Microsoft Office)
3. **Canva** (Templates profesionales)
4. **Keynote** (Mac)
5. **Reveal.js** (HTML/CSS para developers)

### Tips de Diseño:
- 🎨 Usar paleta de colores del proyecto (#00ff9d, #0a0e27)
- 📸 Incluir screenshots reales de la aplicación
- 💡 Usar iconos y emojis para visual appeal
- 📊 Gráficos para mostrar cobertura de tests
- 🎬 GIFs animados de la demo (opcional)
- 📱 Mantener slides simples y legibles
- 🔤 Fuente grande y legible (mínimo 24pt)

### Contenido Visual Recomendado:
- Screenshot del Home
- Screenshot del Catálogo con filtros
- Screenshot del Carrito con descuento
- Screenshot de las 20 pruebas pasadas
- Diagrama de arquitectura
- Gráfico de cobertura de tests
- Logo o branding del proyecto

### Duración por Slide:
- Portada: 20 seg
- Agenda: 30 seg
- Contenido: 1-2 min c/u
- Demo: Video o en vivo
- Conclusión: 1 min
- Preguntas: Variable

---

**🎨 ¡Slides profesionales para una presentación impactante! 🚀**
