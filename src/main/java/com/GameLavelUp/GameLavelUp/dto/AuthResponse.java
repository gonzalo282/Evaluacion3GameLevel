package com.GameLavelUp.GameLavelUp.dto;

import io.swagger.v3.oas.annotations.media.Schema;

/**
 * DTO para respuesta de autenticación con JWT
 */
@Schema(description = "Respuesta de autenticación exitosa")
public class AuthResponse {
    
    @Schema(description = "Token JWT para autenticación", 
            example = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...")
    private String token;
    
    @Schema(description = "Correo del usuario autenticado", example = "usuario@email.com")
    private String correo;
    
    @Schema(description = "Nombre del usuario", example = "Juan Pérez")
    private String nombre;
    
    @Schema(description = "Rol del usuario", example = "USER")
    private String role;
    
    @Schema(description = "Tiempo de expiración del token en milisegundos", example = "86400000")
    private Long expiresIn;

    public AuthResponse() {}

    public AuthResponse(String token, String correo, String nombre, String role) {
        this.token = token;
        this.correo = correo;
        this.nombre = nombre;
        this.role = role;
        this.expiresIn = 86400000L; // 24 horas en milisegundos
    }

    // Getters y Setters
    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public String getCorreo() {
        return correo;
    }

    public void setCorreo(String correo) {
        this.correo = correo;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }
    
    public Long getExpiresIn() {
        return expiresIn;
    }

    public void setExpiresIn(Long expiresIn) {
        this.expiresIn = expiresIn;
    }
}
