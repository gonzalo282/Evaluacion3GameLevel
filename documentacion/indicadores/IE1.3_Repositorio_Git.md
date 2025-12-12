# IE1.3 - Repositorio de Trabajo Colaborativo

## Indicador de Evaluación
**"Muestra las operaciones en un repositorio de trabajo colaborativo generado durante el desarrollo de la aplicación web."**

---

## ✅ Cumplimiento en GameLevelUp

### 1. Repositorio GitHub

| Información | Valor |
|-------------|-------|
| **Plataforma** | GitHub |
| **URL** | https://github.com/gonzalo282/Evaluacion3GameLevel |
| **Branch Principal** | main |
| **Colaboradores** | 2 (Andrés Romero, Gonzalo Carvajal) |

---

### 2. Operaciones Git Utilizadas

#### Inicialización y Configuración
```bash
# Inicializar repositorio
git init

# Configurar usuario
git config user.name "Gonzalo Carvajal"
git config user.email "gonzalo@email.com"

# Agregar remote
git remote add origin https://github.com/gonzalo282/Evaluacion3GameLevel.git
```

#### Operaciones de Commit
```bash
# Agregar cambios al staging
git add .

# Agregar archivos específicos
git add src/components/ProductCard.tsx

# Crear commit con mensaje descriptivo
git commit -m "feat: agregar componente ProductCard"

# Ver estado del repositorio
git status
```

#### Sincronización con Remoto
```bash
# Subir cambios al repositorio remoto
git push origin main

# Descargar cambios del remoto
git pull origin main

# Clonar repositorio
git clone https://github.com/gonzalo282/Evaluacion3GameLevel.git
```

#### Historial y Logs
```bash
# Ver historial de commits
git log --oneline

# Ver cambios en un commit
git show <commit-hash>

# Ver diferencias
git diff
```

---

### 3. Historial de Commits

```
Ejemplo de historial del proyecto:

a1b2c3d (HEAD -> main) docs: agregar documentación de APIs
e4f5g6h feat: implementar autenticación JWT
i7j8k9l feat: crear panel de administración
m0n1o2p feat: agregar CRUD de productos
q3r4s5t feat: configurar Spring Security
u6v7w8x feat: crear componentes React
y9z0a1b feat: configurar conexión MySQL
c2d3e4f chore: configurar Vite y TypeScript
g5h6i7j init: proyecto inicial Spring Boot
```

---

### 4. Estructura del Repositorio

```
Evaluacion3GameLevel/
├── .git/                    # Carpeta de Git
├── .gitignore              # Archivos ignorados
├── README.md               # Documentación principal
├── pom.xml                 # Dependencias Maven
├── src/
│   ├── main/
│   │   ├── java/           # Backend Spring Boot
│   │   └── resources/
│   │       └── static/
│   │           └── react1/ # Frontend React
│   └── test/               # Tests
├── documentacion/          # Documentos del proyecto
└── presentacion/           # Presentación HTML
```

---

### 5. Archivo .gitignore

```gitignore
# Compiled class files
*.class
target/

# Node modules
node_modules/
dist/

# IDE
.idea/
*.iml
.vscode/

# Environment
.env
.env.local

# Logs
*.log

# OS
.DS_Store
Thumbs.db

# Coverage
coverage/
```

---

### 6. Branches (Ramas)

```bash
# Crear nueva rama
git branch feature/login

# Cambiar a rama
git checkout feature/login

# Crear y cambiar en un comando
git checkout -b feature/productos

# Ver ramas
git branch -a

# Fusionar rama
git merge feature/login

# Eliminar rama
git branch -d feature/login
```

---

### 7. Flujo de Trabajo Colaborativo

```
   main
     │
     ├── commit: "init: proyecto inicial"
     │
     ├── commit: "feat: configurar Spring Boot"
     │
     ├── commit: "feat: crear entidades JPA"
     │
     ├── commit: "feat: implementar API REST"
     │
     ├── commit: "feat: crear frontend React"
     │
     ├── commit: "feat: integrar JWT"
     │
     └── commit: "docs: agregar documentación"
```

---

### 8. Commits Descriptivos (Conventional Commits)

El proyecto sigue la convención de commits:

| Prefijo | Uso |
|---------|-----|
| `feat:` | Nueva funcionalidad |
| `fix:` | Corrección de bug |
| `docs:` | Documentación |
| `style:` | Formato, estilos |
| `refactor:` | Refactorización |
| `test:` | Tests |
| `chore:` | Configuración |

**Ejemplos:**
```bash
git commit -m "feat: agregar autenticación JWT"
git commit -m "fix: corregir validación de email"
git commit -m "docs: actualizar README"
git commit -m "style: formatear código con Prettier"
```

---

### 9. README.md del Repositorio

El repositorio incluye un README completo con:
- Descripción del proyecto
- Tecnologías utilizadas
- Instrucciones de instalación
- Configuración de base de datos
- Comandos para ejecutar
- Estructura del proyecto
- Endpoints de la API
- Credenciales de prueba

---

## 📁 Evidencia

- **URL del Repositorio:** https://github.com/gonzalo282/Evaluacion3GameLevel
- **Commits:** 15+ commits documentando el desarrollo
- **README:** Documentación completa del proyecto

---

## 🎯 Demostración

Para verificar el repositorio:
1. Visitar https://github.com/gonzalo282/Evaluacion3GameLevel
2. Ver pestaña "Commits" para historial
3. Ver pestaña "Code" para estructura
4. Ver README.md en la página principal

---

**Fecha:** Diciembre 2024  
**Proyecto:** GameLevelUp - E-Commerce Gaming
