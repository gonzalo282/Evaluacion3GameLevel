# 🔑 Cómo obtener usuarios del backend

## Método 1: Revisar archivos del backend

Ve a la carpeta del proyecto backend (demo) y busca:

### A. Archivo `application.properties` o `application.yml`
```
demo/src/main/resources/application.properties
```
Busca líneas como:
- `spring.security.user.name=admin`
- `spring.security.user.password=admin`

### B. Archivo `data.sql` o `import.sql`
```
demo/src/main/resources/data.sql
demo/src/main/resources/import.sql
```
Busca inserts de usuarios:
```sql
INSERT INTO usuarios (username, password) VALUES ('admin', 'admin123');
INSERT INTO usuarios (username, password) VALUES ('user', 'user123');
```

### C. Clase `SecurityConfig.java`
```
demo/src/main/java/.../SecurityConfig.java
demo/src/main/java/.../WebSecurityConfig.java
```
Busca:
```java
auth.inMemoryAuthentication()
    .withUser("admin").password("admin123").roles("ADMIN")
    .and()
    .withUser("user").password("user123").roles("USER");
```

---

## Método 2: Consultar la base de datos

Si el backend usa base de datos, conéctate y ejecuta:

```sql
-- Para MySQL/PostgreSQL
SELECT * FROM usuarios;
SELECT * FROM users;

-- Ver el esquema
SHOW TABLES;
DESCRIBE usuarios;
```

---

## Método 3: Usuarios por defecto comunes

Prueba estas combinaciones típicas:

| Usuario | Contraseña |
|---------|------------|
| admin   | admin      |
| admin   | admin123   |
| user    | user       |
| user    | user123    |
| test    | test       |
| demo    | demo       |

---

## Método 4: Crear usuario desde el backend

Si tienes acceso al código del backend, puedes:

1. Agregar un usuario en `data.sql`
2. Crear un endpoint de registro
3. Usar la consola H2 (si usa H2)

---

## 🔍 Pasos siguientes:

1. **Abre la carpeta del backend** (demo)
2. **Busca los archivos mencionados arriba**
3. **Comparte el contenido** de `application.properties` o `SecurityConfig.java`
4. Te diré exactamente qué usuario y contraseña usar
