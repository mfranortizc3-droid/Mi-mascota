# Memory - Proyecto Mi Mascota

## Descripción del Proyecto

Aplicación web para gestión y consulta de información veterinaria con dos tipos de usuarios:
- **Personal de la clínica veterinaria** (Administrador, Veterinario, Recepcionista)
- **Dueños de mascotas** (Cliente)

## Archivos del Proyecto

| Archivo | Descripción |
|---|---|
| `index.html` | Página del cliente (solo lectura) |
| `clinica.html` | Panel de la clínica veterinaria |
| `login.html` | Página de inicio de sesión |
| `style.css` | Estilos compartidos |
| `script.js` | Lógica de la aplicación |

## Usuarios de Prueba

| Correo | Contraseña | Rol | Permisos |
|---|---|---|---|
| `francisca@email.com` | `123456` | Cliente | Solo ve a Jake (mascota 3), solo lectura |
| `recepcion@clinicavet.com` | `123456` | Recepcionista | Ve todas las mascotas, gestiona citas |
| `veterinario@clinicavet.com` | `123456` | Veterinario | Registra atenciones y vacunas |
| `admin@clinicavet.com` | `123456` | Admin | Acceso total |

## Mascotas del Sistema

| ID | Nombre | Especie | Raza | Dueño |
|---|---|---|---|---|
| 1 | Malia | Canino | Husky Siberiano | Malia Perez |
| 2 | Loreta | Gato | Grisacea | Ian Poveda |
| 3 | Jake | Canino | Husky Siberiano | Francisca Ortiz |
| 4 | Dominga | Canino | Chihuahua | Rosa Duarte |

---

## Cambios Realizados

### Fase 1: Corrección de Errores

**Archivo modificado:** `script.js`

| # | Cambio | Descripción |
|---|---|---|
| 1 | Eliminar `console.log(mascota)` | Eliminado console.log de producción |
| 2 | Renombrar array `mascota` → `mascotas` | Nombre más claro (plural) |
| 3 | Eliminar código muerto | Eliminado bloque que accedía a elementos inexistentes |
| 4 | Eliminar función `mostrarMascota` duplicada | Eliminada primera versión que solo hacía console.log |
| 5 | Corregir `email` → `correo` | Propiedad correcta en el objeto dueño |
| 6 | Implementar `mostrarAtenciones()` | Función para renderizar historial de atenciones |
| 7 | Limpiar datos de example | Eliminados espacios en blanco y atenciones vacías |

---

### Fase 2: Unificación y Página Dinámica

**Archivos modificados:** `index.html`, `script.js`

| # | Cambio | Descripción |
|---|---|---|
| 1 | Reescribir `index.html` | Página dinámica que carga script.js, muestra lista de mascotas, ficha, datos del dueño e historial |
| 2 | Agregar `mostrarFichaCliente()` | Función para renderizar ficha en index.html |
| 3 | Agregar `seleccionarMascota()` | Función que detecta la página activa y llama a la función correcta |

---

### Fase 3: Autenticación y Roles

**Archivos creados/modificados:** `login.html`, `style.css`, `script.js`

| # | Cambio | Descripción |
|---|---|---|
| 1 | Crear `login.html` | Página de login con formulario de correo y contraseña |
| 2 | Agregar estilos de login | Estilos para formulario de login en style.css |
| 3 | Agregar array `usuarios` | 4 usuarios de prueba con diferentes roles |
| 4 | Agregar `iniciarSesion()` | Función para verificar credenciales |
| 5 | Agregar `cerrarSesion()` | Función para cerrar sesión |
| 6 | Agregar `obtenerUsuarioActual()` | Función para obtener usuario de localStorage |
| 7 | Agregar `puedeVerMascota()` | Función para verificar permisos de visualización |
| 8 | Agregar `aplicarPermisos()` | Función para ocultar botones según rol |
| 9 | Agregar `verificarSesion()` | Función para redirigir a login si no hay sesión |
| 10 | Agregar event listener al formulario | Manejo del submit del formulario de login |

---

### Funcionalidad Extra: Registrar Atenciones

**Archivos modificados:** `clinica.html`, `script.js`, `style.css`

| # | Cambio | Descripción |
|---|---|---|
| 1 | Formulario de atención | Formulario desplegable con campos: fecha, veterinario, motivo, diagnóstico, indicaciones |
| 2 | `toggleFormularioAtencion()` | Mostrar/ocultar formulario |
| 3 | `guardarNuevaAtencion()` | Guardar nueva atención en el array de la mascota |
| 4 | `mostrarFormularioAtencion()` | Mostrar botón solo a veterinario y admin |
| 5 | Variable `mascotaActualId` | Rastrear mascota seleccionada |

---

### Opción A: Completar Funcionalidades del Panel de Clínica

**Archivos modificados:** `clinica.html`, `script.js`

| # | Cambio | Descripción |
|---|---|---|
| 1 | Formulario de vacuna | Formulario desplegable con campos: nombre, fecha, próxima dosis, veterinario |
| 2 | Contenedor de vacunas | Sección para mostrar historial de vacunas |
| 3 | `toggleFormularioVacuna()` | Mostrar/ocultar formulario de vacunas |
| 4 | `guardarNuevaVacuna()` | Guardar nueva vacuna en el array de la mascota |
| 5 | `mostrarVacunas()` | Renderizar lista de vacunas |
| 6 | `mostrarFormularioVacuna()` | Mostrar botón solo a veterinario y admin |
| 7 | Vacunas en datos | Agregado array de vacunas a las 4 mascotas |
| 8 | Buscador funcional | Filtro por nombre de mascota o dueño en tiempo real |
| 9 | `buscarMascotas()` | Función de búsqueda con permisos |

---

## Funcionalidades por Completar

| Funcionalidad | Estado | Prioridad |
|---|---|---|
| Registrar atenciones | **Funcionando** | - |
| Registrar vacunas | **Funcionando** | - |
| Ver vacunas | **Funcionando** | - |
| Buscador | **Funcionando** | - |
| Editar mascota | Pendiente | Alta |
| Registrar citas | Pendiente | Media |
| Backend y persistencia | Pendiente | Baja (Fase 4) |

---

## Notas Técnicas

- **Autenticación:** Usa localStorage para persistir sesión
- **RBAC:** Implementado en frontend (pendiente de backend)
- **Datos:** Array en memoria (pendiente de base de datos)
- **Responsive:** Diseño adaptativo con media queries
- **Validación:** Básica en formularios (pendiente de mejorar)
