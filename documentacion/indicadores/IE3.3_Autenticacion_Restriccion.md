# IE3.3 - Autenticación y Restricción de Acceso

## Indicador de Evaluación
**"Implementa la autenticación de usuarios y la restricción de acceso a determinadas rutas (como administración de usuarios) en base a los roles de los usuarios."**

---

## ✅ Cumplimiento en GameLevelUp

### 1. Tecnologías de Seguridad

| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| **Spring Security** | 6.x | Framework de seguridad |
| **JWT (JSON Web Token)** | - | Tokens de autenticación |
| **JJWT** | 0.12.6 | Librería JWT para Java |
| **BCrypt** | - | Encriptación de contraseñas |

---

### 2. Dependencias Maven

```xml
<!-- pom.xml -->
<dependencies>
    <!-- Spring Security -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-security</artifactId>
    </dependency>
    
    <!-- JWT -->
    <dependency>
        <groupId>io.jsonwebtoken</groupId>
        <artifactId>jjwt-api</artifactId>
        <version>0.12.6</version>
    </dependency>
    <dependency>
        <groupId>io.jsonwebtoken</groupId>
        <artifactId>jjwt-impl</artifactId>
        <version>0.12.6</version>
        <scope>runtime</scope>
    </dependency>
    <dependency>
        <groupId>io.jsonwebtoken</groupId>
        <artifactId>jjwt-jackson</artifactId>
        <version>0.12.6</version>
        <scope>runtime</scope>
    </dependency>
</dependencies>
```

---

### 3. Configuración de Seguridad

```java
package com.GameLavelUp.GameLavelUp.security;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Autowired
    private JwtAuthenticationFilter jwtAuthFilter;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
            .csrf(csrf -> csrf.disable())
            .cors(cors -> cors.configurationSource(corsConfigurationSource()))
            .sessionManagement(session -> 
                session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                // Rutas públicas (sin autenticación)
                .requestMatchers("/api/auth/**").permitAll()
                .requestMatchers("/api/productos").permitAll()
                .requestMatchers("/api/productos/{id}").permitAll()
                .requestMatchers("/swagger-ui/**", "/v3/api-docs/**").permitAll()
                
                // Rutas solo ADMIN
                .requestMatchers("/api/admin/**").hasRole("ADMIN")
                .requestMatchers("/api/usuarios/**").hasRole("ADMIN")
                .requestMatchers(HttpMethod.POST, "/api/productos").hasRole("ADMIN")
                .requestMatchers(HttpMethod.PUT, "/api/productos/**").hasRole("ADMIN")
                .requestMatchers(HttpMethod.DELETE, "/api/productos/**").hasRole("ADMIN")
                
                // Rutas autenticadas (USER o ADMIN)
                .requestMatchers("/api/perfil/**").authenticated()
                .requestMatchers("/api/carrito/**").authenticated()
                .requestMatchers("/api/pedidos/**").authenticated()
                
                // Cualquier otra ruta requiere autenticación
                .anyRequest().authenticated()
            )
            .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config) 
            throws Exception {
        return config.getAuthenticationManager();
    }
}
```

---

### 4. Modelo de Usuario con Roles

```java
package com.GameLavelUp.GameLavelUp.model;

import jakarta.persistence.*;
import lombok.Data;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import java.util.Collection;
import java.util.List;

@Entity
@Table(name = "usuarios")
@Data
public class Usuario implements UserDetails {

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

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return List.of(new SimpleGrantedAuthority("ROLE_" + role.name()));
    }

    @Override
    public String getUsername() {
        return email;
    }

    @Override
    public boolean isAccountNonExpired() { return true; }
    
    @Override
    public boolean isAccountNonLocked() { return true; }
    
    @Override
    public boolean isCredentialsNonExpired() { return true; }
    
    @Override
    public boolean isEnabled() { return activo; }
}

// Enum de Roles
public enum Role {
    USER,   // Usuario normal
    ADMIN   // Administrador
}
```

---

### 5. Servicio JWT

```java
package com.GameLavelUp.GameLavelUp.security;

import io.jsonwebtoken.*;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;
import javax.crypto.SecretKey;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.function.Function;

@Service
public class JwtService {

    @Value("${jwt.secret}")
    private String secretKey;

    @Value("${jwt.expiration}")
    private long jwtExpiration; // 24 horas en ms

    // Generar token JWT
    public String generateToken(UserDetails userDetails) {
        Map<String, Object> extraClaims = new HashMap<>();
        extraClaims.put("role", userDetails.getAuthorities());
        
        return Jwts.builder()
            .claims(extraClaims)
            .subject(userDetails.getUsername())
            .issuedAt(new Date(System.currentTimeMillis()))
            .expiration(new Date(System.currentTimeMillis() + jwtExpiration))
            .signWith(getSignInKey(), Jwts.SIG.HS256)
            .compact();
    }

    // Validar token
    public boolean isTokenValid(String token, UserDetails userDetails) {
        final String username = extractUsername(token);
        return (username.equals(userDetails.getUsername())) && !isTokenExpired(token);
    }

    // Extraer username del token
    public String extractUsername(String token) {
        return extractClaim(token, Claims::getSubject);
    }

    // Verificar si expiró
    private boolean isTokenExpired(String token) {
        return extractExpiration(token).before(new Date());
    }

    private Date extractExpiration(String token) {
        return extractClaim(token, Claims::getExpiration);
    }

    private <T> T extractClaim(String token, Function<Claims, T> claimsResolver) {
        final Claims claims = extractAllClaims(token);
        return claimsResolver.apply(claims);
    }

    private Claims extractAllClaims(String token) {
        return Jwts.parser()
            .verifyWith(getSignInKey())
            .build()
            .parseSignedClaims(token)
            .getPayload();
    }

    private SecretKey getSignInKey() {
        byte[] keyBytes = Decoders.BASE64.decode(secretKey);
        return Keys.hmacShaKeyFor(keyBytes);
    }
}
```

---

### 6. Filtro JWT

```java
package com.GameLavelUp.GameLavelUp.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;
import java.io.IOException;

@Component
@RequiredArgsConstructor
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final JwtService jwtService;
    private final UserDetailsService userDetailsService;

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain) throws ServletException, IOException {
        
        // Obtener header Authorization
        final String authHeader = request.getHeader("Authorization");
        final String jwt;
        final String userEmail;

        // Verificar si tiene Bearer token
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            filterChain.doFilter(request, response);
            return;
        }

        // Extraer token (quitar "Bearer ")
        jwt = authHeader.substring(7);
        userEmail = jwtService.extractUsername(jwt);

        // Validar y autenticar
        if (userEmail != null && SecurityContextHolder.getContext().getAuthentication() == null) {
            UserDetails userDetails = userDetailsService.loadUserByUsername(userEmail);
            
            if (jwtService.isTokenValid(jwt, userDetails)) {
                UsernamePasswordAuthenticationToken authToken = 
                    new UsernamePasswordAuthenticationToken(
                        userDetails,
                        null,
                        userDetails.getAuthorities()
                    );
                authToken.setDetails(
                    new WebAuthenticationDetailsSource().buildDetails(request)
                );
                SecurityContextHolder.getContext().setAuthentication(authToken);
            }
        }

        filterChain.doFilter(request, response);
    }
}
```

---

### 7. Controller de Autenticación

```java
package com.GameLavelUp.GameLavelUp.controller;

import com.GameLavelUp.GameLavelUp.dto.*;
import com.GameLavelUp.GameLavelUp.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    // Login - Público
    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest request) {
        AuthResponse response = authService.login(request);
        return ResponseEntity.ok(response);
    }

    // Registro - Público
    @PostMapping("/registro")
    public ResponseEntity<AuthResponse> registro(@RequestBody RegistroRequest request) {
        AuthResponse response = authService.registro(request);
        return ResponseEntity.ok(response);
    }

    // Perfil - Requiere autenticación
    @GetMapping("/perfil")
    public ResponseEntity<UsuarioDTO> perfil() {
        return ResponseEntity.ok(authService.getPerfil());
    }
}

// DTOs
@Data
public class LoginRequest {
    private String email;
    private String password;
}

@Data
public class RegistroRequest {
    private String nombre;
    private String email;
    private String password;
}

@Data
@Builder
public class AuthResponse {
    private String token;
    private String email;
    private String nombre;
    private String role;
}
```

---

### 8. Servicio de Autenticación

```java
package com.GameLavelUp.GameLavelUp.service;

import com.GameLavelUp.GameLavelUp.dto.*;
import com.GameLavelUp.GameLavelUp.model.*;
import com.GameLavelUp.GameLavelUp.repository.UsuarioRepository;
import com.GameLavelUp.GameLavelUp.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.*;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    public AuthResponse login(LoginRequest request) {
        // Autenticar credenciales
        authenticationManager.authenticate(
            new UsernamePasswordAuthenticationToken(
                request.getEmail(),
                request.getPassword()
            )
        );

        // Buscar usuario
        Usuario usuario = usuarioRepository.findByEmail(request.getEmail())
            .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        // Generar token JWT
        String token = jwtService.generateToken(usuario);

        return AuthResponse.builder()
            .token(token)
            .email(usuario.getEmail())
            .nombre(usuario.getNombre())
            .role(usuario.getRole().name())
            .build();
    }

    public AuthResponse registro(RegistroRequest request) {
        // Verificar si email existe
        if (usuarioRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("El email ya está registrado");
        }

        // Crear nuevo usuario (rol USER por defecto)
        Usuario usuario = new Usuario();
        usuario.setNombre(request.getNombre());
        usuario.setEmail(request.getEmail());
        usuario.setPassword(passwordEncoder.encode(request.getPassword()));
        usuario.setRole(Role.USER);
        usuario.setActivo(true);

        usuarioRepository.save(usuario);

        // Generar token
        String token = jwtService.generateToken(usuario);

        return AuthResponse.builder()
            .token(token)
            .email(usuario.getEmail())
            .nombre(usuario.getNombre())
            .role(usuario.getRole().name())
            .build();
    }
}
```

---

### 9. Frontend - Servicio de Autenticación

```typescript
// services/authService.ts
import axios from 'axios';

const API_URL = 'http://localhost:8081/api/auth';

interface LoginRequest {
  email: string;
  password: string;
}

interface AuthResponse {
  token: string;
  email: string;
  nombre: string;
  role: 'USER' | 'ADMIN';
}

export const authService = {
  // Login
  login: async (credentials: LoginRequest): Promise<AuthResponse> => {
    const response = await axios.post(`${API_URL}/login`, credentials);
    const { token, email, nombre, role } = response.data;
    
    // Guardar token en localStorage
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify({ email, nombre, role }));
    
    return response.data;
  },

  // Registro
  registro: async (userData: RegistroRequest): Promise<AuthResponse> => {
    const response = await axios.post(`${API_URL}/registro`, userData);
    const { token, email, nombre, role } = response.data;
    
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify({ email, nombre, role }));
    
    return response.data;
  },

  // Logout
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  // Verificar si está autenticado
  isAuthenticated: (): boolean => {
    return localStorage.getItem('token') !== null;
  },

  // Obtener usuario actual
  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  // Verificar si es admin
  isAdmin: (): boolean => {
    const user = authService.getCurrentUser();
    return user?.role === 'ADMIN';
  },

  // Obtener token
  getToken: (): string | null => {
    return localStorage.getItem('token');
  }
};
```

---

### 10. Frontend - Rutas Protegidas

```tsx
// components/ProtectedRoute.tsx
import { Navigate, useLocation } from 'react-router-dom';
import { authService } from '../services/authService';

interface ProtectedRouteProps {
  children: React.ReactNode;
  adminOnly?: boolean;
}

export const ProtectedRoute = ({ children, adminOnly = false }: ProtectedRouteProps) => {
  const location = useLocation();

  // Verificar autenticación
  if (!authService.isAuthenticated()) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Verificar rol admin si es requerido
  if (adminOnly && !authService.isAdmin()) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <>{children}</>;
};

// Uso en App.tsx
function App() {
  return (
    <Routes>
      {/* Rutas públicas */}
      <Route path="/" element={<Home />} />
      <Route path="/catalogo" element={<Catalogo />} />
      <Route path="/login" element={<Login />} />
      <Route path="/registro" element={<Registro />} />

      {/* Rutas protegidas - Usuario autenticado */}
      <Route path="/perfil" element={
        <ProtectedRoute>
          <Perfil />
        </ProtectedRoute>
      } />
      <Route path="/carrito" element={
        <ProtectedRoute>
          <Carrito />
        </ProtectedRoute>
      } />

      {/* Rutas protegidas - Solo ADMIN */}
      <Route path="/admin" element={
        <ProtectedRoute adminOnly>
          <AdminDashboard />
        </ProtectedRoute>
      } />
      <Route path="/admin/productos" element={
        <ProtectedRoute adminOnly>
          <AdminProductos />
        </ProtectedRoute>
      } />
      <Route path="/admin/usuarios" element={
        <ProtectedRoute adminOnly>
          <AdminUsuarios />
        </ProtectedRoute>
      } />

      {/* Página no autorizado */}
      <Route path="/unauthorized" element={<Unauthorized />} />
    </Routes>
  );
}
```

---

### 11. Matriz de Permisos

| Recurso/Acción | Público | USER | ADMIN |
|----------------|---------|------|-------|
| Ver catálogo | ✅ | ✅ | ✅ |
| Ver producto | ✅ | ✅ | ✅ |
| Login/Registro | ✅ | - | - |
| Ver perfil | ❌ | ✅ | ✅ |
| Ver carrito | ❌ | ✅ | ✅ |
| Hacer pedido | ❌ | ✅ | ✅ |
| Crear producto | ❌ | ❌ | ✅ |
| Editar producto | ❌ | ❌ | ✅ |
| Eliminar producto | ❌ | ❌ | ✅ |
| Ver usuarios | ❌ | ❌ | ✅ |
| Gestionar usuarios | ❌ | ❌ | ✅ |

---

### 12. Usuarios de Prueba

| Email | Password | Rol |
|-------|----------|-----|
| admin@gamelevelup.com | admin123 | ADMIN |
| user@gamelevelup.com | user123 | USER |

---

## 📁 Archivos Relevantes

### Backend
- `src/main/java/com/GameLavelUp/GameLavelUp/security/SecurityConfig.java`
- `src/main/java/com/GameLavelUp/GameLavelUp/security/JwtService.java`
- `src/main/java/com/GameLavelUp/GameLavelUp/security/JwtAuthenticationFilter.java`
- `src/main/java/com/GameLavelUp/GameLavelUp/controller/AuthController.java`
- `src/main/java/com/GameLavelUp/GameLavelUp/service/AuthService.java`
- `src/main/java/com/GameLavelUp/GameLavelUp/model/Usuario.java`
- `src/main/java/com/GameLavelUp/GameLavelUp/model/Role.java`

### Frontend
- `src/main/resources/static/react1/src/services/authService.ts`
- `src/main/resources/static/react1/src/components/ProtectedRoute.tsx`
- `src/main/resources/static/react1/src/pages/Login.tsx`
- `src/main/resources/static/react1/src/pages/Registro.tsx`

---

## 🎯 Pruebas

```bash
# Login con usuario normal
curl -X POST http://localhost:8081/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@gamelevelup.com","password":"user123"}'

# Login con admin
curl -X POST http://localhost:8081/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@gamelevelup.com","password":"admin123"}'

# Acceder a ruta protegida (con token)
curl http://localhost:8081/api/perfil \
  -H "Authorization: Bearer {tu_token_jwt}"

# Intentar acceder a ruta admin sin permisos
curl http://localhost:8081/api/admin/usuarios \
  -H "Authorization: Bearer {token_user}"  # Devuelve 403 Forbidden
```

---

**Fecha:** Diciembre 2024  
**Proyecto:** GameLevelUp - E-Commerce Gaming
