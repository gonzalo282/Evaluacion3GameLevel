# IE1.2 - Validación de Formularios con JavaScript

## Indicador de Evaluación
**"Valida los formularios creados usando los elementos apropiados (etiquetas asociadas, autocompletar, sugerencias, entre otros) en JS."**

---

## ✅ Cumplimiento en GameLevelUp

### 1. Etiquetas Asociadas (Labels)

Todos los formularios utilizan `<label>` correctamente asociados con `htmlFor`:

```jsx
// Login.tsx
<div className="form-group">
  <label htmlFor="email">Correo electrónico</label>
  <input
    type="email"
    id="email"
    name="email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
  />
</div>

<div className="form-group">
  <label htmlFor="password">Contraseña</label>
  <input
    type="password"
    id="password"
    name="password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
  />
</div>
```

### 2. Autocompletar (autocomplete)

```jsx
// Formulario de Login
<input
  type="email"
  id="email"
  autoComplete="email"
  // El navegador sugiere emails guardados
/>

<input
  type="password"
  id="password"
  autoComplete="current-password"
  // El navegador sugiere contraseñas guardadas
/>

// Formulario de Registro
<input
  type="text"
  id="nombre"
  autoComplete="name"
/>

<input
  type="tel"
  id="telefono"
  autoComplete="tel"
/>

<input
  type="text"
  id="direccion"
  autoComplete="street-address"
/>
```

### 3. Validación con JavaScript/TypeScript

#### Validación de Email con Regex
```typescript
const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  
  if (!validateEmail(email)) {
    setError('Por favor ingresa un email válido');
    return;
  }
  
  // Continuar con el login...
};
```

#### Validación de Contraseña
```typescript
const validatePassword = (password: string): string | null => {
  if (password.length < 6) {
    return 'La contraseña debe tener al menos 6 caracteres';
  }
  return null;
};
```

#### Validación de Formulario Completo
```typescript
const validateForm = (): boolean => {
  // Limpiar errores previos
  setErrors({});
  
  let isValid = true;
  const newErrors: Record<string, string> = {};
  
  // Validar email
  if (!email.trim()) {
    newErrors.email = 'El email es requerido';
    isValid = false;
  } else if (!validateEmail(email)) {
    newErrors.email = 'Formato de email inválido';
    isValid = false;
  }
  
  // Validar contraseña
  if (!password) {
    newErrors.password = 'La contraseña es requerida';
    isValid = false;
  } else if (password.length < 6) {
    newErrors.password = 'Mínimo 6 caracteres';
    isValid = false;
  }
  
  setErrors(newErrors);
  return isValid;
};
```

### 4. Mensajes de Error Dinámicos

```jsx
<div className="form-group">
  <label htmlFor="email">Email</label>
  <input
    type="email"
    id="email"
    className={errors.email ? 'input-error' : ''}
    value={email}
    onChange={(e) => setEmail(e.target.value)}
  />
  {errors.email && (
    <span className="error-message">{errors.email}</span>
  )}
</div>
```

### 5. Validación en Tiempo Real (onChange/onBlur)

```jsx
const [emailTouched, setEmailTouched] = useState(false);

<input
  type="email"
  id="email"
  value={email}
  onChange={(e) => {
    setEmail(e.target.value);
    // Validar mientras escribe si ya tocó el campo
    if (emailTouched) {
      validateEmail(e.target.value);
    }
  }}
  onBlur={() => {
    setEmailTouched(true);
    validateEmail(email);
  }}
/>
```

### 6. Atributos HTML5 de Validación

```jsx
<input
  type="email"
  id="email"
  required                    // Campo obligatorio
  minLength={5}              // Mínimo 5 caracteres
  maxLength={100}            // Máximo 100 caracteres
  pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$"  // Patrón regex
  placeholder="ejemplo@correo.com"
/>

<input
  type="tel"
  id="telefono"
  pattern="[0-9]{9}"         // Patrón para teléfono
  placeholder="+56 9 1234 5678"
/>
```

### 7. Prevención de Submit Inválido

```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();  // Prevenir submit por defecto
  
  // Validar antes de enviar
  if (!validateForm()) {
    return;  // No continuar si hay errores
  }
  
  try {
    setLoading(true);
    await authService.login(email, password);
    navigate('/');
  } catch (error) {
    setError('Credenciales inválidas');
  } finally {
    setLoading(false);
  }
};
```

### 8. Estilos CSS para Estados de Validación

```css
/* Input normal */
.form-input {
  border: 2px solid #ccc;
  transition: border-color 0.3s;
}

/* Input con error */
.form-input.input-error {
  border-color: #ef4444;
  background-color: rgba(239, 68, 68, 0.1);
}

/* Input válido */
.form-input.input-valid {
  border-color: #10b981;
}

/* Mensaje de error */
.error-message {
  color: #ef4444;
  font-size: 0.875rem;
  margin-top: 0.25rem;
}
```

---

## 📁 Archivos Relevantes

- `src/main/resources/static/react1/src/pages/Login.tsx`
- `src/main/resources/static/react1/src/pages/Register.tsx`
- `src/main/resources/static/react1/src/components/AdminProductos.tsx`
- `src/main/resources/static/react1/src/styles/forms.css`

---

## 🎯 Demostración

Para verificar la validación:
1. Ir a `/login` o `/register`
2. Intentar enviar formulario vacío
3. Ingresar email inválido
4. Verificar mensajes de error
5. Verificar autocompletado del navegador

---

**Fecha:** Diciembre 2024  
**Proyecto:** GameLevelUp - E-Commerce Gaming
