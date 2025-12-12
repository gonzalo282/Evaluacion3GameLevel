# 🔌 Documento de APIs e Integración

## GameLevelUp - Integración Frontend-Backend

---

## Tabla de Contenidos

1. [Introducción](#1-introducción)
2. [Arquitectura de Integración](#2-arquitectura-de-integración)
3. [Configuración de Comunicación](#3-configuración-de-comunicación)
4. [Flujos de Integración](#4-flujos-de-integración)
5. [Manejo de Autenticación JWT](#5-manejo-de-autenticación-jwt)
6. [Servicios del Frontend](#6-servicios-del-frontend)
7. [Manejo de Errores](#7-manejo-de-errores)
8. [Diagrama de Secuencia](#8-diagramas-de-secuencia)
9. [Buenas Prácticas](#9-buenas-prácticas)

---

## 1. Introducción

### 1.1 Propósito
Este documento describe la integración entre el frontend React y el backend Spring Boot del sistema GameLevelUp, incluyendo la comunicación mediante APIs REST, manejo de autenticación JWT y gestión de estados.

### 1.2 Stack Tecnológico

| Capa | Tecnología | Puerto |
|------|------------|--------|
| Frontend | React 18.3 + TypeScript + Vite | 5173 |
| Backend | Spring Boot 3.5.7 | 8081 |
| Base de Datos | MySQL 8.0 | 3306 |
| Autenticación | JWT (JJWT 0.12.6) | - |

### 1.3 URLs de Desarrollo

```
Frontend:    http://localhost:5173
Backend:     http://localhost:8081
API Base:    http://localhost:8081/api
Swagger UI:  http://localhost:8081/swagger-ui.html
```

---

## 2. Arquitectura de Integración

### 2.1 Diagrama de Arquitectura

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENTE                                  │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │                  React Frontend (5173)                    │   │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────────┐   │   │
│  │  │ Components  │  │    Pages    │  │     Context     │   │   │
│  │  └──────┬──────┘  └──────┬──────┘  └────────┬────────┘   │   │
│  │         └────────────────┼──────────────────┘            │   │
│  │                          │                                │   │
│  │                  ┌───────▼───────┐                       │   │
│  │                  │   Services    │  (Axios/Fetch)        │   │
│  │                  └───────┬───────┘                       │   │
│  └──────────────────────────┼───────────────────────────────┘   │
└─────────────────────────────┼───────────────────────────────────┘
                              │ HTTP/REST
                              │ JSON + JWT
┌─────────────────────────────┼───────────────────────────────────┐
│                         SERVIDOR                                 │
│  ┌──────────────────────────▼───────────────────────────────┐   │
│  │               Spring Boot Backend (8081)                  │   │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────────┐   │   │
│  │  │ Controllers │  │  Security   │  │    Services     │   │   │
│  │  │  (REST)     │  │   (JWT)     │  │                 │   │   │
│  │  └──────┬──────┘  └──────┬──────┘  └────────┬────────┘   │   │
│  │         └────────────────┼──────────────────┘            │   │
│  │                          │                                │   │
│  │                  ┌───────▼───────┐                       │   │
│  │                  │ Repositories  │  (JPA)                │   │
│  │                  └───────┬───────┘                       │   │
│  └──────────────────────────┼───────────────────────────────┘   │
└─────────────────────────────┼───────────────────────────────────┘
                              │
                      ┌───────▼───────┐
                      │    MySQL      │
                      │    (3306)     │
                      └───────────────┘
```

### 2.2 Flujo de Datos

```
Usuario → UI Component → Service → HTTP Request → Controller → Service → Repository → DB
                    ↑                                                              │
                    └──────────────────── HTTP Response ◄─────────────────────────┘
```

---

## 3. Configuración de Comunicación

### 3.1 Configuración CORS (Backend)

```java
// SecurityConfig.java
@Configuration
public class SecurityConfig {

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        configuration.setAllowedOrigins(Arrays.asList(
            "http://localhost:5173"
        ));
        configuration.setAllowedMethods(Arrays.asList(
            "GET", "POST", "PUT", "DELETE", "OPTIONS"
        ));
        configuration.setAllowedHeaders(Arrays.asList(
            "Authorization", 
            "Content-Type",
            "X-Requested-With"
        ));
        configuration.setAllowCredentials(true);
        configuration.setMaxAge(3600L);
        
        UrlBasedCorsConfigurationSource source = 
            new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/api/**", configuration);
        return source;
    }
}
```

### 3.2 Configuración API Base (Frontend)

```typescript
// src/config/api.ts
export const API_CONFIG = {
  BASE_URL: 'http://localhost:8081/api',
  TIMEOUT: 30000,
  HEADERS: {
    'Content-Type': 'application/json',
  },
};
```

### 3.3 Cliente HTTP (Axios)

```typescript
// src/services/api.ts
import axios from 'axios';
import { API_CONFIG } from '../config/api';

const api = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  headers: API_CONFIG.HEADERS,
});

// Interceptor para agregar token JWT
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Interceptor para manejar errores
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
```

---

## 4. Flujos de Integración

### 4.1 Flujo de Autenticación

```
┌──────────┐        ┌──────────┐        ┌──────────┐        ┌──────────┐
│  Login   │        │   Auth   │        │   Auth   │        │   JWT    │
│  Form    │        │ Service  │        │Controller│        │ Provider │
└────┬─────┘        └────┬─────┘        └────┬─────┘        └────┬─────┘
     │                   │                   │                   │
     │ submit(email,pass)│                   │                   │
     ├──────────────────►│                   │                   │
     │                   │ POST /auth/login  │                   │
     │                   ├──────────────────►│                   │
     │                   │                   │ validate          │
     │                   │                   ├──────────────────►│
     │                   │                   │◄──────────────────┤
     │                   │                   │    generate token │
     │                   │◄──────────────────┤                   │
     │                   │  { token, user }  │                   │
     │◄──────────────────┤                   │                   │
     │ save token        │                   │                   │
     │ redirect          │                   │                   │
```

### 4.2 Flujo de Obtener Productos

```
┌──────────┐        ┌──────────┐        ┌──────────┐        ┌──────────┐
│ Catalogo │        │ Producto │        │ Producto │        │  MySQL   │
│  Page    │        │ Service  │        │Controller│        │    DB    │
└────┬─────┘        └────┬─────┘        └────┬─────┘        └────┬─────┘
     │                   │                   │                   │
     │ useEffect         │                   │                   │
     │ getProductos()    │                   │                   │
     ├──────────────────►│                   │                   │
     │                   │ GET /productos    │                   │
     │                   ├──────────────────►│                   │
     │                   │                   │ findAll()         │
     │                   │                   ├──────────────────►│
     │                   │                   │◄──────────────────┤
     │                   │                   │   List<Producto>  │
     │                   │◄──────────────────┤                   │
     │                   │   JSON Array      │                   │
     │◄──────────────────┤                   │                   │
     │ setProductos      │                   │                   │
     │ render            │                   │                   │
```

### 4.3 Flujo CRUD de Productos (Admin)

```
┌──────────┐        ┌──────────┐        ┌──────────┐        ┌──────────┐
│  Admin   │        │ Producto │        │ Producto │        │  MySQL   │
│  Panel   │        │ Service  │        │Controller│        │    DB    │
└────┬─────┘        └────┬─────┘        └────┬─────┘        └────┬─────┘
     │                   │                   │                   │
     │ CREATE            │                   │                   │
     │ createProducto()  │                   │                   │
     ├──────────────────►│                   │                   │
     │                   │ POST /productos   │                   │
     │                   │ + Bearer Token    │                   │
     │                   ├──────────────────►│                   │
     │                   │                   │ validate JWT      │
     │                   │                   │ check ADMIN role  │
     │                   │                   │ save()            │
     │                   │                   ├──────────────────►│
     │                   │◄──────────────────┤                   │
     │◄──────────────────┤ 201 Created       │                   │
     │                   │                   │                   │
     │ UPDATE            │                   │                   │
     │ updateProducto()  │                   │                   │
     ├──────────────────►│                   │                   │
     │                   │ PUT /productos/1  │                   │
     │                   ├──────────────────►│                   │
     │                   │                   │ update()          │
     │                   │                   ├──────────────────►│
     │◄──────────────────┤ 200 OK            │                   │
     │                   │                   │                   │
     │ DELETE            │                   │                   │
     │ deleteProducto()  │                   │                   │
     ├──────────────────►│                   │                   │
     │                   │ DELETE /productos/1                   │
     │                   ├──────────────────►│                   │
     │                   │                   │ deleteById()      │
     │                   │                   ├──────────────────►│
     │◄──────────────────┤ 204 No Content    │                   │
```

---

## 5. Manejo de Autenticación JWT

### 5.1 Estructura del Token

```
Header.Payload.Signature

eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.  ← Header
eyJzdWIiOiJ1c2VyQGVtYWlsLmNvbSIsImlhdCI6MTcwMzAzMDQwMCwiZXhwIjoxNzAzMTE2ODAwfQ.  ← Payload
SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c  ← Signature
```

### 5.2 Almacenamiento en Frontend

```typescript
// Guardar token después del login
const handleLogin = async (email: string, password: string) => {
  const response = await authService.login(email, password);
  
  // Guardar en localStorage
  localStorage.setItem('token', response.token);
  localStorage.setItem('user', JSON.stringify({
    email: response.email,
    nombre: response.nombre,
    rol: response.rol
  }));
};

// Obtener token
const getToken = (): string | null => {
  return localStorage.getItem('token');
};

// Verificar si está autenticado
const isAuthenticated = (): boolean => {
  const token = getToken();
  if (!token) return false;
  
  // Verificar expiración
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.exp * 1000 > Date.now();
  } catch {
    return false;
  }
};

// Logout
const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};
```

### 5.3 Context de Autenticación

```typescript
// src/context/AuthContext.tsx
import React, { createContext, useState, useContext, useEffect } from 'react';

interface User {
  email: string;
  nombre: string;
  rol: 'USER' | 'ADMIN';
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    
    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = async (email: string, password: string) => {
    const response = await authService.login(email, password);
    setToken(response.token);
    setUser({
      email: response.email,
      nombre: response.nombre,
      rol: response.rol
    });
    localStorage.setItem('token', response.token);
    localStorage.setItem('user', JSON.stringify({
      email: response.email,
      nombre: response.nombre,
      rol: response.rol
    }));
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{
      user,
      token,
      login,
      logout,
      isAdmin: user?.rol === 'ADMIN'
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
```

---

## 6. Servicios del Frontend

### 6.1 Auth Service

```typescript
// src/services/authService.ts
import api from './api';

interface LoginResponse {
  token: string;
  email: string;
  nombre: string;
  rol: 'USER' | 'ADMIN';
}

interface RegisterData {
  nombre: string;
  email: string;
  password: string;
  direccion?: string;
  telefono?: string;
}

export const authService = {
  login: async (email: string, password: string): Promise<LoginResponse> => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },

  register: async (data: RegisterData): Promise<any> => {
    const response = await api.post('/auth/register', data);
    return response.data;
  },

  getCurrentUser: async (): Promise<any> => {
    const response = await api.get('/auth/me');
    return response.data;
  }
};
```

### 6.2 Producto Service

```typescript
// src/services/productoService.ts
import api from './api';

export interface Producto {
  id?: number;
  codigo: string;
  nombre: string;
  descripcion?: string;
  precio: number;
  categoria: string;
  imagen?: string;
}

export const productoService = {
  getAll: async (): Promise<Producto[]> => {
    const response = await api.get('/productos');
    return response.data;
  },

  getById: async (id: number): Promise<Producto> => {
    const response = await api.get(`/productos/${id}`);
    return response.data;
  },

  create: async (producto: Producto): Promise<Producto> => {
    const response = await api.post('/productos', producto);
    return response.data;
  },

  update: async (id: number, producto: Partial<Producto>): Promise<Producto> => {
    const response = await api.put(`/productos/${id}`, producto);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/productos/${id}`);
  },

  getByCategoria: async (categoria: string): Promise<Producto[]> => {
    const response = await api.get(`/productos?categoria=${categoria}`);
    return response.data;
  }
};
```

### 6.3 Usuario Service

```typescript
// src/services/usuarioService.ts
import api from './api';

export interface Usuario {
  id?: number;
  nombre: string;
  email: string;
  direccion?: string;
  telefono?: string;
  rol?: 'USER' | 'ADMIN';
}

export const usuarioService = {
  getAll: async (): Promise<Usuario[]> => {
    const response = await api.get('/usuarios');
    return response.data;
  },

  getById: async (id: number): Promise<Usuario> => {
    const response = await api.get(`/usuarios/${id}`);
    return response.data;
  },

  update: async (id: number, usuario: Partial<Usuario>): Promise<Usuario> => {
    const response = await api.put(`/usuarios/${id}`, usuario);
    return response.data;
  }
};
```

---

## 7. Manejo de Errores

### 7.1 Tipos de Errores

```typescript
// src/types/errors.ts
export interface ApiError {
  error: string;
  status: number;
  timestamp?: string;
  path?: string;
}

export class AuthenticationError extends Error {
  constructor(message: string = 'No autenticado') {
    super(message);
    this.name = 'AuthenticationError';
  }
}

export class AuthorizationError extends Error {
  constructor(message: string = 'Sin permisos') {
    super(message);
    this.name = 'AuthorizationError';
  }
}

export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ValidationError';
  }
}
```

### 7.2 Interceptor de Errores

```typescript
// src/services/api.ts
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const { status, data } = error.response || {};
    
    switch (status) {
      case 400:
        console.error('Error de validación:', data.error);
        break;
      case 401:
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
        break;
      case 403:
        console.error('Acceso denegado');
        break;
      case 404:
        console.error('Recurso no encontrado');
        break;
      case 500:
        console.error('Error del servidor');
        break;
      default:
        console.error('Error desconocido');
    }
    
    return Promise.reject(error);
  }
);
```

### 7.3 Componente de Error Boundary

```typescript
// src/components/ErrorBoundary.tsx
import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Error capturado:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-container">
          <h2>Algo salió mal</h2>
          <p>{this.state.error?.message}</p>
          <button onClick={() => window.location.reload()}>
            Recargar página
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
```

---

## 8. Diagramas de Secuencia

### 8.1 Secuencia Completa de Compra

```
┌─────┐          ┌─────────┐          ┌─────────┐          ┌─────────┐
│User │          │Frontend │          │ Backend │          │   DB    │
└──┬──┘          └────┬────┘          └────┬────┘          └────┬────┘
   │                  │                    │                    │
   │ Ver Catálogo     │                    │                    │
   ├─────────────────►│                    │                    │
   │                  │ GET /productos     │                    │
   │                  ├───────────────────►│                    │
   │                  │                    │ SELECT * FROM      │
   │                  │                    ├───────────────────►│
   │                  │                    │◄───────────────────┤
   │                  │◄───────────────────┤                    │
   │◄─────────────────┤ Mostrar productos  │                    │
   │                  │                    │                    │
   │ Agregar al Cart  │                    │                    │
   ├─────────────────►│                    │                    │
   │                  │ (Local State)      │                    │
   │◄─────────────────┤ Actualizar UI      │                    │
   │                  │                    │                    │
   │ Ir al Carrito    │                    │                    │
   ├─────────────────►│                    │                    │
   │◄─────────────────┤ Mostrar carrito    │                    │
   │                  │                    │                    │
   │ Procesar Compra  │                    │                    │
   ├─────────────────►│                    │                    │
   │                  │ Verificar Auth     │                    │
   │                  │ POST /pedidos      │                    │
   │                  ├───────────────────►│                    │
   │                  │                    │ INSERT INTO        │
   │                  │                    ├───────────────────►│
   │                  │◄───────────────────┤                    │
   │◄─────────────────┤ Confirmación       │                    │
   │                  │                    │                    │
```

---

## 9. Buenas Prácticas

### 9.1 Seguridad

- ✅ Usar HTTPS en producción
- ✅ No almacenar datos sensibles en localStorage
- ✅ Validar tokens en cada request
- ✅ Implementar rate limiting
- ✅ Sanitizar inputs del usuario
- ✅ Usar CORS correctamente configurado

### 9.2 Performance

- ✅ Implementar caché de requests
- ✅ Lazy loading de componentes
- ✅ Paginación de resultados
- ✅ Compresión de respuestas
- ✅ Minimizar llamadas a la API

### 9.3 Mantenibilidad

- ✅ Centralizar configuración de API
- ✅ Usar TypeScript para tipado
- ✅ Separar servicios por entidad
- ✅ Documentar endpoints con Swagger
- ✅ Implementar logging

### 9.4 Testing de Integración

```typescript
// Test de integración ejemplo
describe('Flujo de autenticación', () => {
  it('debería permitir login y acceso a recursos protegidos', async () => {
    // 1. Login
    const loginResponse = await authService.login(
      'admin@gamelevelup.com',
      'admin123'
    );
    expect(loginResponse.token).toBeDefined();
    
    // 2. Guardar token
    localStorage.setItem('token', loginResponse.token);
    
    // 3. Acceder a recurso protegido
    const producto = await productoService.create({
      codigo: 'TEST-001',
      nombre: 'Producto Test',
      precio: 9990,
      categoria: 'Test'
    });
    expect(producto.id).toBeDefined();
    
    // 4. Limpiar
    await productoService.delete(producto.id!);
  });
});
```

---

## Información del Documento

| Campo | Valor |
|-------|-------|
| **Versión** | 1.0.0 |
| **Autores** | Andrés Romero, Gonzalo Carvajal |
| **Curso** | Desarrollo Full Stack Python (DSY1104) |
| **Última Actualización** | Diciembre 2024 |
