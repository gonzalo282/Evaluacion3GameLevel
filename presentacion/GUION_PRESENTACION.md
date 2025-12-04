# 🎤 GUIÓN TÉCNICO DE PRESENTACIÓN - GAMELEVELUP
## Evaluación Basada en Rúbrica

---

# 📋 RESUMEN DE SLIDES

| Slide | Título | Criterio de Rúbrica |
|-------|--------|---------------------|
| 1 | Portada | Presentación del proyecto |
| 2 | Backend & Base de Datos | Conexión a base de datos |
| 3 | API REST + Swagger | API REST con Spring Boot |
| 4 | Integración Frontend-Backend | Integración con el FrontEnd |
| 5 | Autenticación JWT | Autenticación de usuarios |
| 6 | Gestión de Sesiones | Gestión de sesiones |
| 7 | Restricciones de Acceso | Restricciones de acceso |
| 8 | Cierre | Conclusiones |

---

# 🎯 SLIDE 1: PORTADA (1-2 minutos)

## Qué decir:

```
"Buenos días/tardes profesor Fernando Sepúlveda y compañeros.

Somos Andrés Romero y Gonzalo Carvajal de la sección 005V de 
Ingeniería en Informática.

Hoy presentamos GameLevelUp, nuestro proyecto de e-commerce 
especializado en productos gamer, desarrollado como aplicación 
Full Stack.

Esta presentación cubrirá los 6 criterios técnicos establecidos 
en la pauta de evaluación:

1. Conexión a base de datos
2. API REST con Spring Boot  
3. Integración Frontend-Backend
4. Autenticación de usuarios
5. Gestión de sesiones
6. Restricciones de acceso

Comencemos."
```

---

# 🗄️ SLIDE 2: BACKEND & BASE DE DATOS (3-4 minutos)

## Criterio de Rúbrica: CONEXIÓN A BASE DE DATOS

### Puntos técnicos a explicar:

```
"El primer criterio de la rúbrica es la CONEXIÓN A BASE DE DATOS.

TECNOLOGÍAS UTILIZADAS:
━━━━━━━━━━━━━━━━━━━━━━
• Sistema de Gestión: MySQL 8.0.41
• Base de datos: GAMELEVEL
• Connection Pool: HikariCP (incluido en Spring Boot)
• ORM: Hibernate 6.6 (última versión estable)

CONFIGURACIÓN TÉCNICA:
━━━━━━━━━━━━━━━━━━━━━━
La conexión se configura en 'application.properties':

- URL: jdbc:mysql://127.0.0.1:3306/GAMELEVEL
- Usuario: root  
- Puerto: 3306 (puerto estándar MySQL)
- DDL-Auto: create (genera tablas automáticamente)
- Show-SQL: true (para debugging)

MODELOS DE DATOS (ENTIDADES JPA):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Tenemos 2 entidades principales mapeadas con anotaciones JPA:

1. USUARIO (@Entity)
   - id (Long, @GeneratedValue AUTO_INCREMENT)
   - correo (String, UNIQUE - para login)
   - password (String - encriptado con BCrypt)
   - nombre, dirección, teléfono
   - role (String: 'USER' o 'ADMIN')

2. PRODUCTO (@Entity)  
   - id (Long, @GeneratedValue)
   - código (String, UNIQUE)
   - nombre, descripción (hasta 500 chars)
   - precio (Double)
   - categoría, imagenUrl, cssClass

REPOSITORIOS JPA:
━━━━━━━━━━━━━━━━━
Utilizamos Spring Data JPA que genera automáticamente 
las consultas SQL:

- UsuarioRepository extends JpaRepository<Usuario, Long>
  • findByCorreo() - para autenticación
  • existsByCorreo() - para registro
  
- ProductoRepository extends JpaRepository<Producto, Long>
  • findAll(), save(), deleteById() - CRUD completo

Hibernate traduce estas operaciones a SQL nativo de MySQL."
```

### Demostración sugerida:
```
[MOSTRAR EN PANTALLA]:
1. Archivo application.properties con la configuración
2. Clase Usuario.java con las anotaciones @Entity, @Id, @Column
3. Clase Producto.java con la estructura
4. Consola del servidor mostrando "HikariPool-1 - Start completed"
5. (Opcional) MySQL Workbench mostrando las tablas creadas
```

---

# 🔌 SLIDE 3: API REST CON SPRING BOOT + SWAGGER (4-5 minutos)

## Criterio de Rúbrica: API REST CON SPRING BOOT

### Puntos técnicos a explicar:

```
"El segundo criterio es la implementación de API REST.

ARQUITECTURA REST:
━━━━━━━━━━━━━━━━━━
Implementamos una API RESTful siguiendo el estándar HTTP:

ENDPOINTS DE PRODUCTOS (/api/productos):
┌─────────┬─────────────────────┬──────────────────────────────┐
│ Método  │ Endpoint            │ Descripción                  │
├─────────┼─────────────────────┼──────────────────────────────┤
│ GET     │ /api/productos      │ Listar todos los productos   │
│ GET     │ /api/productos/{id} │ Obtener producto por ID      │
│ POST    │ /api/productos      │ Crear nuevo producto (Admin) │
│ PUT     │ /api/productos/{id} │ Actualizar producto (Admin)  │
│ DELETE  │ /api/productos/{id} │ Eliminar producto (Admin)    │
└─────────┴─────────────────────┴──────────────────────────────┘

ENDPOINTS DE AUTENTICACIÓN (/api/auth):
┌─────────┬─────────────────────┬──────────────────────────────┐
│ POST    │ /api/auth/register  │ Registrar nuevo usuario      │
│ POST    │ /api/auth/login     │ Login y obtener token JWT    │
│ POST    │ /api/auth/admin/login│ Login exclusivo para admin  │
│ GET     │ /api/auth/validate  │ Validar token activo         │
└─────────┴─────────────────────┴──────────────────────────────┘

ANOTACIONES SPRING UTILIZADAS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• @RestController - Define controlador REST
• @RequestMapping("/api/productos") - Ruta base
• @GetMapping, @PostMapping, @PutMapping, @DeleteMapping
• @PathVariable - Captura parámetros de URL
• @RequestBody - Deserializa JSON a objeto Java
• @CrossOrigin - Habilita CORS para el frontend

DOCUMENTACIÓN SWAGGER (OpenAPI 3.0):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Implementamos SpringDoc OpenAPI 2.3 para documentación automática:

- URL: http://localhost:8081/swagger-ui.html
- Incluye todos los endpoints documentados
- Permite probar la API directamente desde el navegador
- Documenta los esquemas de request/response

Cada endpoint tiene anotaciones Swagger:
• @Tag - Agrupa endpoints por categoría
• @Operation - Describe la operación
• @ApiResponse - Documenta respuestas posibles
• @SecurityRequirement - Indica si requiere JWT

CÓDIGOS DE RESPUESTA HTTP:
━━━━━━━━━━━━━━━━━━━━━━━━━━
• 200 OK - Operación exitosa
• 201 Created - Recurso creado
• 400 Bad Request - Error de validación
• 401 Unauthorized - No autenticado
• 403 Forbidden - Sin permisos
• 404 Not Found - Recurso no existe
• 500 Internal Server Error - Error del servidor"
```

### Demostración sugerida:
```
[MOSTRAR EN PANTALLA]:
1. Swagger UI en http://localhost:8081/swagger-ui.html
2. Expandir un endpoint y mostrar la documentación
3. Ejecutar GET /api/productos desde Swagger
4. Mostrar el JSON de respuesta
5. Archivo ProductoController.java con las anotaciones
```

---

# 🔗 SLIDE 4: INTEGRACIÓN FRONTEND-BACKEND (3-4 minutos)

## Criterio de Rúbrica: INTEGRACIÓN CON EL FRONTEND

### Puntos técnicos a explicar:

```
"El tercer criterio evalúa la integración entre capas.

ARQUITECTURA DE COMUNICACIÓN:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Implementamos una arquitectura cliente-servidor desacoplada:

┌─────────────────┐     HTTP/JSON      ┌─────────────────┐
│    FRONTEND     │ ←───────────────→  │    BACKEND      │
│  React + TS     │    fetch() API     │  Spring Boot    │
│  Puerto: 5173   │                    │  Puerto: 8081   │
└─────────────────┘                    └────────┬────────┘
                                                │
                                                ↓ JPA/Hibernate
                                       ┌─────────────────┐
                                       │     MySQL       │
                                       │  Puerto: 3306   │
                                       └─────────────────┘

CONFIGURACIÓN CORS:
━━━━━━━━━━━━━━━━━━━
CORS (Cross-Origin Resource Sharing) permite que el frontend
en puerto 5173 acceda al backend en puerto 8081:

En SecurityConfig.java:
- AllowedOrigins: localhost:5173, localhost:5174, localhost:3000
- AllowedMethods: GET, POST, PUT, DELETE, OPTIONS
- AllowCredentials: true (para enviar cookies/headers)
- ExposedHeaders: Authorization (para JWT)

CONSUMO DE API DESDE REACT:
━━━━━━━━━━━━━━━━━━━━━━━━━━━
Utilizamos Fetch API con async/await:

// Ejemplo en AdminProductos.tsx
const fetchProductos = async () => {
  const response = await fetch('http://localhost:8081/api/productos');
  const data = await response.json();
  setProductos(data);
};

// Con autenticación JWT
const crearProducto = async (producto) => {
  const token = localStorage.getItem('adminToken');
  const response = await fetch('http://localhost:8081/api/productos', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`  // JWT Token
    },
    body: JSON.stringify(producto)
  });
};

FLUJO DE DATOS:
━━━━━━━━━━━━━━━
1. Usuario interactúa con la UI (React)
2. React hace fetch() a la API REST
3. Spring Boot procesa la petición
4. Hibernate consulta/modifica MySQL
5. Spring Boot retorna JSON
6. React actualiza el estado (useState)
7. React re-renderiza la UI

MANEJO DE ESTADOS EN REACT:
━━━━━━━━━━━━━━━━━━━━━━━━━━━
• useState() - Estado local del componente
• useEffect() - Efectos secundarios (fetch inicial)
• Props - Comunicación padre → hijo
• Callbacks - Comunicación hijo → padre"
```

### Demostración sugerida:
```
[MOSTRAR EN PANTALLA]:
1. DevTools del navegador → Network tab
2. Hacer una acción en el frontend (cargar productos)
3. Mostrar la petición HTTP y respuesta JSON
4. Código de fetch() en AdminProductos.tsx
5. SecurityConfig.java mostrando CORS
```

---

# 🔐 SLIDE 5: AUTENTICACIÓN CON JWT (4-5 minutos)

## Criterio de Rúbrica: AUTENTICACIÓN DE USUARIOS

### Puntos técnicos a explicar:

```
"El cuarto criterio es la autenticación de usuarios.

TECNOLOGÍAS DE SEGURIDAD:
━━━━━━━━━━━━━━━━━━━━━━━━━
• Spring Security 6.x - Framework de seguridad
• JWT (JSON Web Token) - Tokens stateless
• JJWT 0.12.6 - Librería para crear/validar tokens
• BCrypt - Algoritmo de hash para passwords

¿QUÉ ES JWT?
━━━━━━━━━━━━
JWT es un estándar (RFC 7519) para transmitir información
de forma segura entre partes como un objeto JSON firmado.

Estructura del token:
┌─────────────────────────────────────────────────────────┐
│  HEADER.PAYLOAD.SIGNATURE                               │
│  ───────────────────────────────────────────────────    │
│  eyJhbGciOiJIUzI1NiJ9.                                  │
│  eyJzdWIiOiJhZG1pbkBnYW1lbGV2ZWx1cC5jb20iLCJyb2xlIjoiQU│
│  RNSU4iLCJpYXQiOjE3MzMxMjM0NTYsImV4cCI6MTczMzIwOTg1Nn0.│
│  abc123signature...                                     │
└─────────────────────────────────────────────────────────┘

COMPONENTES JWT EN NUESTRO PROYECTO:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. JwtService.java (Servicio de tokens):
   • generateToken(email, role) - Crea token
   • validateToken(token) - Verifica firma y expiración
   • extractEmail(token) - Obtiene usuario del token
   • extractRole(token) - Obtiene rol del token
   
   Configuración:
   - Algoritmo: HS256 (HMAC-SHA256)
   - Expiración: 24 horas (86400000 ms)
   - Clave secreta: configurada en application

2. JwtAuthenticationFilter.java (Filtro de seguridad):
   • Se ejecuta en CADA petición HTTP
   • Extrae token del header 'Authorization'
   • Valida el token
   • Establece el SecurityContext
   
3. SecurityConfig.java (Configuración):
   • Define rutas públicas vs protegidas
   • Configura filtros de seguridad
   • Establece política STATELESS (sin sesiones)

FLUJO DE AUTENTICACIÓN:
━━━━━━━━━━━━━━━━━━━━━━━
┌──────┐   1. POST /api/auth/login     ┌──────────┐
│      │   {correo, password}          │          │
│ USER │ ─────────────────────────────→│ BACKEND  │
│      │                               │          │
│      │   2. Verifica credenciales    │          │
│      │      BCrypt.matches()         │          │
│      │                               │          │
│      │   3. Genera JWT               │          │
│      │ ←─────────────────────────────│          │
│      │   {token, tipo, nombre, rol}  │          │
│      │                               │          │
│      │   4. Guarda token             │          │
│      │      localStorage             │          │
│      │                               │          │
│      │   5. Peticiones con JWT       │          │
│      │   Authorization: Bearer xxx   │          │
│      │ ─────────────────────────────→│          │
└──────┘                               └──────────┘

ENCRIPTACIÓN DE PASSWORDS:
━━━━━━━━━━━━━━━━━━━━━━━━━━
Usamos BCrypt que:

// Al registrar
String hash = passwordEncoder.encode("password123");
// Resultado: $2a$10$N9qo8uLO...

// Al login  
boolean valido = passwordEncoder.matches("password123", hash);

BCrypt incluye salt automático, previniendo ataques de rainbow tables."
```

### Demostración sugerida:
```
[MOSTRAR EN PANTALLA]:
1. JwtService.java - método generateToken()
2. Postman/Swagger: POST /api/auth/admin/login
3. Mostrar el token JWT recibido
4. jwt.io - Decodificar el token y mostrar payload
5. Mostrar el rol incluido en el token
```

---

# 💾 SLIDE 6: GESTIÓN DE SESIONES (3-4 minutos)

## Criterio de Rúbrica: GESTIÓN DE SESIONES

### Puntos técnicos a explicar:

```
"El quinto criterio evalúa la gestión de sesiones.

ARQUITECTURA STATELESS:
━━━━━━━━━━━━━━━━━━━━━━━
A diferencia de sesiones tradicionales (cookies de sesión),
usamos JWT que es STATELESS:

SESIONES TRADICIONALES:        JWT STATELESS:
┌────────────────────┐         ┌────────────────────┐
│ Servidor guarda    │         │ Cliente guarda     │
│ estado de sesión   │         │ token JWT          │
│ en memoria/BD      │         │ en localStorage    │
│                    │         │                    │
│ Problema: escalar  │         │ Ventaja: escala    │
│ múltiples servers  │         │ horizontalmente    │
└────────────────────┘         └────────────────────┘

PERSISTENCIA EN FRONTEND:
━━━━━━━━━━━━━━━━━━━━━━━━━
Utilizamos localStorage del navegador:

// Al hacer login exitoso
localStorage.setItem('adminToken', token);
localStorage.setItem('adminNombre', nombre);
localStorage.setItem('adminRol', 'ADMIN');
localStorage.setItem('adminLoggedIn', 'true');

// Al verificar sesión
const isLoggedIn = localStorage.getItem('adminLoggedIn') === 'true';

// Al hacer logout
localStorage.removeItem('adminToken');
localStorage.removeItem('adminNombre');
localStorage.removeItem('adminRol');
localStorage.removeItem('adminLoggedIn');

VERIFICACIÓN DE SESIÓN EN REACT:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
En componentes protegidos (AdminProductos.tsx):

useEffect(() => {
  const loggedIn = localStorage.getItem('adminLoggedIn');
  if (loggedIn !== 'true') {
    // Redirigir a login
    window.location.href = '/admin/login';
  }
}, []);

CICLO DE VIDA DE LA SESIÓN:
━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. LOGIN:
   - Usuario ingresa credenciales
   - Backend valida y genera JWT
   - Frontend guarda en localStorage
   - Redirige a panel admin

2. NAVEGACIÓN:
   - Cada petición incluye JWT en header
   - Backend valida token en cada request
   - Si token válido → procesa petición
   - Si token inválido → 401 Unauthorized

3. PERSISTENCIA:
   - localStorage persiste al cerrar navegador
   - Token tiene expiración de 24 horas
   - Usuario no necesita re-login al volver

4. LOGOUT:
   - Limpia todo el localStorage
   - Redirige a página pública
   - Token ya no se envía

ESTADO REACTIVO CON HOOKS:
━━━━━━━━━━━━━━━━━━━━━━━━━━
const [isAuthenticated, setIsAuthenticated] = useState(false);
const [nombreAdmin, setNombreAdmin] = useState('');

useEffect(() => {
  // Verificar al cargar componente
  const token = localStorage.getItem('adminToken');
  const nombre = localStorage.getItem('adminNombre');
  
  if (token) {
    setIsAuthenticated(true);
    setNombreAdmin(nombre || 'Admin');
  }
}, []);"
```

### Demostración sugerida:
```
[MOSTRAR EN PANTALLA]:
1. DevTools → Application → LocalStorage
2. Hacer login y ver los valores guardados
3. Refrescar página y mostrar que sigue logueado
4. Hacer logout y ver localStorage vacío
5. Código de useEffect en AdminProductos.tsx
```

---

# 🚫 SLIDE 7: RESTRICCIONES DE ACCESO (3-4 minutos)

## Criterio de Rúbrica: RESTRICCIONES DE ACCESO

### Puntos técnicos a explicar:

```
"El sexto y último criterio son las restricciones de acceso.

CONTROL DE ACCESO BASADO EN ROLES (RBAC):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Implementamos dos niveles de autorización:

ROL: USER (Usuario normal)
┌────────────────────────────────────────────┐
│ ✓ Ver catálogo de productos (GET)          │
│ ✓ Ver detalles de productos                │
│ ✓ Agregar productos al carrito             │
│ ✓ Registrarse en el sistema                │
│ ✓ Iniciar sesión                           │
│ ✓ Ver su perfil                            │
│ ✗ Acceder al panel de administración       │
│ ✗ Crear/Editar/Eliminar productos          │
└────────────────────────────────────────────┘

ROL: ADMIN (Administrador)
┌────────────────────────────────────────────┐
│ ✓ Todo lo del usuario normal               │
│ ✓ Acceso completo al panel admin           │
│ ✓ Crear nuevos productos (POST)            │
│ ✓ Editar productos existentes (PUT)        │
│ ✓ Eliminar productos (DELETE)              │
│ ✓ Gestión completa del catálogo            │
└────────────────────────────────────────────┘

CONFIGURACIÓN EN SPRING SECURITY:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
En SecurityConfig.java:

.authorizeHttpRequests(auth -> auth
    // Rutas públicas
    .requestMatchers("/swagger-ui/**").permitAll()
    .requestMatchers("/api/auth/**").permitAll()
    .requestMatchers(HttpMethod.GET, "/api/productos/**").permitAll()
    
    // Rutas protegidas - Solo ADMIN
    .requestMatchers(HttpMethod.POST, "/api/productos/**")
        .hasRole("ADMIN")
    .requestMatchers(HttpMethod.PUT, "/api/productos/**")
        .hasRole("ADMIN")
    .requestMatchers(HttpMethod.DELETE, "/api/productos/**")
        .hasRole("ADMIN")
    
    // Recursos estáticos
    .requestMatchers("/", "/index.html", "/static/**").permitAll()
    
    // Resto requiere autenticación
    .anyRequest().permitAll()
)

PROTECCIÓN EN FRONTEND (REACT ROUTER):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Las rutas admin están protegidas:

// En App.tsx
<Routes>
  {/* Rutas públicas */}
  <Route path="/" element={<Home />} />
  <Route path="/catalogo" element={<Catalogo />} />
  
  {/* Rutas de admin protegidas */}
  <Route path="/admin/login" element={<AdminLogin />} />
  <Route path="/admin/productos" element={<AdminProductos />} />
</Routes>

// En AdminProductos.tsx - Protección
useEffect(() => {
  if (localStorage.getItem('adminLoggedIn') !== 'true') {
    window.location.href = '/admin/login';
  }
}, []);

VALIDACIÓN DOBLE CAPA:
━━━━━━━━━━━━━━━━━━━━━━
1. FRONTEND: Verifica localStorage antes de mostrar componente
2. BACKEND: Valida JWT y rol en cada petición protegida

Si un usuario intenta acceder sin permiso:
- Frontend: Redirige a /admin/login
- Backend: Retorna 401 Unauthorized o 403 Forbidden

FLUJO DE AUTORIZACIÓN:
━━━━━━━━━━━━━━━━━━━━━━
┌──────────┐          ┌──────────┐          ┌──────────┐
│  Usuario │  ──────→ │  Filter  │  ──────→ │ Endpoint │
│  + Token │          │  JWT     │          │          │
└──────────┘          └────┬─────┘          └──────────┘
                           │
                    ¿Token válido?
                    ¿Rol = ADMIN?
                           │
              ┌────────────┴────────────┐
              ↓                         ↓
         SI: Procesar              NO: 401/403
         petición                  Unauthorized"
```

### Demostración sugerida:
```
[MOSTRAR EN PANTALLA]:
1. Intentar acceder a /admin/productos sin login
2. Ver la redirección a /admin/login
3. Loguearse como admin
4. Acceder al panel y hacer operaciones CRUD
5. SecurityConfig.java con las reglas de acceso
6. (Opcional) Postman: hacer DELETE sin token → 401
```

---

# 🎮 SLIDE 8: CIERRE (2 minutos)

## Resumen y conclusiones:

```
"Para finalizar, resumimos los 6 criterios cumplidos:

✅ CONEXIÓN A BASE DE DATOS:
   - MySQL 8.0 con HikariCP
   - Hibernate ORM para mapeo objeto-relacional
   - 2 entidades: Usuario y Producto

✅ API REST CON SPRING BOOT:
   - CRUD completo de productos
   - Endpoints de autenticación
   - Documentación Swagger UI

✅ INTEGRACIÓN FRONTEND-BACKEND:
   - React comunica via fetch() API
   - CORS configurado correctamente
   - Intercambio de datos JSON

✅ AUTENTICACIÓN DE USUARIOS:
   - JWT tokens con expiración 24h
   - BCrypt para encriptación
   - Roles USER y ADMIN

✅ GESTIÓN DE SESIONES:
   - localStorage para persistencia
   - Arquitectura stateless
   - Verificación automática

✅ RESTRICCIONES DE ACCESO:
   - RBAC (Control basado en roles)
   - Rutas protegidas en frontend
   - Validación en backend

TECNOLOGÍAS PRINCIPALES:
━━━━━━━━━━━━━━━━━━━━━━━━
• Frontend: React 19 + TypeScript + Vite
• Backend: Spring Boot 3.5.7 + Spring Security
• Base de Datos: MySQL 8.0
• Autenticación: JWT (JJWT 0.12)
• Documentación: Swagger/OpenAPI 3.0

¿Preguntas?"
```

---

# ❓ PREGUNTAS FRECUENTES TÉCNICAS

## Preguntas que el profesor podría hacer:

### P1: "¿Por qué eligieron JWT en lugar de sesiones tradicionales?"
```
R: "JWT ofrece varias ventajas:
1. Stateless - El servidor no guarda estado, escala mejor
2. Portable - El token contiene toda la información necesaria
3. Seguro - Firmado digitalmente, no se puede modificar
4. Estándar - RFC 7519, ampliamente adoptado
5. Cross-domain - Funciona bien con arquitecturas desacopladas"
```

### P2: "¿Cómo protegen las contraseñas?"
```
R: "Usamos BCrypt que:
1. Aplica hash unidireccional (no se puede revertir)
2. Incluye salt aleatorio automático
3. Tiene factor de costo configurable
4. Previene ataques de rainbow tables
5. Es el estándar recomendado por OWASP"
```

### P3: "¿Qué pasa si el token JWT expira?"
```
R: "Cuando el token expira:
1. El backend retorna 401 Unauthorized
2. El frontend detecta el error
3. Limpia localStorage
4. Redirige al usuario a login
5. Usuario debe autenticarse nuevamente"
```

### P4: "¿Cómo funciona el filtro JWT?"
```
R: "JwtAuthenticationFilter:
1. Intercepta CADA petición HTTP
2. Busca header 'Authorization: Bearer xxx'
3. Extrae y valida el token
4. Si válido: establece SecurityContext con el usuario
5. Si inválido: permite que siga (endpoints públicos) o rechaza"
```

### P5: "¿Por qué Swagger y no solo Postman?"
```
R: "Swagger/OpenAPI ofrece:
1. Documentación automática desde el código
2. Interfaz web para probar endpoints
3. Especificación estándar exportable
4. Generación de clientes automática
5. Siempre actualizado con el código"
```

### P6: "¿Cómo manejan errores de conexión a BD?"
```
R: "Spring Boot maneja automáticamente:
1. HikariCP tiene pool de conexiones
2. Retry automático si conexión falla
3. Timeouts configurables
4. Logs detallados de errores
5. La app falla rápido si BD no disponible al inicio"
```

---

# 📝 CHECKLIST PRE-PRESENTACIÓN

## Antes de presentar verificar:

- [ ] Backend corriendo: `mvnw spring-boot:run`
- [ ] MySQL activo con BD GAMELEVEL
- [ ] Frontend corriendo: `npm run dev`
- [ ] Swagger accesible: http://localhost:8081/swagger-ui.html
- [ ] Credenciales admin: admin@gamelevelup.com / admin123
- [ ] DevTools listo para mostrar Network y LocalStorage
- [ ] Archivos de código abiertos en VSCode:
  - [ ] SecurityConfig.java
  - [ ] JwtService.java
  - [ ] AuthController.java
  - [ ] AdminProductos.tsx
  - [ ] application.properties

---

**¡Éxito en la presentación! 🚀**
