package com.GameLavelUp.GameLavelUp.controller;

import com.GameLavelUp.GameLavelUp.model.Producto;
import com.GameLavelUp.GameLavelUp.repository.ProductoRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/productos")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:5174", "http://localhost:3000"})
@Tag(name = "Productos", description = "API para gestión de productos del catálogo")
public class ProductoController {

    private final ProductoRepository productoRepository;

    @Autowired
    public ProductoController(ProductoRepository productoRepository) {
        this.productoRepository = productoRepository;
    }

    @Operation(summary = "Obtener todos los productos", 
               description = "Retorna la lista completa de productos del catálogo")
    @ApiResponse(responseCode = "200", description = "Lista de productos obtenida exitosamente")
    @GetMapping
    public ResponseEntity<List<Producto>> obtenerTodosLosProductos() {
        List<Producto> productos = productoRepository.findAll();
        return ResponseEntity.ok(productos);
    }

    @Operation(summary = "Obtener producto por ID", 
               description = "Busca y retorna un producto específico por su ID")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Producto encontrado"),
        @ApiResponse(responseCode = "404", description = "Producto no encontrado")
    })
    @GetMapping("/{id}")
    public ResponseEntity<?> obtenerProductoPorId(
            @Parameter(description = "ID del producto") @PathVariable Long id) {
        return productoRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @Operation(summary = "Crear nuevo producto", 
               description = "Crea un nuevo producto en el catálogo (requiere rol ADMIN)")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "201", description = "Producto creado exitosamente"),
        @ApiResponse(responseCode = "400", description = "Ya existe un producto con ese código"),
        @ApiResponse(responseCode = "403", description = "No autorizado - se requiere rol ADMIN")
    })
    @SecurityRequirement(name = "Bearer Authentication")
    @PostMapping
    public ResponseEntity<?> crearProducto(@RequestBody Producto producto) {
        if (productoRepository.existsByCodigo(producto.getCodigo())) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body("Ya existe un producto con ese código");
        }

        Producto guardado = productoRepository.save(producto);
        return ResponseEntity.status(HttpStatus.CREATED).body(guardado);
    }

    @Operation(summary = "Actualizar producto", 
               description = "Actualiza un producto existente (requiere rol ADMIN)")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Producto actualizado exitosamente"),
        @ApiResponse(responseCode = "404", description = "Producto no encontrado"),
        @ApiResponse(responseCode = "403", description = "No autorizado - se requiere rol ADMIN")
    })
    @SecurityRequirement(name = "Bearer Authentication")
    @PutMapping("/{id}")
    public ResponseEntity<?> actualizarProducto(
            @Parameter(description = "ID del producto") @PathVariable Long id, 
            @RequestBody Producto producto) {
        return productoRepository.findById(id)
                .map(productoExistente -> {
                    productoExistente.setCodigo(producto.getCodigo());
                    productoExistente.setNombre(producto.getNombre());
                    productoExistente.setPrecio(producto.getPrecio());
                    productoExistente.setDescripcion(producto.getDescripcion());
                    productoExistente.setCategoria(producto.getCategoria());
                    productoExistente.setCssClass(producto.getCssClass());
                    productoExistente.setHoverDesc(producto.getHoverDesc());
                    productoExistente.setImagenUrl(producto.getImagenUrl());
                    
                    Producto actualizado = productoRepository.save(productoExistente);
                    return ResponseEntity.ok(actualizado);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @Operation(summary = "Eliminar producto", 
               description = "Elimina un producto del catálogo (requiere rol ADMIN)")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Producto eliminado exitosamente"),
        @ApiResponse(responseCode = "404", description = "Producto no encontrado"),
        @ApiResponse(responseCode = "403", description = "No autorizado - se requiere rol ADMIN")
    })
    @SecurityRequirement(name = "Bearer Authentication")
    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminarProducto(
            @Parameter(description = "ID del producto") @PathVariable Long id) {
        return productoRepository.findById(id)
                .map(producto -> {
                    productoRepository.delete(producto);
                    return ResponseEntity.ok().body("Producto eliminado exitosamente");
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
