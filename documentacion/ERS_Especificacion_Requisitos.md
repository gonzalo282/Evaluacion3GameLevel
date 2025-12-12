# 📋 Documento ERS - Especificación de Requisitos del Sistema

## GameLevelUp - Sistema de E-Commerce Gamer

---

## 1. Introducción

### 1.1 Propósito
Este documento describe los requisitos funcionales y no funcionales del sistema GameLevelUp, una plataforma de comercio electrónico especializada en productos gaming.

### 1.2 Alcance
GameLevelUp es una aplicación web full-stack que permite:
- A los usuarios: navegar, buscar y comprar productos gaming
- A los administradores: gestionar el catálogo de productos (CRUD)

### 1.3 Definiciones y Acrónimos
| Término | Definición |
|---------|------------|
| JWT | JSON Web Token - Token de autenticación |
| CRUD | Create, Read, Update, Delete |
| API | Application Programming Interface |
| REST | Representational State Transfer |
| SPA | Single Page Application |

### 1.4 Referencias
- Spring Boot Documentation
- React Documentation
- MySQL Reference Manual

---

## 2. Descripción General

### 2.1 Perspectiva del Producto
GameLevelUp es un sistema web independiente que consta de:
- **Frontend**: Aplicación React (SPA)
- **Backend**: API REST con Spring Boot
- **Base de Datos**: MySQL

### 2.2 Funciones del Producto
1. Gestión de usuarios (registro, login, perfil)
2. Catálogo de productos con categorías
3. Carrito de compras
4. Panel de administración
5. Autenticación JWT

### 2.3 Características de los Usuarios

| Tipo de Usuario | Descripción | Permisos |
|-----------------|-------------|----------|
| Visitante | Usuario no registrado | Ver catálogo, agregar al carrito |
| Usuario Registrado | Usuario con cuenta | Todo lo anterior + perfil, historial |
| Administrador | Gestor del sistema | Todo lo anterior + CRUD productos |

### 2.4 Restricciones
- Requiere conexión a internet
- Navegadores modernos (Chrome, Firefox, Edge)
- Base de datos MySQL 8.0+

### 2.5 Suposiciones y Dependencias
- El servidor MySQL está disponible
- Los usuarios tienen acceso a un navegador moderno

---

## 3. Requisitos Específicos

### 3.1 Requisitos Funcionales

#### RF-001: Registro de Usuario
| Campo | Descripción |
|-------|-------------|
| ID | RF-001 |
| Nombre | Registro de Usuario |
| Descripción | El sistema permite registrar nuevos usuarios |
| Entrada | nombre, correo, password, dirección, teléfono |
| Salida | Token JWT + datos del usuario |
| Prioridad | Alta |

#### RF-002: Login de Usuario
| Campo | Descripción |
|-------|-------------|
| ID | RF-002 |
| Nombre | Autenticación de Usuario |
| Descripción | El sistema permite iniciar sesión |
| Entrada | correo, password |
| Salida | Token JWT + rol del usuario |
| Prioridad | Alta |

#### RF-003: Listar Productos
| Campo | Descripción |
|-------|-------------|
| ID | RF-003 |
| Nombre | Listado de Productos |
| Descripción | El sistema muestra todos los productos disponibles |
| Entrada | Ninguna (opcional: filtros) |
| Salida | Lista de productos con detalles |
| Prioridad | Alta |

#### RF-004: Ver Detalle de Producto
| Campo | Descripción |
|-------|-------------|
| ID | RF-004 |
| Nombre | Detalle de Producto |
| Descripción | El sistema muestra información detallada de un producto |
| Entrada | ID del producto |
| Salida | Datos completos del producto |
| Prioridad | Alta |

#### RF-005: Agregar Producto (Admin)
| Campo | Descripción |
|-------|-------------|
| ID | RF-005 |
| Nombre | Crear Producto |
| Descripción | El administrador puede agregar nuevos productos |
| Entrada | código, nombre, precio, descripción, categoría, imagenUrl |
| Salida | Producto creado |
| Prioridad | Alta |
| Restricción | Requiere rol ADMIN |

#### RF-006: Editar Producto (Admin)
| Campo | Descripción |
|-------|-------------|
| ID | RF-006 |
| Nombre | Actualizar Producto |
| Descripción | El administrador puede modificar productos existentes |
| Entrada | ID + datos a modificar |
| Salida | Producto actualizado |
| Prioridad | Alta |
| Restricción | Requiere rol ADMIN |

#### RF-007: Eliminar Producto (Admin)
| Campo | Descripción |
|-------|-------------|
| ID | RF-007 |
| Nombre | Eliminar Producto |
| Descripción | El administrador puede eliminar productos |
| Entrada | ID del producto |
| Salida | Confirmación de eliminación |
| Prioridad | Alta |
| Restricción | Requiere rol ADMIN |

#### RF-008: Carrito de Compras
| Campo | Descripción |
|-------|-------------|
| ID | RF-008 |
| Nombre | Gestión de Carrito |
| Descripción | Los usuarios pueden agregar/quitar productos del carrito |
| Entrada | ID producto, cantidad |
| Salida | Carrito actualizado |
| Prioridad | Media |

#### RF-009: Login Administrador
| Campo | Descripción |
|-------|-------------|
| ID | RF-009 |
| Nombre | Autenticación Admin |
| Descripción | Acceso exclusivo al panel de administración |
| Entrada | correo, password |
| Salida | Token JWT con rol ADMIN |
| Prioridad | Alta |

---

### 3.2 Requisitos No Funcionales

#### RNF-001: Rendimiento
- Tiempo de respuesta de API < 500ms
- Carga de página inicial < 3 segundos

#### RNF-002: Seguridad
- Contraseñas encriptadas con BCrypt
- Autenticación mediante JWT
- Tokens con expiración de 24 horas
- Protección contra CSRF

#### RNF-003: Disponibilidad
- Sistema disponible 24/7
- Tiempo de inactividad máximo: 1%

#### RNF-004: Escalabilidad
- Soporte para hasta 1000 usuarios concurrentes
- Base de datos optimizada con índices

#### RNF-005: Usabilidad
- Interfaz intuitiva y responsive
- Compatible con dispositivos móviles
- Tema visual gaming/cyberpunk

#### RNF-006: Mantenibilidad
- Código documentado
- Arquitectura modular (MVC)
- Versionado con Git

---

## 4. Modelo de Datos

### 4.1 Entidad: Usuario
```
Usuario {
    id: Long (PK, Auto-increment)
    correo: String (Unique, Not Null)
    password: String (Not Null, Encrypted)
    nombre: String
    direccion: String
    telefono: String
    role: String (USER | ADMIN)
}
```

### 4.2 Entidad: Producto
```
Producto {
    id: Long (PK, Auto-increment)
    codigo: String (Unique, Not Null)
    nombre: String (Not Null)
    precio: Double (Not Null)
    descripcion: String
    categoria: String
    imagenUrl: String
    cssClass: String
    hoverDesc: String
}
```

---

## 5. Casos de Uso

### CU-001: Registrar Usuario
```
Actor: Visitante
Precondición: Usuario no registrado
Flujo Principal:
  1. Usuario accede a página de registro
  2. Completa formulario con datos personales
  3. Sistema valida datos
  4. Sistema crea cuenta y genera JWT
  5. Usuario es redirigido al home
Postcondición: Usuario registrado y autenticado
```

### CU-002: Comprar Producto
```
Actor: Usuario registrado
Precondición: Usuario autenticado
Flujo Principal:
  1. Usuario navega por catálogo
  2. Selecciona producto deseado
  3. Agrega al carrito
  4. Procede al checkout
  5. Confirma compra
Postcondición: Compra registrada
```

### CU-003: Gestionar Productos (Admin)
```
Actor: Administrador
Precondición: Usuario con rol ADMIN autenticado
Flujo Principal:
  1. Admin accede a panel de administración
  2. Visualiza lista de productos
  3. Puede crear, editar o eliminar productos
  4. Cambios se reflejan en el catálogo
Postcondición: Catálogo actualizado
```

---

## 6. Interfaces

### 6.1 Interfaces de Usuario
- **Home**: Página principal con categorías destacadas
- **Catálogo**: Grid de productos con filtros
- **Detalle Producto**: Información completa + agregar al carrito
- **Carrito**: Lista de productos seleccionados
- **Login/Register**: Formularios de autenticación
- **Admin Panel**: CRUD de productos (solo admin)

### 6.2 Interfaces de Hardware
- Servidor web (mínimo 2GB RAM, 2 CPU)
- Servidor de base de datos MySQL

### 6.3 Interfaces de Software
- Backend: Spring Boot 3.5.7, Java 22
- Frontend: React 18.3, TypeScript 5.6
- Base de datos: MySQL 8.0

---

## 7. Apéndices

### Apéndice A: Glosario
| Término | Definición |
|---------|------------|
| Token | Cadena de texto que representa la sesión del usuario |
| Endpoint | URL específica de la API REST |
| Middleware | Software intermediario (ej: filtro JWT) |

### Apéndice B: Historial de Versiones
| Versión | Fecha | Descripción |
|---------|-------|-------------|
| 1.0 | Diciembre 2024 | Versión inicial |

---

**Elaborado por:** Andrés Romero y Gonzalo Carvajal  
**Asignatura:** Desarrollo Full Stack - DSY1104  
**Profesor:** Fernando Sepúlveda  
**Sección:** 005V
