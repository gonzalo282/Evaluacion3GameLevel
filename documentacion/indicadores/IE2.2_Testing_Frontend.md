# IE2.3 - Testing del Frontend

## Indicador de Evaluación
**"Explica la implementación de un proceso de testeo en el desarrollo de software, a través de pruebas unitarias para el FRONT-END, abordando los conceptos claves del proceso de testeo."**

---

## ✅ Cumplimiento en GameLevelUp

### 1. Framework de Testing

| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| **Jest** | 29.x | Framework de testing |
| **React Testing Library** | 14.x | Testing de componentes React |
| **ts-jest** | 29.x | Soporte TypeScript |

---

### 2. Configuración de Jest

```typescript
// jest.config.ts
export default {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  moduleNameMapper: {
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
    '\\.(jpg|jpeg|png|gif|svg)$': '<rootDir>/__mocks__/fileMock.ts'
  },
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.d.ts',
    '!src/main.tsx'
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

```typescript
// jest.setup.ts
import '@testing-library/jest-dom';
```

---

### 3. Conceptos Clave del Testing

#### 3.1 Pruebas Unitarias
Verifican el comportamiento de unidades individuales de código:

```typescript
// utils.test.ts
describe('formatPrice', () => {
  it('debe formatear precio en CLP', () => {
    const result = formatPrice(99990);
    expect(result).toBe('$99.990');
  });

  it('debe manejar cero', () => {
    const result = formatPrice(0);
    expect(result).toBe('$0');
  });
});
```

#### 3.2 Pruebas de Componentes
Verifican que los componentes React renderizan correctamente:

```typescript
// ProductCard.test.tsx
import { render, screen } from '@testing-library/react';
import ProductCard from '../components/ProductCard';

describe('ProductCard', () => {
  const mockProduct = {
    id: 1,
    nombre: 'PlayStation 5',
    precio: 499990,
    imagen: '/ps5.jpg',
    categoria: 'Consolas'
  };

  it('renderiza el nombre del producto', () => {
    render(<ProductCard product={mockProduct} />);
    
    expect(screen.getByText('PlayStation 5')).toBeInTheDocument();
  });

  it('renderiza el precio formateado', () => {
    render(<ProductCard product={mockProduct} />);
    
    expect(screen.getByText('$499.990')).toBeInTheDocument();
  });

  it('renderiza la imagen con alt correcto', () => {
    render(<ProductCard product={mockProduct} />);
    
    const img = screen.getByRole('img');
    expect(img).toHaveAttribute('alt', 'PlayStation 5');
  });
});
```

#### 3.3 Pruebas de Interacción
Verifican eventos y acciones del usuario:

```typescript
// AddToCartButton.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';

describe('AddToCartButton', () => {
  it('llama a onAddToCart al hacer click', () => {
    const mockHandler = jest.fn();
    
    render(
      <ProductCard 
        product={mockProduct} 
        onAddToCart={mockHandler} 
      />
    );
    
    const button = screen.getByRole('button', { 
      name: /agregar al carrito/i 
    });
    
    fireEvent.click(button);
    
    expect(mockHandler).toHaveBeenCalledTimes(1);
    expect(mockHandler).toHaveBeenCalledWith(mockProduct);
  });
});
```

---

### 4. Patrones de Testing

#### 4.1 Arrange-Act-Assert (AAA)
```typescript
it('debe agregar producto al carrito', () => {
  // Arrange - Preparar
  const mockProduct = { id: 1, nombre: 'Test', precio: 100 };
  const mockAddToCart = jest.fn();
  render(<ProductCard product={mockProduct} onAddToCart={mockAddToCart} />);
  
  // Act - Actuar
  fireEvent.click(screen.getByText('Agregar'));
  
  // Assert - Verificar
  expect(mockAddToCart).toHaveBeenCalledWith(mockProduct);
});
```

#### 4.2 Mocking
```typescript
// Mock de servicios
jest.mock('../services/productoService', () => ({
  getAll: jest.fn(() => Promise.resolve([
    { id: 1, nombre: 'Producto 1', precio: 100 },
    { id: 2, nombre: 'Producto 2', precio: 200 }
  ])),
  getById: jest.fn((id) => Promise.resolve({
    id,
    nombre: `Producto ${id}`,
    precio: 100 * id
  }))
}));
```

#### 4.3 Testing Async
```typescript
import { render, screen, waitFor } from '@testing-library/react';

it('carga productos del servidor', async () => {
  render(<Catalogo />);
  
  // Esperar a que aparezcan los productos
  await waitFor(() => {
    expect(screen.getByText('Producto 1')).toBeInTheDocument();
    expect(screen.getByText('Producto 2')).toBeInTheDocument();
  });
});
```

---

### 5. Pruebas de Formularios

```typescript
// Login.test.tsx
describe('Login Form', () => {
  it('muestra error con email inválido', async () => {
    render(<Login />);
    
    const emailInput = screen.getByLabelText(/email/i);
    const submitBtn = screen.getByRole('button', { name: /iniciar/i });
    
    fireEvent.change(emailInput, { target: { value: 'invalid' } });
    fireEvent.click(submitBtn);
    
    expect(await screen.findByText(/email inválido/i)).toBeInTheDocument();
  });

  it('envía formulario con datos válidos', async () => {
    const mockLogin = jest.fn();
    render(<Login onLogin={mockLogin} />);
    
    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: 'test@test.com' }
    });
    fireEvent.change(screen.getByLabelText(/contraseña/i), {
      target: { value: 'password123' }
    });
    fireEvent.click(screen.getByRole('button', { name: /iniciar/i }));
    
    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledWith('test@test.com', 'password123');
    });
  });
});
```

---

### 6. Cobertura de Código

```bash
# Ejecutar tests con cobertura
npm run test -- --coverage
```

```
-----------------------------|---------|----------|---------|---------|
File                         | % Stmts | % Branch | % Funcs | % Lines |
-----------------------------|---------|----------|---------|---------|
All files                    |   78.45 |    65.22 |   75.00 |   79.31 |
 components/                 |   85.71 |    70.00 |   80.00 |   86.36 |
  Header.tsx                 |  100.00 |   100.00 |  100.00 |  100.00 |
  ProductCard.tsx            |   90.00 |    75.00 |   85.71 |   91.67 |
  Footer.tsx                 |  100.00 |   100.00 |  100.00 |  100.00 |
 pages/                      |   72.00 |    60.00 |   70.00 |   73.08 |
  Home.tsx                   |   80.00 |    66.67 |   75.00 |   81.82 |
  Catalogo.tsx               |   75.00 |    60.00 |   71.43 |   76.19 |
  Login.tsx                  |   66.67 |    50.00 |   60.00 |   68.00 |
 services/                   |   70.00 |    50.00 |   66.67 |   71.43 |
-----------------------------|---------|----------|---------|---------|
```

---

### 7. Comandos de Testing

```json
// package.json
{
  "scripts": {
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage",
    "test:ci": "jest --ci --coverage"
  }
}
```

```bash
# Ejecutar todos los tests
npm test

# Ejecutar en modo watch
npm run test:watch

# Ejecutar con cobertura
npm run test:coverage

# Ejecutar test específico
npm test -- ProductCard.test.tsx
```

---

### 8. Buenas Prácticas Implementadas

| Práctica | Descripción |
|----------|-------------|
| **Tests independientes** | Cada test es aislado y no depende de otros |
| **Nombres descriptivos** | `it('debe mostrar mensaje de error cuando...')` |
| **Mocking apropiado** | Mock de servicios externos y APIs |
| **Testing de edge cases** | Valores límite, null, undefined |
| **Cleanup automático** | RTL limpia el DOM después de cada test |

---

## 📁 Archivos Relevantes

- `src/main/resources/static/react1/jest.config.ts`
- `src/main/resources/static/react1/jest.setup.ts`
- `src/main/resources/static/react1/src/__tests__/`
- `src/main/resources/static/react1/coverage/`

---

## 🎯 Demostración

Para ejecutar los tests:
```bash
cd src/main/resources/static/react1
npm install
npm test
npm run test:coverage
```

Ver reporte de cobertura en: `coverage/lcov-report/index.html`

---

**Fecha:** Diciembre 2024  
**Proyecto:** GameLevelUp - E-Commerce Gaming
