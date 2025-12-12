# 📖 Manual de Usuario - GameLevelUp

## Sistema de E-Commerce para Productos Gaming

---

## Tabla de Contenidos

1. [Introducción](#1-introducción)
2. [Requisitos del Sistema](#2-requisitos-del-sistema)
3. [Acceso al Sistema](#3-acceso-al-sistema)
4. [Guía para Usuarios](#4-guía-para-usuarios)
5. [Guía para Administradores](#5-guía-para-administradores)
6. [Preguntas Frecuentes](#6-preguntas-frecuentes)
7. [Solución de Problemas](#7-solución-de-problemas)

---

## 1. Introducción

### 1.1 ¿Qué es GameLevelUp?
GameLevelUp es una tienda en línea especializada en productos gaming, donde puedes encontrar:
- 🎮 Consolas y videojuegos
- 🖱️ Periféricos (mouse, teclados, audífonos)
- 🪑 Mobiliario gamer
- 👕 Merchandise y accesorios

### 1.2 Características Principales
- ✅ Catálogo completo de productos
- ✅ Carrito de compras
- ✅ Sistema de cuentas de usuario
- ✅ Panel de administración

---

## 2. Requisitos del Sistema

### 2.1 Navegadores Compatibles
| Navegador | Versión Mínima |
|-----------|----------------|
| Google Chrome | 90+ |
| Mozilla Firefox | 88+ |
| Microsoft Edge | 90+ |
| Safari | 14+ |

### 2.2 Conexión a Internet
- Se requiere conexión estable a internet
- Velocidad recomendada: 5 Mbps o superior

### 2.3 Dispositivos
- 💻 Computador de escritorio
- 💻 Laptop
- 📱 Tablet
- 📱 Smartphone (versión responsive)

---

## 3. Acceso al Sistema

### 3.1 URL de Acceso
- **Frontend (Tienda):** http://localhost:5173
- **Backend API:** http://localhost:8081
- **Documentación API:** http://localhost:8081/swagger-ui.html

### 3.2 Registro de Nueva Cuenta

1. Haz clic en **"Registrarse"** en la barra de navegación
2. Completa el formulario:
   - Nombre completo
   - Correo electrónico
   - Contraseña (mínimo 6 caracteres)
   - Dirección (opcional)
   - Teléfono (opcional)
3. Haz clic en **"Crear Cuenta"**
4. Serás redirigido automáticamente

![Registro](./images/registro.png)

### 3.3 Inicio de Sesión

1. Haz clic en **"Iniciar Sesión"**
2. Ingresa tu correo y contraseña
3. Haz clic en **"Entrar"**

### 3.4 Recuperar Contraseña
> ⚠️ Función en desarrollo para futuras versiones

---

## 4. Guía para Usuarios

### 4.1 Navegación Principal

La barra de navegación incluye:
- **🏠 Inicio:** Página principal
- **📦 Catálogo:** Ver todos los productos
- **🛒 Carrito:** Ver productos agregados
- **👤 Mi Cuenta:** Perfil y configuración

### 4.2 Explorar el Catálogo

1. Haz clic en **"Catálogo"** o **"Ver Productos"**
2. Navega por las categorías:
   - Consolas
   - Periféricos
   - Accesorios
   - Juegos de Mesa
   - Vestuario
3. Haz clic en un producto para ver detalles

### 4.3 Ver Detalle de Producto

En la página de detalle encontrarás:
- 📸 Imagen del producto
- 📝 Nombre y descripción
- 💰 Precio
- 🏷️ Categoría
- ➕ Botón "Agregar al Carrito"

### 4.4 Agregar al Carrito

1. Navega al producto deseado
2. Haz clic en **"Agregar al Carrito"**
3. Aparecerá una notificación de confirmación
4. El contador del carrito se actualizará

### 4.5 Gestionar el Carrito

1. Haz clic en el ícono **🛒 Carrito**
2. Verás la lista de productos agregados
3. Puedes:
   - ➕ Aumentar cantidad
   - ➖ Disminuir cantidad
   - 🗑️ Eliminar producto
4. El total se calcula automáticamente

### 4.6 Proceso de Compra

1. Revisa tu carrito
2. Haz clic en **"Proceder al Pago"**
3. Confirma tu dirección de envío
4. Selecciona método de pago
5. Confirma la compra

> 💡 Debes tener una cuenta y estar logueado

### 4.7 Mi Perfil

Desde tu perfil puedes:
- Ver tus datos personales
- Editar información
- Ver historial de compras
- Cerrar sesión

---

## 5. Guía para Administradores

### 5.1 Acceso al Panel de Administración

1. Ve a la URL: `/admin/login`
2. Ingresa credenciales de administrador:
   - **Correo:** admin@gamelevelup.com
   - **Contraseña:** admin123
3. Haz clic en **"Iniciar Sesión"**

### 5.2 Panel de Control

El panel de administración permite:
- 📊 Ver estadísticas
- 📦 Gestionar productos
- 👥 Ver usuarios registrados

### 5.3 Gestión de Productos

#### Crear Nuevo Producto

1. Haz clic en **"➕ Nuevo Producto"**
2. Completa el formulario:
   | Campo | Descripción | Obligatorio |
   |-------|-------------|-------------|
   | Código | Identificador único | ✅ |
   | Nombre | Nombre del producto | ✅ |
   | Precio | Valor en pesos | ✅ |
   | Descripción | Detalle del producto | ❌ |
   | Categoría | Tipo de producto | ✅ |
   | URL Imagen | Enlace de la imagen | ❌ |
3. Haz clic en **"Guardar"**

#### Editar Producto

1. Localiza el producto en la tabla
2. Haz clic en el ícono **✏️ Editar**
3. Modifica los campos necesarios
4. Haz clic en **"Actualizar"**

#### Eliminar Producto

1. Localiza el producto en la tabla
2. Haz clic en el ícono **🗑️ Eliminar**
3. Confirma la acción en el diálogo
4. El producto será eliminado permanentemente

> ⚠️ Esta acción no se puede deshacer

### 5.4 Rutas de Imágenes

Para agregar imágenes de productos:
- **Ruta local:** `/images/nombre-imagen.jpg`
- **URL externa:** `https://ejemplo.com/imagen.jpg`

Las imágenes locales deben estar en:
```
src/main/resources/static/react1/public/images/
```

---

## 6. Preguntas Frecuentes

### ¿Cómo creo una cuenta?
Ve a "Registrarse" y completa el formulario con tus datos.

### ¿Olvidé mi contraseña?
Función en desarrollo. Contacta al administrador.

### ¿Cómo agrego productos al carrito?
Navega al producto y haz clic en "Agregar al Carrito".

### ¿Puedo comprar sin registrarme?
No, debes tener una cuenta para completar la compra.

### ¿Cómo me convierto en administrador?
Los roles de administrador son asignados por el sistema. Contacta al equipo técnico.

### ¿Qué métodos de pago aceptan?
- Tarjeta de crédito/débito
- Transferencia bancaria
- WebPay (en desarrollo)

---

## 7. Solución de Problemas

### Problema: No puedo iniciar sesión

**Posibles causas:**
- Correo o contraseña incorrectos
- Cuenta no existe

**Solución:**
1. Verifica que el correo sea correcto
2. Intenta recuperar contraseña
3. Registra una nueva cuenta

### Problema: No carga la página

**Posibles causas:**
- Servidor no está corriendo
- Problemas de conexión

**Solución:**
1. Verifica tu conexión a internet
2. Recarga la página (F5)
3. Limpia el caché del navegador

### Problema: Error al agregar producto (Admin)

**Posibles causas:**
- Código de producto duplicado
- Campos obligatorios vacíos
- Token expirado

**Solución:**
1. Verifica que el código sea único
2. Completa todos los campos obligatorios
3. Cierra sesión y vuelve a entrar

### Problema: Imágenes no cargan

**Posibles causas:**
- URL de imagen incorrecta
- Imagen no existe

**Solución:**
1. Verifica que la URL sea correcta
2. Usa el formato: `/images/nombre.jpg`
3. Confirma que el archivo existe en la carpeta

---

## Contacto y Soporte

📧 **Email:** soporte@gamelevelup.com  
📞 **Teléfono:** +56 9 1234 5678  
🌐 **GitHub:** https://github.com/gonzalo282/Evaluacion3GameLevel

---

**Versión del Manual:** 1.0  
**Última Actualización:** Diciembre 2024  
**Elaborado por:** Andrés Romero y Gonzalo Carvajal
