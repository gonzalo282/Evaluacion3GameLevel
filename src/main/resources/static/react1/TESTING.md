# 🧪 Pruebas con Jest - Level-Up Gamer

Este proyecto contiene **20 pruebas completas** con Jest para el proyecto React.

## 📦 Configuración

### Dependencias Instaladas

```bash
npm install --save-dev jest @testing-library/react @testing-library/jest-dom @testing-library/user-event jest-environment-jsdom @types/jest ts-jest ts-node identity-obj-proxy @types/node
```

### Archivos de Configuración

- `jest.config.ts` - Configuración principal de Jest
- `jest.setup.ts` - Configuración inicial (polyfills, imports)
- `tsconfig.test.json` - Configuración TypeScript para pruebas
- `__mocks__/fileMock.ts` - Mock para archivos estáticos

## 🧪 Pruebas Implementadas

### Pruebas de Componentes (10 pruebas)

**Archivo:** `src/__tests__/components.test.tsx`

1. ✅ **ProductCard renderiza el nombre del producto**
   - Verifica que el componente muestra correctamente el nombre

2. ✅ **ProductCard formatea el precio correctamente**
   - Valida el formato chileno de precios ($450.000)

3. ✅ **ProductCard llama a onAddToCart al hacer click**
   - Prueba la funcionalidad del botón "Agregar"

4. ✅ **ProductCard muestra la descripción**
   - Verifica que se muestra la descripción cuando se proporciona

5. ✅ **Navbar renderiza todos los enlaces**
   - Confirma que todos los links de navegación están presentes

6. ✅ **Navbar muestra el contador del carrito**
   - Valida que el badge del carrito muestra el número correcto

7. ✅ **Perfil muestra el título**
   - Verifica el título de la página de perfil

8. ✅ **Perfil muestra el nombre del usuario**
   - Confirma que se muestra el nombre completo

9. ✅ **Perfil muestra el email**
   - Valida la visualización del email

10. ✅ **Perfil muestra información de contacto completa**
    - Verifica teléfono y dirección

### Pruebas de Utilidades (10 pruebas)

**Archivo:** `src/__tests__/utilities.test.ts`

1. ✅ **Formateo de precios chilenos**
   - Prueba la función de formateo de moneda

2. ✅ **Validación de códigos de producto**
   - Verifica que los códigos sean alfanuméricos

3. ✅ **Validación de email**
   - Prueba el formato correcto de emails

4. ✅ **Cálculo de total del carrito**
   - Calcula el total de productos con cantidades

5. ✅ **Aplicar descuento porcentual**
   - Prueba el cálculo de descuentos

6. ✅ **Verificar disponibilidad de stock**
   - Valida que hay suficiente stock

7. ✅ **Filtrar productos por categoría**
   - Prueba el filtrado de arrays

8. ✅ **Buscar productos por nombre**
   - Verifica la funcionalidad de búsqueda

9. ✅ **Ordenar productos por precio**
   - Prueba el ordenamiento ascendente

10. ✅ **Validar formato de teléfono chileno**
    - Verifica el formato +56 9 XXXXXXXX

## 🚀 Comandos Disponibles

```bash
# Ejecutar todas las pruebas
npm test

# Ejecutar pruebas en modo watch
npm run test:watch

# Generar reporte de cobertura
npm run test:coverage
```

## 📊 Resultados

```
Test Suites: 2 passed, 2 total
Tests:       20 passed, 20 total
Snapshots:   0 total
Time:        ~11s
```

## 📁 Estructura de Pruebas

```
react1/
├── src/
│   ├── __tests__/
│   │   ├── components.test.tsx  (10 pruebas de componentes)
│   │   └── utilities.test.ts    (10 pruebas de utilidades)
│   ├── components/
│   ├── pages/
│   └── ...
├── jest.config.ts
├── jest.setup.ts
├── tsconfig.test.json
└── __mocks__/
    └── fileMock.ts
```

## 🎯 Cobertura de Código

Las pruebas cubren:
- ✅ Componentes React (ProductCard, Navbar, Perfil)
- ✅ Funciones de utilidad
- ✅ Validaciones de formularios
- ✅ Formateo de datos
- ✅ Lógica de negocio (carrito, precios, stock)

## 🔧 Configuración Técnica

- **Framework de pruebas:** Jest
- **Librería de testing:** React Testing Library
- **Entorno:** jsdom
- **Transpilador:** ts-jest
- **Soporte:** TypeScript, React 19, React Router DOM

## 📝 Notas

- Se agregaron los imports de React necesarios en componentes para compatibilidad con Jest
- Se configuró polyfill para TextEncoder/TextDecoder para react-router-dom
- Se utilizó tsconfig.test.json separado para mejor compatibilidad con TypeScript
- Todas las pruebas pasan exitosamente ✅
