# 🎤 GUIÓN DE PRESENTACIÓN ORAL - LEVEL-UP GAMER
## DSY1104 Evaluación Parcial 2

---

## 📋 ESTRUCTURA DE LA PRESENTACIÓN (15-20 minutos)

---

## 1. INTRODUCCIÓN (2-3 minutos)

### Saludo y Presentación
```
"Buenos días/tardes. Mi nombre es [Tu Nombre] y hoy les presentaré Level-Up Gamer, 
un e-commerce especializado en productos gaming desarrollado con React y TypeScript.

Este proyecto corresponde a la Evaluación Parcial 2 de la asignatura DSY1104 
Desarrollo Full Stack, y representa la aplicación práctica de los conceptos 
aprendidos en el módulo de Frontend con React."
```

### Contexto del Proyecto
```
"Level-Up Gamer nace de la necesidad de crear una plataforma moderna y funcional 
que permita a los gamers encontrar y comprar productos especializados. La aplicación 
está construida con tecnologías actuales como React 19, TypeScript, y cuenta con 
20 pruebas unitarias implementadas con Jest."
```

### Agenda
```
"Durante esta presentación cubriremos:
1. Las tecnologías utilizadas
2. La arquitectura y estructura del proyecto
3. Las funcionalidades principales
4. La suite de testing implementada
5. Una demostración en vivo
6. Conclusiones y aprendizajes"
```

---

## 2. TECNOLOGÍAS UTILIZADAS (2-3 minutos)

### Stack Tecnológico
```
"Para este proyecto utilicé un stack moderno y profesional:

FRONTEND:
- React 19.1.1: La biblioteca de UI más popular del mercado
- TypeScript 5.8.3: Para tener un código más robusto y mantenible con tipado estático
- Vite 7.1.6: Un build tool extremadamente rápido que mejora la experiencia de desarrollo

ROUTING:
- React Router DOM 7.9.3: Para manejar la navegación entre páginas sin recargar

TESTING:
- Jest 30.2.0: El framework de testing más utilizado en el ecosistema React
- React Testing Library: Para probar componentes de forma que simula el uso real
- Con esto logré implementar 20 pruebas unitarias con un 88.88% de cobertura"
```

### ¿Por qué estas tecnologías?
```
"Elegí estas tecnologías porque:
1. React es el estándar de la industria
2. TypeScript previene errores en tiempo de desarrollo
3. Vite proporciona hot reload instantáneo
4. Jest es el estándar para testing en React
5. Todas son tecnologías demandadas en el mercado laboral actual"
```

---

## 3. ARQUITECTURA DEL PROYECTO (3-4 minutos)

### Estructura de Carpetas
```
"La arquitectura del proyecto sigue las mejores prácticas de React:

[MOSTRAR EN PANTALLA LA ESTRUCTURA]

- /components: Componentes reutilizables como Navbar, Footer, ProductCard
- /pages: Páginas completas como Home, Catalog, Cart, Login, Register, Perfil
- /__tests__: Suite completa de pruebas unitarias
- Configuraciones: jest.config.ts, tsconfig.json, vite.config.ts

Esta separación permite:
✓ Escalabilidad del proyecto
✓ Mantenibilidad del código
✓ Reutilización de componentes
✓ Testing organizado"
```

### Componentes Clave
```
"Los componentes principales son:

1. APP.TSX - El componente raíz que:
   - Maneja el estado global del carrito
   - Configura las rutas
   - Coordina la comunicación entre componentes

2. PRODUCTCARD - Componente reutilizable que:
   - Muestra información del producto
   - Formatea precios automáticamente
   - Maneja el evento de agregar al carrito

3. CART - El carrito de compras que:
   - Gestiona los productos agregados
   - Calcula totales y descuentos
   - Permite modificar cantidades

4. NAVBAR - La barra de navegación que:
   - Muestra el menú principal
   - Incluye el badge del carrito
   - Es responsive"
```

---

## 4. FUNCIONALIDADES PRINCIPALES (4-5 minutos)

### Sistema de Navegación
```
"La aplicación cuenta con 6 rutas principales:
- Inicio (/)
- Catálogo (/catalogo)
- Carrito (/carrito)
- Login (/login)
- Registro (/registro)
- Perfil (/perfil)

Todas implementadas con React Router DOM para una navegación fluida 
sin recargas de página."
```

### Catálogo de Productos
```
"El catálogo incluye productos de 8 categorías diferentes:
- Consolas (PS5, Xbox, Nintendo Switch)
- Accesorios (Audífonos, Teclados)
- Computadores Gamers
- Sillas Gamers
- Mouse y Mousepad
- Juegos de Mesa
- Ropa Gaming Personalizada

Los productos se pueden:
✓ Filtrar por categoría
✓ Agregar al carrito con un click
✓ Ver detalles al hacer hover"
```

### Carrito de Compras - FUNCIONALIDAD ESTRELLA
```
"El carrito de compras es la funcionalidad más compleja e incluye:

1. AGREGAR PRODUCTOS:
   - Si el producto existe, incrementa la cantidad
   - Si es nuevo, lo agrega con cantidad 1

2. GESTIÓN DE CANTIDADES:
   - Botones + y - para ajustar
   - Validación para no permitir cantidades negativas
   - Actualización automática del total

3. ELIMINAR PRODUCTOS:
   - Individual por producto
   - Opción de vaciar todo el carrito

4. CÁLCULOS AUTOMÁTICOS:
   - Subtotal = suma de (precio × cantidad)
   - Descuento del 20% para emails @duocuc.cl
   - Total final = subtotal - descuento

5. PERSISTENCIA:
   - Los productos se mantienen durante la sesión
   - Badge en el navbar muestra la cantidad total"
```

### Sistema de Descuentos - CARACTERÍSTICA ÚNICA
```
"Implementé un sistema de descuentos para estudiantes de Duoc UC:

[MOSTRAR CÓDIGO SI ES POSIBLE]

useEffect(() => {
  if (userEmail.toLowerCase().includes('duocuc.cl')) {
    setDiscount(subtotal * 0.20) // 20% de descuento
  }
}, [userEmail, subtotal])

Esto significa que:
- Los estudiantes obtienen 20% de descuento automático
- Se valida por el dominio del email
- Se actualiza en tiempo real
- El ahorro se muestra claramente en la interfaz"
```

### Autenticación de Usuarios
```
"El sistema de autenticación incluye:

REGISTRO:
- Formulario con validaciones
- Campos: Nombre, Email, RUT, Teléfono, Dirección, Contraseña
- Validación de formato de email
- Confirmación de contraseña

LOGIN:
- Formulario de acceso
- Validación de campos requeridos
- Redirección al perfil

PERFIL:
- Visualización de datos del usuario
- Información organizada y clara"
```

---

## 5. TESTING - 20 PRUEBAS IMPLEMENTADAS (3-4 minutos)

### Importancia del Testing
```
"Una de las partes más importantes de este proyecto es la suite de testing.
Implementé 20 pruebas unitarias divididas en dos categorías:

RESULTADOS:
✅ 20 pruebas pasadas exitosamente
✅ 88.88% de cobertura de código
✅ Tiempo de ejecución: ~11 segundos
✅ 0 errores"
```

### Pruebas de Componentes (10 tests)
```
"Las primeras 10 pruebas validan los componentes:

[MOSTRAR ARCHIVO components.test.tsx]

1-4. PRODUCTCARD:
   ✓ Renderiza el nombre correctamente
   ✓ Formatea precios en formato chileno ($450.000)
   ✓ Ejecuta la función de agregar al carrito
   ✓ Muestra descripciones opcionales

5-6. NAVBAR:
   ✓ Renderiza todos los links de navegación
   ✓ Muestra el badge con el contador del carrito

7-10. PERFIL:
   ✓ Renderiza el título de la página
   ✓ Muestra el nombre del usuario
   ✓ Muestra el email
   ✓ Muestra teléfono y dirección

Estas pruebas garantizan que los componentes se renderizan 
correctamente y muestran la información esperada."
```

### Pruebas de Utilidades (10 tests)
```
"Las siguientes 10 pruebas validan funciones de lógica de negocio:

[MOSTRAR ARCHIVO utilities.test.ts]

1. Formateo de precios: $500.000 ✓
2. Validación de códigos alfanuméricos ✓
3. Validación de emails válidos ✓
4. Cálculo de totales del carrito ✓
5. Aplicación de descuentos porcentuales ✓
6. Verificación de stock disponible ✓
7. Filtrado por categorías ✓
8. Búsqueda de productos ✓
9. Ordenamiento por precio ✓
10. Validación de teléfonos chilenos (+56 9...) ✓

Estas pruebas aseguran que la lógica de negocio funciona correctamente 
en diferentes escenarios."
```

### Cobertura de Código
```
"La cobertura del 88.88% significa que:
- La mayoría del código está testeado
- Los casos críticos están cubiertos
- Hay confianza en que los cambios no romperán funcionalidad existente
- El código es más mantenible a largo plazo"
```

---

## 6. DEMOSTRACIÓN EN VIVO (3-4 minutos)

### Preparación
```
"Ahora les mostraré la aplicación funcionando en tiempo real."

[ABRIR NAVEGADOR EN http://localhost:5173]
```

### Flujo de Demostración

#### 1. Página de Inicio
```
"Estamos en la página principal donde vemos:
- El hero banner con la identidad visual
- Las categorías disponibles
- Los productos destacados
- Un video review

[HACER SCROLL PARA MOSTRAR]"
```

#### 2. Navegación al Catálogo
```
"Ahora voy al catálogo completo...

[CLICK EN CATÁLOGO]

Aquí tenemos:
- Un filtro por categorías
- Todos los productos disponibles
- Cada tarjeta con su información

Voy a filtrar por 'Consolas'...

[SELECCIONAR FILTRO]

Perfecto, ahora solo vemos las consolas."
```

#### 3. Agregar Productos al Carrito
```
"Voy a agregar algunos productos al carrito...

[CLICK EN 'AGREGAR' DE 2-3 PRODUCTOS]

Noten cómo el badge del carrito en el navbar se actualiza 
automáticamente con cada producto agregado.

[SEÑALAR EL BADGE]"
```

#### 4. Ver el Carrito
```
"Ahora vamos al carrito...

[CLICK EN CARRITO]

Aquí pueden ver:
- Los productos agregados
- Las cantidades (puedo aumentar o disminuir)
  [HACER DEMO DE +/-]
- El subtotal calculado automáticamente
- El área para ingresar email

Voy a ingresar un email de Duoc UC para mostrar el descuento...

[ESCRIBIR: estudiante@duocuc.cl]

¡Ven! Automáticamente se aplica el 20% de descuento 
y se muestra el ahorro."
```

#### 5. Otras Funcionalidades
```
"Rápidamente les muestro las otras secciones:

REGISTRO:
[CLICK EN REGISTRO]
- Formulario completo con validaciones

LOGIN:
[CLICK EN LOGIN]
- Sistema de autenticación

PERFIL:
[CLICK EN PERFIL]
- Visualización de datos del usuario"
```

---

## 7. EJECUTAR PRUEBAS (2 minutos)

### Mostrar Tests en Acción
```
"Ahora les mostraré las pruebas ejecutándose...

[ABRIR TERMINAL Y EJECUTAR]
npm test

[MIENTRAS SE EJECUTAN]

Como pueden ver, Jest está ejecutando las 20 pruebas...
Cada ✓ verde indica una prueba que pasó exitosamente...

[CUANDO TERMINE]

Perfecto:
✅ Test Suites: 2 passed
✅ Tests: 20 passed
✅ Cobertura: 88.88%

Todas las pruebas pasan, lo que significa que la aplicación 
funciona según lo esperado."
```

---

## 8. DESAFÍOS Y SOLUCIONES (2 minutos)

### Desafíos Técnicos
```
"Durante el desarrollo enfrenté varios desafíos:

1. GESTIÓN DEL ESTADO DEL CARRITO:
   Desafío: Mantener sincronizados los productos entre componentes
   Solución: Estado elevado en App.tsx con callbacks

2. CONFIGURACIÓN DE JEST CON TYPESCRIPT:
   Desafío: Conflictos entre JSX y la configuración de TS
   Solución: Crear tsconfig.test.json específico para pruebas

3. FORMATO DE PRECIOS:
   Desafío: Mostrar precios en formato chileno consistentemente
   Solución: Función utilitaria reutilizable formatPrice()

4. DESCUENTO AUTOMÁTICO:
   Desafío: Aplicar descuento solo a emails de Duoc UC
   Solución: useEffect que escucha cambios en email y valida el dominio

5. TESTING DE COMPONENTES CON ROUTER:
   Desafío: Componentes con router fallaban en tests
   Solución: Helper renderWithRouter para wrappear con BrowserRouter"
```

---

## 9. APRENDIZAJES (2 minutos)

### Técnicos
```
"Los principales aprendizajes técnicos fueron:

1. REACT HOOKS AVANZADO:
   - useState para estado local y global
   - useEffect para efectos secundarios
   - Composición de hooks personalizados

2. TYPESCRIPT:
   - Definición de interfaces y tipos
   - Props tipados en componentes
   - Type safety en funciones

3. TESTING:
   - Pruebas unitarias efectivas
   - Mocking y simulación
   - Test-Driven Development (TDD)

4. ARQUITECTURA:
   - Separación de responsabilidades
   - Componentes reutilizables
   - Flujo de datos unidireccional"
```

### Metodológicos
```
"A nivel metodológico aprendí:

- Planificación de arquitectura antes de codificar
- Importancia de las pruebas para calidad de código
- Documentación técnica clara
- Control de versiones con Git
- Debugging sistemático"
```

---

## 10. MEJORAS FUTURAS (1-2 minutos)

### Próximos Pasos
```
"Si tuviera más tiempo, implementaría:

BACKEND:
- API REST con Node.js/Express
- Base de datos PostgreSQL o MongoDB
- Autenticación JWT real
- Persistencia del carrito en servidor

FUNCIONALIDADES:
- Sistema de wishlist (lista de deseos)
- Reviews y ratings de productos
- Sistema de búsqueda avanzada con filtros múltiples
- Comparador de productos
- Historial de compras

OPTIMIZACIONES:
- Lazy loading de imágenes
- Code splitting para mejor performance
- Service Workers para modo offline (PWA)
- Server Side Rendering para mejor SEO

TESTING:
- Tests E2E con Cypress
- Tests de integración
- Visual regression testing
- Performance testing"
```

---

## 11. CONCLUSIONES (2 minutos)

### Resumen del Proyecto
```
"En conclusión, Level-Up Gamer es una aplicación Full Stack 
que demuestra:

✅ DOMINIO TÉCNICO:
   - React 19 con TypeScript
   - React Router para SPA
   - Jest con 20 pruebas y 88.88% cobertura

✅ FUNCIONALIDAD COMPLETA:
   - Sistema de e-commerce funcional
   - Carrito con cálculos automáticos
   - Sistema de descuentos
   - Autenticación de usuarios

✅ CALIDAD DE CÓDIGO:
   - Código tipado y estructurado
   - Testing exhaustivo
   - Arquitectura escalable
   - Documentación completa

✅ BUENAS PRÁCTICAS:
   - Componentes reutilizables
   - Separación de responsabilidades
   - Validaciones y manejo de errores
   - Control de versiones"
```

### Cumplimiento de Objetivos
```
"Este proyecto cumple con todos los requisitos de la evaluación:

1. ✅ Aplicación React funcional
2. ✅ TypeScript implementado
3. ✅ Routing con React Router
4. ✅ Gestión de estado con Hooks
5. ✅ Componentes reutilizables
6. ✅ Suite de testing completa
7. ✅ Documentación técnica
8. ✅ Código en GitHub"
```

### Reflexión Personal
```
"Este proyecto me ha permitido:
- Aplicar conocimientos teóricos en un caso práctico real
- Enfrentar y resolver desafíos técnicos
- Entender la importancia del testing
- Desarrollar habilidades de arquitectura de software
- Prepararme para proyectos profesionales

Estoy muy satisfecho con el resultado y orgulloso del 
trabajo realizado."
```

---

## 12. PREGUNTAS Y RESPUESTAS

### Preparación para Preguntas Comunes

#### P: "¿Por qué elegiste React sobre otras opciones?"
```
R: "Elegí React porque es:
1. El framework más demandado en el mercado laboral
2. Tiene la comunidad más grande y activa
3. Cuenta con excelente documentación
4. Es lo que estamos aprendiendo en el curso
5. Hay abundantes recursos de aprendizaje"
```

#### P: "¿Cómo manejas la persistencia de datos?"
```
R: "Actualmente el estado se mantiene durante la sesión con useState.
Para persistencia real implementaría:
1. LocalStorage para datos del carrito
2. Backend API para datos de usuario
3. Base de datos para productos e inventario
4. JWT para sesiones de usuario"
```

#### P: "¿Por qué 88% de cobertura y no 100%?"
```
R: "El 88.88% es una cobertura excelente porque:
1. Cubre toda la lógica crítica
2. El 100% no siempre es práctico ni necesario
3. Algunos archivos como main.tsx no requieren tests
4. Los archivos de configuración están excluidos
5. Lo importante es testear la funcionalidad clave"
```

#### P: "¿Cómo aseguras la calidad del código?"
```
R: "Mediante varias estrategias:
1. TypeScript para type safety
2. ESLint para linting
3. Jest para testing automático
4. Code reviews (en equipo)
5. Estructura de proyecto clara
6. Documentación actualizada"
```

#### P: "¿Qué fue lo más difícil del proyecto?"
```
R: "Los desafíos principales fueron:
1. Configurar Jest con TypeScript y JSX
2. Gestionar el estado del carrito entre componentes
3. Implementar el sistema de descuentos dinámico
4. Lograr buena cobertura de tests
5. Manejar la sincronización del badge del carrito"
```

---

## CIERRE

```
"Muchas gracias por su atención. Estoy disponible para 
responder cualquier pregunta que tengan sobre el proyecto,
el código, o las decisiones técnicas tomadas."

[MOSTRAR SLIDE DE CONTACTO/GITHUB]
```

---

## 📝 NOTAS PARA LA PRESENTACIÓN

### Antes de Presentar:
- [ ] Tener el proyecto corriendo (npm run dev)
- [ ] Tener el repositorio GitHub abierto
- [ ] Preparar la terminal para ejecutar tests
- [ ] Tener los archivos de código abiertos en VSCode
- [ ] Probar la demo completa al menos una vez
- [ ] Revisar que todos los links funcionen

### Durante la Presentación:
- Hablar claro y a buen ritmo
- Mantener contacto visual
- Usar ejemplos concretos
- Mostrar código cuando sea relevante
- Estar preparado para imprevistos técnicos
- Tener backup de screenshots

### Tips de Presentación:
- ✨ Mostrar entusiasmo por el proyecto
- 📊 Usar datos concretos (20 tests, 88% cobertura)
- 💡 Explicar decisiones técnicas
- 🎯 Enfocarse en logros principales
- ⏱️ Respetar los tiempos
- 🤝 Invitar a preguntas

---

**¡Éxito en tu presentación! 🚀**
