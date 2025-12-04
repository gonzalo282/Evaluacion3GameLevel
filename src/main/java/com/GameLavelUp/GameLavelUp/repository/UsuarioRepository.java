package com.GameLavelUp.GameLavelUp.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

import com.GameLavelUp.GameLavelUp.model.Usuario;

@Repository
public interface UsuarioRepository extends JpaRepository<Usuario, Long> {

    // Buscar por correo (para JWT)
    Optional<Usuario> findByCorreo(String correo);

    // para el login legacy
    Optional<Usuario> findByCorreoAndPassword(String correo, String password);

    // para el registro / validación de existencia
    boolean existsByCorreo(String correo);
}
