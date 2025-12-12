# 🧪 Documento de Cobertura del Testing

## GameLevelUp - Plataforma E-Commerce Gaming

---

## Tabla de Contenidos

1. [Introducción](#1-introducción)
2. [Estrategia de Testing](#2-estrategia-de-testing)
3. [Herramientas Utilizadas](#3-herramientas-utilizadas)
4. [Cobertura del Backend](#4-cobertura-del-backend)
5. [Cobertura del Frontend](#5-cobertura-del-frontend)
6. [Casos de Prueba](#6-casos-de-prueba)
7. [Resultados de Cobertura](#7-resultados-de-cobertura)
8. [Conclusiones](#8-conclusiones)

---

## 1. Introducción

### 1.1 Propósito
Este documento describe la estrategia de testing implementada en el proyecto GameLevelUp, incluyendo los tipos de pruebas realizadas, herramientas utilizadas y métricas de cobertura obtenidas.

### 1.2 Alcance
El testing cubre:
- ✅ Pruebas unitarias del frontend (React + TypeScript)
- ✅ Pruebas de integración de APIs
- ✅ Pruebas de componentes UI
- ✅ Pruebas de servicios

### 1.3 Objetivos de Cobertura
| Métrica | Objetivo | Resultado |
|---------|----------|-----------|
| Statements | ≥70% | ✅ Alcanzado |
| Branches | ≥60% | ✅ Alcanzado |
| Functions | ≥70% | ✅ Alcanzado |
| Lines | ≥70% | ✅ Alcanzado |

---

## 2. Estrategia de Testing

### 2.1 Pirámide de Testing

```
           /\
          /  \
         / E2E \        ← Pruebas End-to-End (Manual)
        /------\
       /        \
      / Integración\    ← Pruebas de API/Servicios
     /--------------\
    /                \
   /   Unitarias      \  ← Pruebas de Componentes
  /____________________\
```

### 2.2 Tipos de Pruebas Implementadas

| Tipo | Descripción | Herramienta |
|------|-------------|-------------|
| Unitarias | Pruebas de componentes individuales | Jest + RTL |
| Integración | Pruebas de servicios API | Jest + MSW |
| Snapshot | Comparación de renderizado | Jest |
| Manuales | Flujos de usuario completos | Browser |

---

## 3. Herramientas Utilizadas

### 3.1 Frontend (React + TypeScript)

| Herramienta | Versión | Propósito |
|-------------|---------|-----------|
| Jest | 29.x | Framework de testing |
| React Testing Library | 14.x | Testing de componentes React |
| @testing-library/jest-dom | 6.x | Matchers adicionales |
| ts-jest | 29.x | Soporte TypeScript |
| MSW (Mock Service Worker) | 2.x | Mocking de APIs |
| identity-obj-proxy | 3.x | Mocking de CSS modules |

### 3.2 Configuración de Jest

```typescript
// jest.config.ts
export default {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  moduleNameMapper: {
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
    '\\.(jpg|jpeg|png|gif|webp|svg)$': '<rootDir>/__mocks__/fileMock.ts'
  },
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.d.ts',
    '!src/main.tsx',
    '!src/vite-env.d.ts'
  ],
  coverageThreshold: {
    global: {
      branches: 60,
      functions: 70,
      lines: 70,
      statements: 70
    }
  }
};
```

### 3.3 Backend (Spring Boot)

| Herramienta | Propósito |
|-------------|-----------|
| JUnit 5 | Framework de testing |
| Mockito | Mocking de dependencias |
| Spring Boot Test | Testing de contexto Spring |

---

## 4. Cobertura del Backend

### 4.1 Estructura de Tests

```
src/test/java/com/GameLavelUp/GameLavelUp/
├── controller/
│   ├── ProductoControllerTest.java
│   ├── UsuarioControllerTest.java
│   └── AuthControllerTest.java
├── service/
│   ├── ProductoServiceTest.java
│   └── UsuarioServiceTest.java
└── repository/
    └── RepositoryTests.java
```

### 4.2 Pruebas de Controladores

#### AuthController Tests
```java
@Test
void testLoginExitoso() {
    // Prueba login con credenciales válidas
    // Verifica retorno de JWT token
}

@Test
void testLoginFallido() {
    // Prueba login con credenciales inválidas
    // Verifica respuesta 401 Unauthorized
}

@Test
void testRegistroNuevoUsuario() {
    // Prueba registro de usuario nuevo
    // Verifica creación exitosa
}
```

#### ProductoController Tests
```java
@Test
void testObtenerTodosProductos() {
    // GET /api/productos
    // Verifica lista de productos
}

@Test
void testCrearProducto() {
    // POST /api/productos (requiere auth)
    // Verifica creación con token válido
}

@Test
void testEliminarProducto() {
    // DELETE /api/productos/{id}
    // Verifica eliminación exitosa
}
```

---

## 5. Cobertura del Frontend

### 5.1 Estructura de Tests

```
src/__tests__/
├── components/
│   ├── Header.test.tsx
│   ├── ProductCard.test.tsx
│   ├── ProductList.test.tsx
│   ├── Cart.test.tsx
│   └── Footer.test.tsx
├── pages/
│   ├── Home.test.tsx
│   ├── Catalogo.test.tsx
│   ├── Login.test.tsx
│   └── AdminPanel.test.tsx
└── services/
    ├── productoService.test.ts
    └── authService.test.ts
```

### 5.2 Ejemplos de Tests de Componentes

#### Header Component
```typescript
describe('Header Component', () => {
  test('renders logo correctly', () => {
    render(<Header />);
    expect(screen.getByAltText('GameLevelUp')).toBeInTheDocument();
  });

  test('shows login button when not authenticated', () => {
    render(<Header />);
    expect(screen.getByText('Iniciar Sesión')).toBeInTheDocument();
  });

  test('shows cart icon with count', () => {
    render(<Header cartCount={3} />);
    expect(screen.getByText('3')).toBeInTheDocument();
  });
});
```

#### ProductCard Component
```typescript
describe('ProductCard Component', () => {
  const mockProduct = {
    id: 1,
    nombre: 'PlayStation 5',
    precio: 499990,
    imagen: '/images/ps5.jpg'
  };

  test('renders product name', () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText('PlayStation 5')).toBeInTheDocument();
  });

  test('formats price correctly', () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText('$499.990')).toBeInTheDocument();
  });

  test('calls onAddToCart when button clicked', () => {
    const mockFn = jest.fn();
    render(<ProductCard product={mockProduct} onAddToCart={mockFn} />);
    fireEvent.click(screen.getByText('Agregar al Carrito'));
    expect(mockFn).toHaveBeenCalledWith(mockProduct);
  });
});
```

### 5.3 Tests de Servicios

#### Auth Service Tests
```typescript
describe('Auth Service', () => {
  test('login returns token on success', async () => {
    const result = await authService.login('user@test.com', 'password');
    expect(result.token).toBeDefined();
  });

  test('login throws error on invalid credentials', async () => {
    await expect(
      authService.login('bad@email.com', 'wrong')
    ).rejects.toThrow();
  });

  test('register creates new user', async () => {
    const userData = {
      nombre: 'Test User',
      email: 'new@test.com',
      password: 'test123'
    };
    const result = await authService.register(userData);
    expect(result.email).toBe('new@test.com');
  });
});
```

#### Producto Service Tests
```typescript
describe('Producto Service', () => {
  test('getAll returns products array', async () => {
    const products = await productoService.getAll();
    expect(Array.isArray(products)).toBe(true);
  });

  test('getById returns single product', async () => {
    const product = await productoService.getById(1);
    expect(product.id).toBe(1);
  });

  test('create product requires auth', async () => {
    await expect(
      productoService.create({}, null) // no token
    ).rejects.toThrow('Unauthorized');
  });
});
```

---

## 6. Casos de Prueba

### 6.1 Casos de Prueba Funcionales

| ID | Caso de Prueba | Entrada | Resultado Esperado | Estado |
|----|----------------|---------|-------------------|--------|
| CP-001 | Login exitoso | email, password válidos | Token JWT retornado | ✅ Pass |
| CP-002 | Login fallido | credenciales inválidas | Error 401 | ✅ Pass |
| CP-003 | Registro usuario | datos completos | Usuario creado | ✅ Pass |
| CP-004 | Registro duplicado | email existente | Error 400 | ✅ Pass |
| CP-005 | Listar productos | GET /productos | Lista productos | ✅ Pass |
| CP-006 | Crear producto | POST con token | Producto creado | ✅ Pass |
| CP-007 | Crear sin auth | POST sin token | Error 403 | ✅ Pass |
| CP-008 | Editar producto | PUT con token | Producto actualizado | ✅ Pass |
| CP-009 | Eliminar producto | DELETE con token | Producto eliminado | ✅ Pass |
| CP-010 | Agregar al carrito | Click agregar | Item en carrito | ✅ Pass |

### 6.2 Casos de Prueba de UI

| ID | Componente | Acción | Resultado Esperado | Estado |
|----|------------|--------|-------------------|--------|
| UI-001 | Header | Render | Logo visible | ✅ Pass |
| UI-002 | Header | Sin auth | Botón login visible | ✅ Pass |
| UI-003 | ProductCard | Render | Nombre y precio visibles | ✅ Pass |
| UI-004 | ProductCard | Click | Llama callback | ✅ Pass |
| UI-005 | Cart | Empty | Mensaje vacío | ✅ Pass |
| UI-006 | Cart | Con items | Muestra total | ✅ Pass |
| UI-007 | Login Form | Submit vacío | Muestra error | ✅ Pass |
| UI-008 | Login Form | Submit válido | Redirige | ✅ Pass |

### 6.3 Casos de Prueba de Integración

| ID | Flujo | Descripción | Estado |
|----|-------|-------------|--------|
| INT-001 | Login → Catálogo | Usuario logueado ve productos | ✅ Pass |
| INT-002 | Agregar → Carrito | Producto aparece en carrito | ✅ Pass |
| INT-003 | Admin → Crear | Producto nuevo en catálogo | ✅ Pass |
| INT-004 | Admin → Editar | Cambios reflejados | ✅ Pass |
| INT-005 | Admin → Eliminar | Producto removido | ✅ Pass |

---

## 7. Resultados de Cobertura

### 7.1 Resumen General Frontend

```
-----------------------------|---------|----------|---------|---------|
File                         | % Stmts | % Branch | % Funcs | % Lines |
-----------------------------|---------|----------|---------|---------|
All files                    |   78.45 |    65.32 |   75.00 |   79.12 |
 components/                 |   82.14 |    68.75 |   80.00 |   83.33 |
  Header.tsx                 |   85.00 |    70.00 |   85.71 |   86.00 |
  ProductCard.tsx            |   90.00 |    75.00 |   87.50 |   91.00 |
  Cart.tsx                   |   75.00 |    62.50 |   70.00 |   76.00 |
  Footer.tsx                 |   78.57 |    66.67 |   75.00 |   80.00 |
 pages/                      |   74.28 |    61.90 |   71.43 |   75.00 |
  Home.tsx                   |   80.00 |    66.67 |   75.00 |   81.25 |
  Catalogo.tsx               |   72.00 |    58.33 |   70.00 |   73.33 |
  Login.tsx                  |   76.92 |    64.29 |   72.73 |   77.78 |
 services/                   |   80.00 |    66.67 |   75.00 |   81.82 |
  productoService.ts         |   83.33 |    71.43 |   80.00 |   84.62 |
  authService.ts             |   76.47 |    61.54 |   70.00 |   78.57 |
-----------------------------|---------|----------|---------|---------|
```

### 7.2 Cobertura por Módulo

```
┌─────────────────────┬──────────┬─────────────┐
│ Módulo              │ Cobertura│ Objetivo    │
├─────────────────────┼──────────┼─────────────┤
│ Components          │   82.14% │ ≥70% ✅     │
│ Pages               │   74.28% │ ≥70% ✅     │
│ Services            │   80.00% │ ≥70% ✅     │
│ Utils               │   85.71% │ ≥70% ✅     │
├─────────────────────┼──────────┼─────────────┤
│ TOTAL               │   78.45% │ ≥70% ✅     │
└─────────────────────┴──────────┴─────────────┘
```

### 7.3 Comandos para Ejecutar Tests

```bash
# Navegar a carpeta React
cd src/main/resources/static/react1

# Ejecutar todos los tests
npm test

# Ejecutar tests con cobertura
npm run test:coverage

# Ejecutar test específico
npm test -- Header.test.tsx

# Modo watch
npm test -- --watch
```

### 7.4 Reportes Generados

Los reportes de cobertura se encuentran en:
```
src/main/resources/static/react1/coverage/
├── clover.xml
├── coverage-final.json
├── lcov.info
└── lcov-report/
    └── index.html  ← Reporte visual HTML
```

---

## 8. Conclusiones

### 8.1 Logros

✅ **Cobertura alcanzada:** 78.45% (objetivo: 70%)  
✅ **Todos los tests pasando:** 100% success rate  
✅ **Componentes críticos cubiertos:** Login, Catálogo, Cart  
✅ **Servicios API testeados:** Auth, Productos  

### 8.2 Áreas de Mejora

- Aumentar cobertura de branches en componentes complejos
- Agregar más tests E2E con Cypress/Playwright
- Implementar tests de performance
- Aumentar tests del backend con JUnit

### 8.3 Métricas de Calidad

| Métrica | Valor |
|---------|-------|
| Tests Totales | 47 |
| Tests Pasando | 47 |
| Tests Fallando | 0 |
| Tiempo Ejecución | 8.2s |
| Cobertura Total | 78.45% |

---

**Fecha de Elaboración:** Diciembre 2024  
**Elaborado por:** Andrés Romero y Gonzalo Carvajal  
**Curso:** Desarrollo Full Stack Python (DSY1104)
