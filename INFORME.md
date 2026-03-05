# Proyecto Final: Gestor de Tareas Full-Stack

## 1. Descripción de la Arquitectura

La aplicación está construida utilizando una arquitectura de cliente-servidor tradicional adaptada a tecnologías serverless mediante Supabase.

**Frontend (Cliente)**
- React.js utilizando Vite para el empaquetamiento y carga rápida.
- Tailwind CSS para diseño y estilos (UI).
- React Router DOM para el enrutamiento y la navegación por páginas (como login y dashboard).
- Jerarquía de estados centralizados con Context API (AuthContext para los usuarios y TaskStore con Zustand/Hooks para las tareas).

**Backend (BaaS - Backend as a Service)**
- **Supabase** se encarga de:
  - Base de Datos (PostgreSQL): Almacena las tablas de `users` (por defecto de Supabase Auth), `tasks` y `shared_lists`.
  - Autenticación: Registro e inicio de sesión seguro usando email y contraseña.
  - Seguridad (RLS): Row Level Security asegura que un usuario solo pueda leer/editar sus propias tareas o las que le han sido compartidas directamente.
  - Sincronización en Tiempo Real: Mediante WebSockets que escuchan los cambios en las tablas.

```text
[Cliente Web (React + TS)] <---(HTTP Requests)---> [Auth Service (Supabase)]
         ^                 <---(Suscripción WS)---> [Realtime (Supabase)]
         |
  (Consultas SQL)
         V
[API REST / PostgREST] <-------------------------> [Base de Datos PostgreSQL]
```

## 2. Implementación de Tiempo Real (Real-Time Sync)

La sincronización en tiempo real se logró utilizando las suscripciones a eventos de Supabase (`supabase.channel`). 

- Al montar el componente del listado de tareas (o a nivel de un store global), nos suscribimos a la tabla `tasks`.
- La suscripción escucha eventos `INSERT`, `UPDATE` y `DELETE`.
- Cuando otra ventana interactúa con la base de datos (por ejemplo, el usuario cambia en la web del móvil el estado de una tarea a "completado"), el evento `UPDATE` viaja por WebSocket y notifica al cliente de React.
- El cliente intercepta este cambio y actualiza el estado local (por ejemplo usando en React `setTasks`, iterando el anterior estado e inyectando la tarea actualizada). Esto permite que todos los dispositivos logueados a la misma cuenta vean cómo cambian las tareas por arte de magia y sin necesidad de recargar la página.

## 3. Capturas de Pantalla y Demostración

*Nota: Reemplaza estas rutas con enlaces reales o imágenes del sistema una vez lo pruebes localmente.*

- **Login / Registro:**
  ![Login Screen Placeholder](login.png)

- **Dashboard Principal:**
  ![Dashboard Placeholder](dashboard.png)

- **Creación de Tareas / Compartir:**
  ![Add Task Placeholder](add-task.png)

## 4. Dificultades y Soluciones durante el Desarrollo

- **Problema con las Políticas RLS en Listas Compartidas**: Configurar los accesos correctos cuando hay colaboración puede ser complejo (que el dueño y el invitado puedan ver).
  - *Solución*: Modificar las políticas usando `auth.uid() = user_id` o verificando el correo del usuario actual frente a una tabla `shared_lists` mediante `in (select...)` para ampliar el nivel de visibilidad.
- **Sincronización en Tiempo Real perdiendo estado local**: A veces los eventos en tiempo real pueden interferir con la UX si no se maneja bien React State.
  - *Solución*: Se unificó el origen de la verdad; toda mutación local va primero a Supabase y la UI se actualiza de manera optimista o mediante el canal en tiempo real para mantener total sincronía sin sobreescrituras.
