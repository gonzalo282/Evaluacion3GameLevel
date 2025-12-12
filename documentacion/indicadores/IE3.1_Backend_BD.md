# IE3.1 - Backend con Conexión a Base de Datos

## Indicador de Evaluación
**"Desarrolla el BACK-END de una aplicación WEB con conexión a la BASE DE DATOS, empleando Framework del lenguaje de programación JAVA con Spring Boot."**

---

## ✅ Cumplimiento en GameLevelUp

### 1. Stack Tecnológico

| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| **Spring Boot** | 3.5.7 | Framework principal |
| **Java** | 22 | Lenguaje de programación |
| **MySQL** | 8.0 | Base de datos relacional |
| **Spring Data JPA** | 3.5.7 | ORM y acceso a datos |
| **Hibernate** | 6.x | Implementación JPA |
| **HikariCP** | 5.x | Pool de conexiones |

---

### 2. Configuración de Base de Datos

```properties
# application.properties
spring.application.name=GameLavelUp

# Configuración MySQL
spring.datasource.url=jdbc:mysql://127.0.0.1:3306/GAMELEVEL?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=root
spring.datasource.password=Inacap1.

# Configuración JPA/Hibernate
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQL8Dialect

# Pool de conexiones HikariCP
spring.datasource.hikari.maximum-pool-size=10
spring.datasource.hikari.minimum-idle=5
spring.datasource.hikari.connection-timeout=30000
```

---

### 3. Dependencias Maven

```xml
<!-- pom.xml -->
<dependencies>
    <!-- Spring Boot Starter Web -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-web</artifactId>
    </dependency>
    
    <!-- Spring Data JPA -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-data-jpa</artifactId>
    </dependency>
    
    <!-- MySQL Connector -->
    <dependency>
        <groupId>com.mysql</groupId>
        <artifactId>mysql-connector-j</artifactId>
        <scope>runtime</scope>
    </dependency>
    
    <!-- Lombok -->
    <dependency>
        <groupId>org.projectlombok</groupId>
        <artifactId>lombok</artifactId>
        <optional>true</optional>
    </dependency>
</dependencies>
```

---

### 4. Modelo de Datos (Entidades)

#### Producto
```java
package com.GameLavelUp.GameLavelUp.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "productos")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Producto {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false, length = 100)
    private String nombre;
    
    @Column(length = 500)
    private String descripcion;
    
    @Column(nullable = false)
    private Double precio;
    
    @Column(nullable = false)
    private Integer stock;
    
    @Column(length = 255)
    private String imagen;
    
    @Column(length = 50)
    private String categoria;
    
    @Column(name = "fecha_creacion")
    private java.time.LocalDateTime fechaCreacion;
    
    @PrePersist
    protected void onCreate() {
        fechaCreacion = java.time.LocalDateTime.now();
    }
}
```

#### Usuario
```java
package com.GameLavelUp.GameLavelUp.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "usuarios")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Usuario {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false, unique = true)
    private String email;
    
    @Column(nullable = false)
    private String password;
    
    @Column(nullable = false)
    private String nombre;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Role role = Role.USER;
    
    private Boolean activo = true;
}
```

---

### 5. Repositorios (Spring Data JPA)

```java
package com.GameLavelUp.GameLavelUp.repository;

import com.GameLavelUp.GameLavelUp.model.Producto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ProductoRepository extends JpaRepository<Producto, Long> {
    
    // Query methods automáticos
    List<Producto> findByCategoria(String categoria);
    
    List<Producto> findByNombreContainingIgnoreCase(String nombre);
    
    List<Producto> findByStockGreaterThan(Integer stock);
    
    // Query personalizada
    @Query("SELECT p FROM Producto p WHERE p.precio BETWEEN :min AND :max")
    List<Producto> findByPriceRange(Double min, Double max);
    
    // Query nativa
    @Query(value = "SELECT * FROM productos ORDER BY fecha_creacion DESC LIMIT :limit", 
           nativeQuery = true)
    List<Producto> findRecentProducts(int limit);
}
```

```java
package com.GameLavelUp.GameLavelUp.repository;

import com.GameLavelUp.GameLavelUp.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface UsuarioRepository extends JpaRepository<Usuario, Long> {
    
    Optional<Usuario> findByEmail(String email);
    
    Boolean existsByEmail(String email);
    
    List<Usuario> findByRole(Role role);
    
    List<Usuario> findByActivoTrue();
}
```

---

### 6. Servicios (Lógica de Negocio)

```java
package com.GameLavelUp.GameLavelUp.service;

import com.GameLavelUp.GameLavelUp.model.Producto;
import com.GameLavelUp.GameLavelUp.repository.ProductoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class ProductoService {
    
    @Autowired
    private ProductoRepository productoRepository;
    
    // CREATE
    public Producto crear(Producto producto) {
        return productoRepository.save(producto);
    }
    
    // READ
    public List<Producto> listarTodos() {
        return productoRepository.findAll();
    }
    
    public Optional<Producto> obtenerPorId(Long id) {
        return productoRepository.findById(id);
    }
    
    public List<Producto> buscarPorCategoria(String categoria) {
        return productoRepository.findByCategoria(categoria);
    }
    
    // UPDATE
    public Producto actualizar(Long id, Producto producto) {
        return productoRepository.findById(id)
            .map(p -> {
                p.setNombre(producto.getNombre());
                p.setDescripcion(producto.getDescripcion());
                p.setPrecio(producto.getPrecio());
                p.setStock(producto.getStock());
                p.setImagen(producto.getImagen());
                p.setCategoria(producto.getCategoria());
                return productoRepository.save(p);
            })
            .orElseThrow(() -> new RuntimeException("Producto no encontrado"));
    }
    
    // DELETE
    public void eliminar(Long id) {
        productoRepository.deleteById(id);
    }
    
    // Métodos de negocio
    @Transactional
    public boolean reducirStock(Long id, int cantidad) {
        Producto producto = productoRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Producto no encontrado"));
        
        if (producto.getStock() >= cantidad) {
            producto.setStock(producto.getStock() - cantidad);
            productoRepository.save(producto);
            return true;
        }
        return false;
    }
}
```

---

### 7. Controladores REST

```java
package com.GameLavelUp.GameLavelUp.controller;

import com.GameLavelUp.GameLavelUp.model.Producto;
import com.GameLavelUp.GameLavelUp.service.ProductoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/productos")
@CrossOrigin(origins = "http://localhost:5173")
public class ProductoController {
    
    @Autowired
    private ProductoService productoService;
    
    @GetMapping
    public ResponseEntity<List<Producto>> listarTodos() {
        return ResponseEntity.ok(productoService.listarTodos());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Producto> obtenerPorId(@PathVariable Long id) {
        return productoService.obtenerPorId(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }
    
    @PostMapping
    public ResponseEntity<Producto> crear(@RequestBody Producto producto) {
        Producto nuevo = productoService.crear(producto);
        return ResponseEntity.status(HttpStatus.CREATED).body(nuevo);
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Producto> actualizar(
            @PathVariable Long id, 
            @RequestBody Producto producto) {
        try {
            return ResponseEntity.ok(productoService.actualizar(id, producto));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        productoService.eliminar(id);
        return ResponseEntity.noContent().build();
    }
}
```

---

### 8. Esquema de Base de Datos

```sql
-- Tabla Productos
CREATE TABLE productos (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(100) NOT NULL,
    descripcion VARCHAR(500),
    precio DOUBLE NOT NULL,
    stock INT NOT NULL DEFAULT 0,
    imagen VARCHAR(255),
    categoria VARCHAR(50),
    fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Tabla Usuarios
CREATE TABLE usuarios (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    role ENUM('USER', 'ADMIN') DEFAULT 'USER',
    activo BOOLEAN DEFAULT TRUE
);

-- Índices
CREATE INDEX idx_productos_categoria ON productos(categoria);
CREATE INDEX idx_usuarios_email ON usuarios(email);
```

---

### 9. Arquitectura de Capas

```
┌─────────────────────────────────────────────────────────────┐
│                    CLIENTE (React)                          │
│                  http://localhost:5173                       │
└────────────────────────┬────────────────────────────────────┘
                         │ HTTP/REST
┌────────────────────────▼────────────────────────────────────┐
│                   SPRING BOOT                               │
│                 http://localhost:8081                        │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              Controller Layer (@RestController)       │   │
│  │  ProductoController, UsuarioController, AuthController│   │
│  └──────────────────────────┬───────────────────────────┘   │
│  ┌──────────────────────────▼───────────────────────────┐   │
│  │                Service Layer (@Service)               │   │
│  │     ProductoService, UsuarioService, AuthService      │   │
│  └──────────────────────────┬───────────────────────────┘   │
│  ┌──────────────────────────▼───────────────────────────┐   │
│  │              Repository Layer (@Repository)           │   │
│  │   ProductoRepository, UsuarioRepository               │   │
│  │            (Spring Data JPA)                          │   │
│  └──────────────────────────┬───────────────────────────┘   │
└─────────────────────────────┼───────────────────────────────┘
                              │ JDBC/Hibernate
┌─────────────────────────────▼───────────────────────────────┐
│                     MySQL 8.0                               │
│                Database: GAMELEVEL                          │
│              Host: 127.0.0.1:3306                           │
└─────────────────────────────────────────────────────────────┘
```

---

## 📁 Archivos Relevantes

- `pom.xml` - Dependencias Maven
- `src/main/resources/application.properties` - Configuración
- `src/main/java/com/GameLavelUp/GameLavelUp/model/` - Entidades
- `src/main/java/com/GameLavelUp/GameLavelUp/repository/` - Repositorios
- `src/main/java/com/GameLavelUp/GameLavelUp/service/` - Servicios
- `src/main/java/com/GameLavelUp/GameLavelUp/controller/` - Controladores

---

## 🎯 Verificación

```bash
# Compilar proyecto
./mvnw clean compile

# Ejecutar aplicación
./mvnw spring-boot:run

# Backend disponible en: http://localhost:8081
# Swagger UI: http://localhost:8081/swagger-ui.html
```

---

**Fecha:** Diciembre 2024  
**Proyecto:** GameLevelUp - E-Commerce Gaming
