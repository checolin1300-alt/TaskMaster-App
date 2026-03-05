# Task Management Web Application

Una aplicación moderna para gestionar tareas (To-Do List) utilizando React, TypeScript, Vite, Tailwind CSS y Supabase. Creada con enfoque en UI/UX dinámico e incluye funcionalidades de sincronización en tiempo real, colaboración y temas claros/oscuros.

## Tecnologías Utilizadas

- **Frontend**: React, TypeScript, Vite, Tailwind CSS, Lucide React, Recharts.
- **Backend / DB / Auth**: Supabase (PostgreSQL, Row Level Security, Realtime, Authentication).
- **Despliegue**: Vercel (SPA mode).

## Características

- Autenticación con email/contraseña.
- Operaciones CRUD de tareas.
- Sistema de categorías y fechas límite (overdue resaltado en rojo).
- Buscador y filtrado por estado (Pendiente/Completado).
- Tema Oscuro / Tema Claro.
- Colaboración: Compartir la lista con el email de otro usuario registrado.
- Gráficas de productividad interactivas.
- Persistencia y sincronización en tiempo real multidispositivo.

## Configuración y Variables de Entorno

1. Clona el proyecto.
2. Crea un archivo `.env` en la raíz de tu proyecto basándote en `.env.example`.
3. Establece tus credenciales de Supabase:
```env
VITE_SUPABASE_URL=tu_supabase_url
VITE_SUPABASE_ANON_KEY=tu_supabase_anon_key
```

### Configurar Supabase Backend

1. Crea un proyecto en [Supabase](https://supabase.com).
2. Dirígete al panel "SQL Editor", copia el contenido del archivo `database.sql` incluido en el proyecto y ejecútalo. Si esto tiene éxito, se crearán tus tablas y políticas de seguridad.
3. Asegúrate de habilitar el inicio de sesión con Email/Password en las opciones de "Authentication" -> "Providers".

## Cómo ejecutar localmente

1. Instala las dependencias:
   ```bash
   npm install
   ```
2. Ejecuta el servidor de desarrollo:
   ```bash
   npm run dev
   ```
3. Abre `http://localhost:5173` en tu navegador.

## Cómo desplegar en Vercel

1. Desde tu cuenta de Vercel, enlaza el repositorio en GitHub o sube tu código usando el CLI de Vercel.
2. Vercel detectará que es un proyecto Vite y aplicará configuraciones por defecto.
3. Asegúrate de añadir las Environment Variables (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`) en las opciones de Settings del proyecto en Vercel.
4. Las reescrituras para aplicaciones de una sola página (SPA) están cubiertas por el archivo incluido `vercel.json`.

**URL del Despliegue:** `[TU_URL_DE_VERCEL_AQUI]`
