# 🎮 GameLevelUp - E-Commerce Gamer

<div align="center">

![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.5.7-brightgreen?style=for-the-badge&logo=springboot)
![React](https://img.shields.io/badge/React-18.3-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue?style=for-the-badge&logo=typescript)
![MySQL](https://img.shields.io/badge/MySQL-8.0-orange?style=for-the-badge&logo=mysql)
![JWT](https://img.shields.io/badge/JWT-Auth-red?style=for-the-badge&logo=jsonwebtokens)

**Sistema de E-Commerce para productos Gamer con autenticación JWT**

[Ver Demo](#-instalación) • [Documentación API](#-api-rest-endpoints) • [Tecnologías](#-tecnologías-utilizadas)

</div>

---

## 📋 Descripción

GameLevelUp es una aplicación web de comercio electrónico especializada en productos gaming. El sistema permite a los usuarios navegar por un catálogo de productos, gestionar un carrito de compras, y a los administradores realizar operaciones CRUD completas sobre el inventario.

### ✨ Características Principales

- 🛒 **Catálogo de productos** con categorías (Consolas, Periféricos, Accesorios, etc.)
- 🔐 **Autenticación JWT** para usuarios y administradores
- 👤 **Roles de usuario** (USER / ADMIN)
- 📦 **Panel de administración** para gestión de productos (CRUD)
- 🎨 **Interfaz moderna** con tema cyberpunk/gaming
- 📱 **Diseño responsive** para todos los dispositivos
- 📚 **Documentación Swagger** interactiva

---

## 🛠 Tecnologías Utilizadas

### Backend
| Tecnología | Versión | Descripción |
|------------|---------|-------------|
| Java | 22 | Lenguaje de programación |
| Spring Boot | 3.5.7 | Framework backend |
| Spring Security | 6.x | Seguridad y autenticación |
| Spring Data JPA | 3.x | Persistencia de datos |
| Hibernate | 6.6.33 | ORM |
| MySQL | 8.0 | Base de datos relacional |
| JWT (jjwt) | 0.12.6 | Tokens de autenticación |
| SpringDoc OpenAPI | 2.7.0 | Documentación Swagger |
| Maven | 3.9+ | Gestión de dependencias |

### Frontend
| Tecnología | Versión | Descripción |
|------------|---------|-------------|
| React | 18.3 | Librería UI |
| TypeScript | 5.6 | Tipado estático |
| Vite | 7.1.6 | Build tool |
| React Router | 7.x | Navegación SPA |
| CSS3 | - | Estilos personalizados |

---

## 📁 Estructura del Proyecto

```
GameLevelUp/
├── 📂 src/
│   ├── 📂 main/
│   │   ├── 📂 java/com/GameLavelUp/GameLavelUp/
│   │   │   ├── 📄 Application.java
│   │   │   ├── 📂 config/
│   │   │   │   ├── 📄 SecurityConfig.java      # Configuración Spring Security
│   │   │   │   └── 📄 SwaggerConfig.java       # Configuración OpenAPI
│   │   │   ├── 📂 controller/
│   │   │   │   ├── 📄 AuthController.java      # Endpoints autenticación
│   │   │   │   ├── 📄 ProductoController.java  # CRUD productos
│   │   │   │   └── 📄 controllerUsuario.java   # Gestión usuarios
│   │   │   ├── 📂 dto/
│   │   │   │   ├── 📄 AuthResponse.java
│   │   │   │   ├── 📄 LoginRequest.java
│   │   │   │   └── 📄 RegisterRequest.java
│   │   │   ├── 📂 model/
│   │   │   │   ├── 📄 Producto.java            # Entidad producto
│   │   │   │   └── 📄 Usuario.java             # Entidad usuario
│   │   │   ├── 📂 repository/
│   │   │   │   ├── 📄 ProductoRepository.java
│   │   │   │   └── 📄 UsuarioRepository.java
│   │   │   └── 📂 security/
│   │   │       ├── 📄 JwtAuthenticationFilter.java
│   │   │       └── 📄 JwtService.java          # Generación/validación JWT
│   │   └── 📂 resources/
│   │       ├── 📄 application.properties
│   │       └── 📂 static/react1/               # Frontend React
│   │           ├── 📂 src/
│   │           │   ├── 📂 components/
│   │           │   ├── 📂 pages/
│   │           │   ├── 📂 services/
│   │           │   └── 📂 styles/
│   │           └── 📂 public/
│   └── 📂 test/
├── 📂 presentacion/                            # Presentación HTML
├── 📄 pom.xml
└── 📄 README.md
```

---

## 🚀 Instalación

### Prerrequisitos

- ☕ Java 17 o superior
- 🐬 MySQL 8.0
- 📦 Node.js 18+ y npm
- 🔧 Maven 3.9+

### 1️⃣ Clonar el repositorio

```bash
git clone https://github.com/gonzalo282/Evaluacion3GameLevel.git
cd Evaluacion3GameLevel
```

### 2️⃣ Configurar Base de Datos

Crear la base de datos en MySQL:

```sql
CREATE DATABASE GAMELEVEL;
```

Configurar credenciales en `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://127.0.0.1:3306/GAMELEVEL
spring.datasource.username=root
spring.datasource.password=tu_password
```

### 3️⃣ Ejecutar Backend

```bash
# En la raíz del proyecto
./mvnw spring-boot:run
```

El servidor iniciará en: **http://localhost:8081**

### 4️⃣ Ejecutar Frontend

```bash
# Ir al directorio del frontend
cd src/main/resources/static/react1

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

El frontend iniciará en: **http://localhost:5173**

---

## 🔑 API REST Endpoints

### 🔓 Autenticación

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/register` | Registrar nuevo usuario | ❌ |
| POST | `/api/auth/login` | Login usuario | ❌ |
| POST | `/api/auth/admin/login` | Login administrador | ❌ |

### 📦 Productos

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| GET | `/api/productos` | Listar todos los productos | ❌ |
| GET | `/api/productos/{id}` | Obtener producto por ID | ❌ |
| POST | `/api/productos` | Crear nuevo producto | ✅ Admin |
| PUT | `/api/productos/{id}` | Actualizar producto | ✅ Admin |
| DELETE | `/api/productos/{id}` | Eliminar producto | ✅ Admin |

### 👤 Usuarios

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| GET | `/api/usuarios` | Listar usuarios | ✅ Admin |
| GET | `/api/usuarios/{id}` | Obtener usuario | ✅ |
| PUT | `/api/usuarios/{id}` | Actualizar usuario | ✅ |
| DELETE | `/api/usuarios/{id}` | Eliminar usuario | ✅ Admin |

---

## 📚 Documentación Swagger

Una vez el backend esté corriendo, accede a la documentación interactiva:

🔗 **http://localhost:8081/swagger-ui.html**

![Swagger UI](https://img.shields.io/badge/Swagger-UI-green?style=flat-square&logo=swagger)

---

## 🔐 Autenticación JWT

### Flujo de Autenticación

```
1. Usuario envía credenciales → POST /api/auth/login
2. Backend valida y genera token JWT
3. Frontend almacena token en LocalStorage
4. Peticiones protegidas incluyen: Authorization: Bearer {token}
5. Backend valida token en cada request
```

### Ejemplo de Login

**Request:**
```json
POST /api/auth/login
{
  "correo": "admin@gamelevelup.com",
  "password": "admin123"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "nombre": "Admin",
  "role": "ADMIN"
}
```

### Usar Token en Peticiones

```javascript
fetch('/api/productos', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify(producto)
})
```

---

## 🗃️ Modelo de Datos

### Entidad Usuario

```java
@Entity
public class Usuario {
    @Id @GeneratedValue
    private Long id;
    
    @Column(unique = true)
    private String correo;
    
    private String password;  // BCrypt encrypted
    private String nombre;
    private String direccion;
    private String telefono;
    private String role;      // USER o ADMIN
}
```

### Entidad Producto

```java
@Entity
public class Producto {
    @Id @GeneratedValue
    private Long id;
    
    @Column(unique = true)
    private String codigo;
    
    private String nombre;
    private Double precio;
    private String descripcion;
    private String categoria;
    private String imagenUrl;
    private String cssClass;
    private String hoverDesc;
}
```

---

## 🎨 Capturas de Pantalla

### Página Principal
- Catálogo de productos con diseño gaming
- Navegación por categorías
- Carrito de compras

### Panel de Administración
- Login exclusivo para administradores
- CRUD completo de productos
- Gestión de inventario

### Swagger UI
- Documentación interactiva de la API
- Pruebas de endpoints en tiempo real

---

## 👥 Equipo de Desarrollo

| Nombre | Rol |
|--------|-----|
| **Andrés Romero** | Desarrollador Full Stack |
| **Gonzalo Carvajal** | Desarrollador Full Stack |

### Información Académica

- 🏫 **Institución:** DuocUC
- 📚 **Carrera:** Ingeniería en Informática
- 👨‍🏫 **Profesor:** Fernando Sepúlveda
- 📅 **Sección:** 005V
- 🗓️ **Fecha:** Diciembre 2024

---

## 📄 Licencia

Este proyecto fue desarrollado con fines educativos para la asignatura de Desarrollo Full Stack.

---

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -m 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

---

<div align="center">

**⭐ Si te gustó el proyecto, déjanos una estrella ⭐**

Hecho con ❤️ por el equipo GameLevelUp

</div>
