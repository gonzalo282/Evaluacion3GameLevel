package com.GameLavelUp.GameLavelUp.dto;

import io.swagger.v3.oas.annotations.media.Schema;

/**
 * DTO para solicitud de login
 */
@Schema(description = "Datos requeridos para iniciar sesión")
public class LoginRequest {
    
    @Schema(description = "Correo electrónico del usuario", example = "usuario@email.com")
    private String correo;
    
    @Schema(description = "Contraseña del usuario", example = "miPassword123")
    private String password;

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
}
