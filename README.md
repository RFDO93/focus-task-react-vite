# FocusTask · Gestor de Tareas

Aplicación web progresiva (PWA) para organizar las tareas del día: lista de hoy con progreso, filtros y orden, subtareas, recordatorios con notificaciones, temas claro/oscuro y atajos de teclado.

Es el **frontend** del proyecto. Consume una API REST con autenticación JWT (por defecto en `http://localhost:3000/api`).

## Tecnologías

- [React 19](https://react.dev) con [React Compiler](https://react.dev/learn/react-compiler)
- [Vite 8](https://vite.dev) + [TypeScript 6](https://www.typescriptlang.org)
- [Tailwind CSS 4](https://tailwindcss.com)
- [React Router 8](https://reactrouter.com)
- [vite-plugin-pwa](https://vite-pwa-org.netlify.app) + Workbox (instalable, funciona sin conexión, aviso de nueva versión)
- ESLint 10 con `typescript-eslint` y reglas de React Hooks

## Requisitos

- Node.js 24 o superior
- pnpm 11 o superior
- El backend de FocusTask en marcha en `http://localhost:3000`

## Puesta en marcha

```bash
pnpm install
cp .env.example .env.local   # opcional: solo si quieres cambiar la URL de la API
pnpm dev
```

La app queda en `http://localhost:5173`. Las peticiones a `/api` las reenvía Vite al backend (`server.proxy` en `vite.config.ts`), así que en desarrollo no hace falta configurar CORS.

## Scripts

| Comando        | Qué hace                                                 |
| -------------- | -------------------------------------------------------- |
| `pnpm dev`     | Servidor de desarrollo con HMR                           |
| `pnpm build`   | Comprueba tipos (`tsc -b`) y genera la build en `dist/`  |
| `pnpm preview` | Sirve la build de `dist/` (también con proxy a `/api`)   |
| `pnpm lint`    | Ejecuta ESLint sobre todo el proyecto                    |

> El service worker de la PWA solo se registra en la build: para probar la instalación o el modo sin conexión usa `pnpm build && pnpm preview`.

## Variables de entorno

| Variable       | Por defecto | Descripción                                                                                   |
| -------------- | ----------- | --------------------------------------------------------------------------------------------- |
| `VITE_API_URL` | `/api`      | URL base de la API. Usa `/api` con el proxy de Vite o una URL absoluta (p. ej. `https://api.focustask.app`). |

Copia `.env.example` a `.env.local`. Los archivos `.env*` no se suben al repositorio, salvo la plantilla.

## Pantallas

| Ruta                       | Pantalla                                         |
| -------------------------- | ------------------------------------------------ |
| `/`                        | Inicio: tareas de hoy, progreso y resumen semanal |
| `/tareas`                  | Lista completa con filtros, búsqueda y orden     |
| `/tareas/nueva`            | Crear tarea                                      |
| `/tareas/:id`              | Detalle de una tarea                             |
| `/tareas/:id/editar`       | Editar tarea                                     |
| `/categorias`              | Categorías (próximamente)                        |
| `/ajustes`                 | Cuenta, tema, PWA, datos (exportar/importar/restablecer) |
| `/componentes`             | Catálogo de componentes de la interfaz           |
| `/iniciar-sesion`          | Inicio de sesión                                 |
| `/crear-cuenta`            | Registro (desactivado por ahora, ver `REGISTRATION_ENABLED`) |
| `/recuperar-contrasena`    | Solicitar recuperación de contraseña             |
| `/restablecer-contrasena`  | Nueva contraseña desde el enlace del email       |

## Atajos de teclado

| Atajo              | Acción                                |
| ------------------ | ------------------------------------- |
| `N`                | Crear nueva tarea                     |
| `⌘ / Ctrl + K`     | Búsqueda universal                    |
| `/`                | Buscar en la lista de tareas          |
| `Z`                | Alternar modo Zen                     |
| `Espacio`          | Marcar la tarea con foco              |
| `⌘ / Ctrl + Enter` | Guardar el formulario de tarea        |
| `Esc`              | Cerrar diálogos y limpiar búsquedas   |

## Estructura

```
src/
├── core/        # Infraestructura de la app: rutas, layout, auth, ajustes, cliente API, PWA
├── shared/      # Componentes de UI genéricos (botón, diálogo, toast…), hooks y tipos reutilizables
├── modules/     # Funcionalidades por dominio
│   ├── auth/        # Login, registro y recuperación de contraseña
│   ├── home/        # Pantalla de inicio
│   ├── tasks/       # Lista, detalle y formulario de tareas
│   ├── categories/
│   ├── settings/
│   └── showcase/    # Catálogo de componentes
├── app.tsx
└── main.tsx
```

Cada módulo se organiza en `components/`, `constants/`, `hooks/`, `page/`, `services/`, `types/` y `utils/`, con un `index.ts` por carpeta. Los datos siguen el flujo **servicio → hook → página/componente**: los servicios (`service-*.ts`) llaman a `apiClient` (`src/core/lib/lib-api-client.ts`), los hooks gestionan estado y efectos, y los componentes solo pintan.

### Alias de importación

| Alias       | Ruta            |
| ----------- | --------------- |
| `@/*`       | `src/*`         |
| `@core/*`   | `src/core/*`    |
| `@shared/*` | `src/shared/*`  |
| `@modules/*`| `src/modules/*` |

Están definidos tanto en `vite.config.ts` como en `tsconfig.app.json`; si añades uno, mantén ambos sincronizados.

### Convenciones

El proyecto sigue la skill `vite-react-typescript-conventions` (`.claude/skills/`):

- Archivos en kebab-case con prefijo por tipo: `component-*`, `page-*`, `use-*`, `service-*`, `util-*`, `constant-*`, `list-*`, `map-*`.
- Los componentes compartidos llevan el prefijo `Component` en su nombre (`ComponentButton`, `ComponentDialog`…).
- Los tipos viven en `types/`, nunca junto al componente.

## Documentación

- [`api-servicios.md`](../focus-task-node-express/api-servicios.md) (vive en el repo del backend, `focus-task-node-express`): contrato completo de la API (modelos, endpoints, errores, autenticación y reglas de negocio).
- [`docs/plan-pantallas.md`](docs/plan-pantallas.md): plan de implementación de las pantallas a partir de los diseños de Stitch.
