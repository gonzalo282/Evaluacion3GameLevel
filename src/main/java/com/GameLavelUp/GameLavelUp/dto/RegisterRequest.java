package com.GameLavelUp.GameLavelUp.dto;

import io.swagger.v3.oas.annotations.media.Schema;

/**
 * DTO para solicitud de registro
 */
@Schema(description = "Datos requeridos para registrar un nuevo usuario")
public class RegisterRequest {
    
    @Schema(description = "Correo electrónico", example = "usuario@email.com", required = true)
    private String correo;
    
    @Schema(description = "Contraseña", example = "miPassword123", required = true)
    private String password;
    
    @Schema(description = "Nombre completo", example = "Juan Pérez")
    private String nombre;
    
    @Schema(description = "Dirección de envío", example = "Av. Principal 123")
    private String direccion;
    
    @Schema(description = "Teléfono de contacto", example = "+56912345678")
    private String telefono;

    // Getters y Setters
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
}
