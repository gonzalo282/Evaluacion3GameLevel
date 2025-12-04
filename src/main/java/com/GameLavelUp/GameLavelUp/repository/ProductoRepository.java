package com.GameLavelUp.GameLavelUp.repository;

import com.GameLavelUp.GameLavelUp.model.Producto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ProductoRepository extends JpaRepository<Producto, Long> {
    boolean existsByCodigo(String codigo);
    Optional<Producto> findByCodigo(String codigo);
}
