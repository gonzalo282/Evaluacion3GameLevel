# IE3.2 - Integración Frontend-Backend REST CRUD

## Indicador de Evaluación
**"Desarrolla la integración entre la aplicación WEB del FRONT-END y del BACK-END que cumpla con la arquitectura REST (GET, POST, PUT, DELETE) en formato JSON con operaciones CRUD (Create, Read, Update, Delete)."**

---

## ✅ Cumplimiento en GameLevelUp

### 1. Arquitectura REST Completa

| Operación CRUD | Método HTTP | Endpoint | Descripción |
|----------------|-------------|----------|-------------|
| **Create** | POST | `/api/productos` | Crear nuevo producto |
| **Read** | GET | `/api/productos` | Listar todos |
| **Read** | GET | `/api/productos/{id}` | Obtener uno |
| **Update** | PUT | `/api/productos/{id}` | Actualizar |
| **Delete** | DELETE | `/api/productos/{id}` | Eliminar |

---

### 2. Endpoints REST Disponibles

#### Productos
```
GET    /api/productos              → Listar todos los productos
GET    /api/productos/{id}         → Obtener producto por ID
POST   /api/productos              → Crear nuevo producto
PUT    /api/productos/{id}         → Actualizar producto
DELETE /api/productos/{id}         → Eliminar producto
GET    /api/productos/categoria/{cat} → Filtrar por categoría
```

#### Usuarios
```
GET    /api/usuarios               → Listar usuarios (ADMIN)
GET    /api/usuarios/{id}          → Obtener usuario
POST   /api/usuarios               → Registrar usuario
PUT    /api/usuarios/{id}          → Actualizar usuario
DELETE /api/usuarios/{id}          → Eliminar usuario (ADMIN)
```

#### Autenticación
```
POST   /api/auth/login             → Iniciar sesión
POST   /api/auth/registro          → Registrar nuevo usuario
GET    /api/auth/perfil            → Obtener perfil actual
POST   /api/auth/logout            → Cerrar sesión
```

---

### 3. Servicio Frontend (Axios)

```typescript
// services/productoService.ts
import axios from 'axios';

const API_URL = 'http://localhost:8081/api';

// Configuración con interceptor para JWT
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Interceptor para agregar token JWT
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const productoService = {
  // READ - Obtener todos
  getAll: async () => {
    const response = await api.get('/productos');
    return response.data;
  },

  // READ - Obtener por ID
  getById: async (id: number) => {
    const response = await api.get(`/productos/${id}`);
    return response.data;
  },

  // READ - Filtrar por categoría
  getByCategoria: async (categoria: string) => {
    const response = await api.get(`/productos/categoria/${categoria}`);
    return response.data;
  },

  // CREATE - Crear nuevo
  create: async (producto: ProductoDTO) => {
    const response = await api.post('/productos', producto);
    return response.data;
  },

  // UPDATE - Actualizar
  update: async (id: number, producto: ProductoDTO) => {
    const response = await api.put(`/productos/${id}`, producto);
    return response.data;
  },

  // DELETE - Eliminar
  delete: async (id: number) => {
    await api.delete(`/productos/${id}`);
  }
};
```

---

### 4. Formato JSON

#### Request - Crear Producto (POST)
```json
{
  "nombre": "PlayStation 5",
  "descripcion": "Consola de última generación",
  "precio": 499990,
  "stock": 50,
  "imagen": "/images/ps5.jpg",
  "categoria": "Consolas"
}
```

#### Response - Producto Creado
```json
{
  "id": 1,
  "nombre": "PlayStation 5",
  "descripcion": "Consola de última generación",
  "precio": 499990,
  "stock": 50,
  "imagen": "/images/ps5.jpg",
  "categoria": "Consolas",
  "fechaCreacion": "2024-12-15T10:30:00"
}
```

#### Response - Lista de Productos
```json
[
  {
    "id": 1,
    "nombre": "PlayStation 5",
    "precio": 499990,
    "categoria": "Consolas"
  },
  {
    "id": 2,
    "nombre": "Xbox Series X",
    "precio": 469990,
    "categoria": "Consolas"
  }
]
```

---

### 5. Componente React con CRUD

```tsx
// pages/AdminProductos.tsx
import { useState, useEffect } from 'react';
import { productoService } from '../services/productoService';

const AdminProductos = () => {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // READ - Cargar productos
  useEffect(() => {
    cargarProductos();
  }, []);

  const cargarProductos = async () => {
    try {
      setLoading(true);
      const data = await productoService.getAll();
      setProductos(data);
    } catch (err) {
      setError('Error al cargar productos');
    } finally {
      setLoading(false);
    }
  };

  // CREATE - Crear producto
  const handleCrear = async (nuevoProducto: ProductoDTO) => {
    try {
      const creado = await productoService.create(nuevoProducto);
      setProductos([...productos, creado]);
      toast.success('Producto creado exitosamente');
    } catch (err) {
      toast.error('Error al crear producto');
    }
  };

  // UPDATE - Actualizar producto
  const handleActualizar = async (id: number, producto: ProductoDTO) => {
    try {
      const actualizado = await productoService.update(id, producto);
      setProductos(productos.map(p => 
        p.id === id ? actualizado : p
      ));
      toast.success('Producto actualizado');
    } catch (err) {
      toast.error('Error al actualizar');
    }
  };

  // DELETE - Eliminar producto
  const handleEliminar = async (id: number) => {
    if (!confirm('¿Eliminar este producto?')) return;
    
    try {
      await productoService.delete(id);
      setProductos(productos.filter(p => p.id !== id));
      toast.success('Producto eliminado');
    } catch (err) {
      toast.error('Error al eliminar');
    }
  };

  return (
    <div className="admin-productos">
      <h1>Gestión de Productos</h1>
      
      <FormProducto onSubmit={handleCrear} />
      
      {loading && <Spinner />}
      
      {error && <Alert type="error">{error}</Alert>}
      
      <TablaProductos 
        productos={productos}
        onEditar={handleActualizar}
        onEliminar={handleEliminar}
      />
    </div>
  );
};
```

---

### 6. Backend Controller

```java
@RestController
@RequestMapping("/api/productos")
@CrossOrigin(origins = "http://localhost:5173")
public class ProductoController {

    @Autowired
    private ProductoService productoService;

    // READ - GET all
    @GetMapping
    public ResponseEntity<List<Producto>> listarTodos() {
        List<Producto> productos = productoService.listarTodos();
        return ResponseEntity.ok()
            .header("Content-Type", "application/json")
            .body(productos);
    }

    // READ - GET by ID
    @GetMapping("/{id}")
    public ResponseEntity<Producto> obtenerPorId(@PathVariable Long id) {
        return productoService.obtenerPorId(id)
            .map(producto -> ResponseEntity.ok()
                .header("Content-Type", "application/json")
                .body(producto))
            .orElse(ResponseEntity.notFound().build());
    }

    // CREATE - POST
    @PostMapping
    public ResponseEntity<Producto> crear(@RequestBody Producto producto) {
        Producto nuevo = productoService.crear(producto);
        return ResponseEntity
            .status(HttpStatus.CREATED)
            .header("Content-Type", "application/json")
            .body(nuevo);
    }

    // UPDATE - PUT
    @PutMapping("/{id}")
    public ResponseEntity<Producto> actualizar(
            @PathVariable Long id,
            @RequestBody Producto producto) {
        try {
            Producto actualizado = productoService.actualizar(id, producto);
            return ResponseEntity.ok()
                .header("Content-Type", "application/json")
                .body(actualizado);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // DELETE - DELETE
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        productoService.eliminar(id);
        return ResponseEntity.noContent().build();
    }
}
```

---

### 7. Códigos de Estado HTTP

| Código | Significado | Uso en API |
|--------|-------------|------------|
| **200** | OK | GET exitoso, PUT exitoso |
| **201** | Created | POST exitoso |
| **204** | No Content | DELETE exitoso |
| **400** | Bad Request | Datos inválidos |
| **401** | Unauthorized | No autenticado |
| **403** | Forbidden | Sin permisos |
| **404** | Not Found | Recurso no existe |
| **500** | Server Error | Error interno |

---

### 8. Manejo de Errores

```typescript
// Servicio con manejo de errores
export const productoService = {
  getAll: async () => {
    try {
      const response = await api.get('/productos');
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 401) {
          throw new Error('No autorizado. Inicie sesión.');
        }
        if (error.response?.status === 403) {
          throw new Error('No tiene permisos para esta acción.');
        }
        if (error.response?.status === 404) {
          throw new Error('Recurso no encontrado.');
        }
      }
      throw new Error('Error de conexión con el servidor.');
    }
  }
};
```

```java
// Backend - Exception Handler
@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(EntityNotFoundException.class)
    public ResponseEntity<ErrorResponse> handleNotFound(EntityNotFoundException e) {
        ErrorResponse error = new ErrorResponse(
            HttpStatus.NOT_FOUND.value(),
            "Recurso no encontrado",
            e.getMessage()
        );
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErrorResponse> handleValidation(MethodArgumentNotValidException e) {
        ErrorResponse error = new ErrorResponse(
            HttpStatus.BAD_REQUEST.value(),
            "Error de validación",
            e.getBindingResult().getAllErrors()
        );
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
    }
}
```

---

### 9. Swagger/OpenAPI

```java
@Configuration
public class SwaggerConfig {
    @Bean
    public OpenAPI customOpenAPI() {
        return new OpenAPI()
            .info(new Info()
                .title("GameLevelUp API")
                .version("1.0")
                .description("API REST para e-commerce de gaming"));
    }
}
```

**Acceso:** http://localhost:8081/swagger-ui.html

---

## 📁 Archivos Relevantes

### Frontend
- `src/main/resources/static/react1/src/services/productoService.ts`
- `src/main/resources/static/react1/src/services/usuarioService.ts`
- `src/main/resources/static/react1/src/services/authService.ts`

### Backend
- `src/main/java/com/GameLavelUp/GameLavelUp/controller/ProductoController.java`
- `src/main/java/com/GameLavelUp/GameLavelUp/controller/UsuarioController.java`
- `src/main/java/com/GameLavelUp/GameLavelUp/controller/AuthController.java`

---

## 🎯 Prueba de Endpoints

```bash
# GET - Listar productos
curl http://localhost:8081/api/productos

# GET - Obtener producto
curl http://localhost:8081/api/productos/1

# POST - Crear producto
curl -X POST http://localhost:8081/api/productos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{"nombre":"Test","precio":1000,"stock":10}'

# PUT - Actualizar producto
curl -X PUT http://localhost:8081/api/productos/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{"nombre":"Test Updated","precio":1500}'

# DELETE - Eliminar producto
curl -X DELETE http://localhost:8081/api/productos/1 \
  -H "Authorization: Bearer {token}"
```

---

**Fecha:** Diciembre 2024  
**Proyecto:** GameLevelUp - E-Commerce Gaming
