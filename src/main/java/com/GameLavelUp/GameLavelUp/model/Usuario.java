package com.GameLavelUp.GameLavelUp.model;


import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.*;

@Entity
@Table(name = "usuario")
@Schema(description = "Entidad Usuario del sistema")
public class Usuario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Schema(description = "ID único del usuario", example = "1")
    private Long id;

    @Column(name = "correo", unique = true)
    @Schema(description = "Correo electrónico", example = "usuario@email.com")
    private String correo;

    @Column(name = "password")
    @Schema(description = "Contraseña encriptada")
    private String password;

    @Column(name = "nombre")
    @Schema(description = "Nombre completo", example = "Juan Pérez")
    private String nombre;

    @Column(name = "direccion")
    @Schema(description = "Dirección de envío", example = "Av. Principal 123")
    private String direccion;

    @Column(name = "telefono")
    @Schema(description = "Teléfono de contacto", example = "+56912345678")
    private String telefono;

    @Column(name = "role")
    @Schema(description = "Rol del usuario (USER o ADMIN)", example = "USER")
    private String role = "USER"; // Valor por defecto

    // ===== Getters y Setters =====

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getCorreo() {
        return correo;
    }

    public void setCorreo(String correo) {
        this.correo = correo;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public String getDireccion() {
        return direccion;
    }

    public void setDireccion(String direccion) {
        this.direccion = direccion;
    }

    public String getTelefono() {
        return telefono;
    }

    public void setTelefono(String telefono) {
        this.telefono = telefono;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }
}
