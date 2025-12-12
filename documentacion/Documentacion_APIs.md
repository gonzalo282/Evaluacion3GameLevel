# 📚 Documentación de APIs

## GameLevelUp - REST API Reference

---

## Tabla de Contenidos

1. [Introducción](#1-introducción)
2. [Configuración Base](#2-configuración-base)
3. [Autenticación](#3-autenticación)
4. [Endpoints de Autenticación](#4-endpoints-de-autenticación)
5. [Endpoints de Usuarios](#5-endpoints-de-usuarios)
6. [Endpoints de Productos](#6-endpoints-de-productos)
7. [Códigos de Respuesta](#7-códigos-de-respuesta)
8. [Ejemplos de Uso](#8-ejemplos-de-uso)

---

## 1. Introducción

### 1.1 Descripción
API REST desarrollada con Spring Boot 3.5.7 para la gestión de una tienda de productos gaming.

### 1.2 Tecnologías
| Tecnología | Versión | Uso |
|------------|---------|-----|
| Spring Boot | 3.5.7 | Framework principal |
| Spring Security | 6.x | Seguridad y autenticación |
| JWT (JJWT) | 0.12.6 | Tokens de autenticación |
| SpringDoc OpenAPI | 2.7.0 | Documentación Swagger |
| MySQL | 8.0 | Base de datos |

### 1.3 Documentación Interactiva
La API cuenta con documentación Swagger UI:
- **URL:** http://localhost:8081/swagger-ui.html
- **OpenAPI JSON:** http://localhost:8081/v3/api-docs

---

## 2. Configuración Base

### 2.1 URL Base
```
http://localhost:8081/api
```

### 2.2 Content-Type
Todas las peticiones deben incluir:
```
Content-Type: application/json
```

### 2.3 Configuración CORS
```java
Orígenes permitidos: http://localhost:5173
Métodos permitidos: GET, POST, PUT, DELETE, OPTIONS
Headers permitidos: Authorization, Content-Type
```

---

## 3. Autenticación

### 3.1 Tipo de Autenticación
- **Método:** Bearer Token (JWT)
- **Algoritmo:** HS256
- **Expiración:** 24 horas

### 3.2 Header de Autorización
```http
Authorization: Bearer <token>
```

### 3.3 Estructura del Token JWT
```json
{
  "sub": "usuario@email.com",
  "iat": 1703030400,
  "exp": 1703116800
}
```

### 3.4 Endpoints Públicos (Sin Auth)
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | /auth/login | Iniciar sesión |
| POST | /auth/register | Registrar usuario |
| GET | /productos | Listar productos |
| GET | /productos/{id} | Ver producto |

### 3.5 Endpoints Protegidos (Requieren Auth)
| Método | Endpoint | Rol Requerido |
|--------|----------|---------------|
| POST | /productos | ADMIN |
| PUT | /productos/{id} | ADMIN |
| DELETE | /productos/{id} | ADMIN |
| GET | /usuarios | ADMIN |
| PUT | /usuarios/{id} | USER/ADMIN |

---

## 4. Endpoints de Autenticación

### 4.1 Login

```http
POST /api/auth/login
```

**Request Body:**
```json
{
  "email": "usuario@ejemplo.com",
  "password": "contraseña123"
}
```

**Response 200 OK:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "email": "usuario@ejemplo.com",
  "nombre": "Juan Pérez",
  "rol": "USER"
}
```

**Response 401 Unauthorized:**
```json
{
  "error": "Credenciales inválidas",
  "status": 401,
  "timestamp": "2024-12-20T10:30:00"
}
```

---

### 4.2 Registro

```http
POST /api/auth/register
```

**Request Body:**
```json
{
  "nombre": "Juan Pérez",
  "email": "juan@ejemplo.com",
  "password": "mipassword123",
  "direccion": "Av. Principal 123",
  "telefono": "+56912345678"
}
```

| Campo | Tipo | Obligatorio | Validación |
|-------|------|-------------|------------|
| nombre | String | ✅ | Min 2 caracteres |
| email | String | ✅ | Formato email válido |
| password | String | ✅ | Min 6 caracteres |
| direccion | String | ❌ | Max 200 caracteres |
| telefono | String | ❌ | Max 20 caracteres |

**Response 201 Created:**
```json
{
  "id": 1,
  "nombre": "Juan Pérez",
  "email": "juan@ejemplo.com",
  "direccion": "Av. Principal 123",
  "telefono": "+56912345678",
  "rol": "USER"
}
```

**Response 400 Bad Request:**
```json
{
  "error": "El email ya está registrado",
  "status": 400
}
```

---

## 5. Endpoints de Usuarios

### 5.1 Listar Usuarios

```http
GET /api/usuarios
Authorization: Bearer <token>
```

**Response 200 OK:**
```json
[
  {
    "id": 1,
    "nombre": "Admin",
    "email": "admin@gamelevelup.com",
    "rol": "ADMIN"
  },
  {
    "id": 2,
    "nombre": "Juan Pérez",
    "email": "juan@ejemplo.com",
    "rol": "USER"
  }
]
```

---

### 5.2 Obtener Usuario por ID

```http
GET /api/usuarios/{id}
Authorization: Bearer <token>
```

**Parámetros de Ruta:**
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| id | Long | ID del usuario |

**Response 200 OK:**
```json
{
  "id": 1,
  "nombre": "Juan Pérez",
  "email": "juan@ejemplo.com",
  "direccion": "Av. Principal 123",
  "telefono": "+56912345678",
  "rol": "USER"
}
```

**Response 404 Not Found:**
```json
{
  "error": "Usuario no encontrado",
  "status": 404
}
```

---

### 5.3 Actualizar Usuario

```http
PUT /api/usuarios/{id}
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "nombre": "Juan Pérez Actualizado",
  "direccion": "Nueva Dirección 456",
  "telefono": "+56987654321"
}
```

**Response 200 OK:**
```json
{
  "id": 1,
  "nombre": "Juan Pérez Actualizado",
  "email": "juan@ejemplo.com",
  "direccion": "Nueva Dirección 456",
  "telefono": "+56987654321",
  "rol": "USER"
}
```

---

## 6. Endpoints de Productos

### 6.1 Listar Todos los Productos

```http
GET /api/productos
```

> 🔓 Endpoint público - No requiere autenticación

**Response 200 OK:**
```json
[
  {
    "id": 1,
    "codigo": "PS5-001",
    "nombre": "PlayStation 5",
    "descripcion": "Consola de última generación de Sony",
    "precio": 499990.00,
    "categoria": "Consolas",
    "imagen": "/images/ps5.jpg"
  },
  {
    "id": 2,
    "codigo": "MOUSE-001",
    "nombre": "Mouse Logitech G Pro",
    "descripcion": "Mouse gaming profesional",
    "precio": 89990.00,
    "categoria": "Periféricos",
    "imagen": "/images/mouse-gpro.jpg"
  }
]
```

---

### 6.2 Obtener Producto por ID

```http
GET /api/productos/{id}
```

> 🔓 Endpoint público - No requiere autenticación

**Parámetros de Ruta:**
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| id | Long | ID del producto |

**Response 200 OK:**
```json
{
  "id": 1,
  "codigo": "PS5-001",
  "nombre": "PlayStation 5",
  "descripcion": "Consola de última generación de Sony",
  "precio": 499990.00,
  "categoria": "Consolas",
  "imagen": "/images/ps5.jpg"
}
```

**Response 404 Not Found:**
```json
{
  "error": "Producto no encontrado",
  "status": 404
}
```

---

### 6.3 Crear Producto

```http
POST /api/productos
Authorization: Bearer <token>
Content-Type: application/json
```

> 🔐 Requiere rol ADMIN

**Request Body:**
```json
{
  "codigo": "XBOX-001",
  "nombre": "Xbox Series X",
  "descripcion": "Consola de Microsoft de nueva generación",
  "precio": 479990.00,
  "categoria": "Consolas",
  "imagen": "/images/xbox-series-x.jpg"
}
```

| Campo | Tipo | Obligatorio | Validación |
|-------|------|-------------|------------|
| codigo | String | ✅ | Único, max 50 chars |
| nombre | String | ✅ | Max 100 chars |
| descripcion | String | ❌ | Max 500 chars |
| precio | Decimal | ✅ | Mayor a 0 |
| categoria | String | ✅ | Max 50 chars |
| imagen | String | ❌ | URL o ruta |

**Response 201 Created:**
```json
{
  "id": 3,
  "codigo": "XBOX-001",
  "nombre": "Xbox Series X",
  "descripcion": "Consola de Microsoft de nueva generación",
  "precio": 479990.00,
  "categoria": "Consolas",
  "imagen": "/images/xbox-series-x.jpg"
}
```

**Response 400 Bad Request:**
```json
{
  "error": "El código del producto ya existe",
  "status": 400
}
```

**Response 403 Forbidden:**
```json
{
  "error": "Acceso denegado. Se requiere rol ADMIN",
  "status": 403
}
```

---

### 6.4 Actualizar Producto

```http
PUT /api/productos/{id}
Authorization: Bearer <token>
Content-Type: application/json
```

> 🔐 Requiere rol ADMIN

**Request Body:**
```json
{
  "nombre": "PlayStation 5 Digital Edition",
  "precio": 399990.00,
  "descripcion": "Versión digital sin lector de discos"
}
```

**Response 200 OK:**
```json
{
  "id": 1,
  "codigo": "PS5-001",
  "nombre": "PlayStation 5 Digital Edition",
  "descripcion": "Versión digital sin lector de discos",
  "precio": 399990.00,
  "categoria": "Consolas",
  "imagen": "/images/ps5.jpg"
}
```

---

### 6.5 Eliminar Producto

```http
DELETE /api/productos/{id}
Authorization: Bearer <token>
```

> 🔐 Requiere rol ADMIN

**Parámetros de Ruta:**
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| id | Long | ID del producto a eliminar |

**Response 204 No Content:**
```
(Sin cuerpo de respuesta)
```

**Response 404 Not Found:**
```json
{
  "error": "Producto no encontrado",
  "status": 404
}
```

---

## 7. Códigos de Respuesta

### 7.1 Códigos de Éxito

| Código | Significado | Uso |
|--------|-------------|-----|
| 200 | OK | Petición exitosa |
| 201 | Created | Recurso creado |
| 204 | No Content | Eliminación exitosa |

### 7.2 Códigos de Error

| Código | Significado | Causa |
|--------|-------------|-------|
| 400 | Bad Request | Datos inválidos |
| 401 | Unauthorized | Token inválido/expirado |
| 403 | Forbidden | Sin permisos |
| 404 | Not Found | Recurso no existe |
| 409 | Conflict | Duplicado |
| 500 | Internal Error | Error del servidor |

### 7.3 Formato de Error

```json
{
  "error": "Descripción del error",
  "status": 400,
  "timestamp": "2024-12-20T10:30:00",
  "path": "/api/productos"
}
```

---

## 8. Ejemplos de Uso

### 8.1 cURL - Login

```bash
curl -X POST http://localhost:8081/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@gamelevelup.com","password":"admin123"}'
```

### 8.2 cURL - Listar Productos

```bash
curl -X GET http://localhost:8081/api/productos
```

### 8.3 cURL - Crear Producto

```bash
curl -X POST http://localhost:8081/api/productos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer eyJhbGci..." \
  -d '{
    "codigo": "TECLADO-001",
    "nombre": "Teclado Mecánico RGB",
    "precio": 79990,
    "categoria": "Periféricos"
  }'
```

### 8.4 JavaScript Fetch - Login

```javascript
const login = async (email, password) => {
  const response = await fetch('http://localhost:8081/api/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, password }),
  });
  
  if (!response.ok) {
    throw new Error('Login failed');
  }
  
  return response.json();
};
```

### 8.5 JavaScript Fetch - Crear Producto

```javascript
const createProduct = async (token, producto) => {
  const response = await fetch('http://localhost:8081/api/productos', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(producto),
  });
  
  if (!response.ok) {
    throw new Error('Failed to create product');
  }
  
  return response.json();
};
```

### 8.6 Axios - Ejemplo Completo

```javascript
import axios from 'axios';

const API_URL = 'http://localhost:8081/api';

// Interceptor para agregar token
axios.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Login
export const login = (email, password) => 
  axios.post(`${API_URL}/auth/login`, { email, password });

// Productos
export const getProductos = () => 
  axios.get(`${API_URL}/productos`);

export const createProducto = (producto) => 
  axios.post(`${API_URL}/productos`, producto);

export const updateProducto = (id, producto) => 
  axios.put(`${API_URL}/productos/${id}`, producto);

export const deleteProducto = (id) => 
  axios.delete(`${API_URL}/productos/${id}`);
```

---

## Información del Proyecto

| Campo | Valor |
|-------|-------|
| **Versión API** | 1.0.0 |
| **Autores** | Andrés Romero, Gonzalo Carvajal |
| **Repositorio** | github.com/gonzalo282/Evaluacion3GameLevel |
| **Última Actualización** | Diciembre 2024 |
