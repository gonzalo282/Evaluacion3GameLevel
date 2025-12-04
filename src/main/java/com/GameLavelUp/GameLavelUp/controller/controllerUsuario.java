package com.GameLavelUp.GameLavelUp.controller;


import com.GameLavelUp.GameLavelUp.model.Usuario;
import com.GameLavelUp.GameLavelUp.repository.UsuarioRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Optional;


@RestController
@RequestMapping("/api/usuarios")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:5174"})  // puerto de tu app React (Vite)
public class controllerUsuario {

    private final UsuarioRepository usuarioRepository;

    @Autowired
    public controllerUsuario(UsuarioRepository usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    @PostMapping
    public ResponseEntity<?> crearUsuario(@RequestBody Usuario usuario) {

        // Ejemplo: validar email único
        if (usuarioRepository.existsByCorreo(usuario.getCorreo())) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body("El correo ya está registrado");
        }

        Usuario guardado = usuarioRepository.save(usuario);
        return ResponseEntity.status(HttpStatus.CREATED).body(guardado);
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Usuario loginRequest) {
        Optional<Usuario> usuarioOpt = usuarioRepository
                .findByCorreoAndPassword(loginRequest.getCorreo(), loginRequest.getPassword());

        if (usuarioOpt.isPresent()) {
            // Puedes devolver el usuario (sin password) o un DTO
            Usuario u = usuarioOpt.get();
            u.setPassword(null); // por seguridad, no enviar password
            return ResponseEntity.ok(u);
        } else {
            return ResponseEntity.status(401).body("Credenciales inválidas");
        }
    }

}
