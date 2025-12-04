package com.GameLavelUp.GameLavelUp.controller;

import com.GameLavelUp.GameLavelUp.dto.AuthResponse;
import com.GameLavelUp.GameLavelUp.dto.LoginRequest;
import com.GameLavelUp.GameLavelUp.dto.RegisterRequest;
import com.GameLavelUp.GameLavelUp.model.Usuario;
import com.GameLavelUp.GameLavelUp.repository.UsuarioRepository;
import com.GameLavelUp.GameLavelUp.security.JwtService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

/**
 * Controlador de autenticación con JWT
 */
@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:5174"})
@Tag(name = "Autenticación", description = "Endpoints para registro y login con JWT")
public class AuthController {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private JwtService jwtService;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Operation(summary = "Registrar nuevo usuario", 
               description = "Crea una nueva cuenta de usuario con contraseña encriptada")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "201", description = "Usuario creado exitosamente"),
        @ApiResponse(responseCode = "400", description = "El correo ya está registrado")
    })
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {
        // Verificar si el correo ya existe
        if (usuarioRepository.existsByCorreo(request.getCorreo())) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("El correo ya está registrado");
        }

        // Crear nuevo usuario
        Usuario usuario = new Usuario();
        usuario.setCorreo(request.getCorreo());
        usuario.setPassword(passwordEncoder.encode(request.getPassword())); // Encriptar contraseña
        usuario.setNombre(request.getNombre());
        usuario.setDireccion(request.getDireccion());
        usuario.setTelefono(request.getTelefono());
        usuario.setRole("USER"); // Rol por defecto

        Usuario guardado = usuarioRepository.save(usuario);

        // Generar token JWT
        String token = jwtService.generateToken(guardado.getCorreo(), guardado.getRole());

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new AuthResponse(token, guardado.getCorreo(), guardado.getNombre(), guardado.getRole()));
    }

    @Operation(summary = "Iniciar sesión", 
               description = "Autentica al usuario y retorna un token JWT")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Login exitoso, retorna token JWT"),
        @ApiResponse(responseCode = "401", description = "Credenciales inválidas")
    })
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        // Buscar usuario por correo
        Optional<Usuario> usuarioOpt = usuarioRepository.findByCorreo(request.getCorreo());

        if (usuarioOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("Credenciales inválidas");
        }

        Usuario usuario = usuarioOpt.get();

        // Verificar contraseña
        if (!passwordEncoder.matches(request.getPassword(), usuario.getPassword())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("Credenciales inválidas");
        }

        // Generar token JWT
        String token = jwtService.generateToken(usuario.getCorreo(), usuario.getRole());

        return ResponseEntity.ok(new AuthResponse(
            token, 
            usuario.getCorreo(), 
            usuario.getNombre(), 
            usuario.getRole()
        ));
    }

    @Operation(summary = "Login de administrador", 
               description = "Autenticación especial para administradores")
    @PostMapping("/admin/login")
    public ResponseEntity<?> adminLogin(@RequestBody LoginRequest request) {
        // Verificar credenciales de admin (para demo)
        if ("admin@gamelevelup.com".equals(request.getCorreo()) && 
            "admin123".equals(request.getPassword())) {
            
            String token = jwtService.generateToken(request.getCorreo(), "ADMIN");
            return ResponseEntity.ok(new AuthResponse(token, request.getCorreo(), "Administrador", "ADMIN"));
        }

        // Buscar en base de datos
        Optional<Usuario> usuarioOpt = usuarioRepository.findByCorreo(request.getCorreo());
        
        if (usuarioOpt.isPresent()) {
            Usuario usuario = usuarioOpt.get();
            if (passwordEncoder.matches(request.getPassword(), usuario.getPassword()) 
                && "ADMIN".equals(usuario.getRole())) {
                String token = jwtService.generateToken(usuario.getCorreo(), "ADMIN");
                return ResponseEntity.ok(new AuthResponse(token, usuario.getCorreo(), usuario.getNombre(), "ADMIN"));
            }
        }

        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Credenciales de administrador inválidas");
    }

    @Operation(summary = "Validar token", description = "Verifica si un token JWT es válido")
    @GetMapping("/validate")
    public ResponseEntity<?> validateToken(@RequestHeader("Authorization") String authHeader) {
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            String token = authHeader.substring(7);
            if (jwtService.validateToken(token)) {
                String email = jwtService.extractEmail(token);
                String role = jwtService.extractRole(token);
                return ResponseEntity.ok(new AuthResponse(token, email, "", role));
            }
        }
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Token inválido");
    }
}
