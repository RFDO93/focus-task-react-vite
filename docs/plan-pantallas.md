# Plan: pantallas de Stitch → React

Proyecto Stitch: **Gestor de Tareas PWA** (`324110161862035267`).
Base ya construida: tokens en `src/core/assets/css/global.css`, componentes genéricos en `src/shared/components/` y los del dominio en `src/modules/tasks/components/`.
**Alcance: solo frontend.** Sin backend; los datos pasan por servicios con contrato REST atendidos por un mock local (ver paso 2).
**Sin tests en este plan.** No se instala test runner ni se escriben tests en ningún paso; los tests se harán aparte, por separado.
Convenciones: skill `vite-react-typescript-conventions` (archivos kebab-case, prefijo `component-`, tipos en `types/`, servicios → hooks → páginas).

## Pantallas en Stitch

| Pantalla | Variantes en Stitch | Ruta propuesta |
|---|---|---|
| Inicio – Tareas de Hoy y Progreso | desktop claro/oscuro, móvil | `/` |
| Lista Completa – Filtros y Organización | desktop claro/oscuro, móvil | `/tareas` |
| Formulario de Tarea y Vista de Detalle | desktop claro/oscuro, móvil (crear/editar) | `/tareas/:id`, `/tareas/nueva`, `/tareas/:id/editar` |
| Ajustes – Tema y Preferencias PWA | desktop claro/oscuro | `/ajustes` |

Todas comparten el mismo esqueleto: barra lateral fija de 288px (desktop), barra superior con buscador y botón "Nueva Tarea", y barra inferior con FAB central (móvil).

---

## Paso 1 — Completar componentes que faltan ✅ (hecho)

Componentes que aparecen en las pantallas (ya creados en `src/shared/components/`):

- **`Icon`**: Stitch usa *Material Symbols Outlined*. Cargar la fuente en `index.html` y crear `<Icon name="wb_sunny" filled? />`.
- **`Dialog` / `Sheet`**: sobre `<dialog>` nativo (alta rápida, confirmar borrado, formulario como hoja en móvil).
- **`Toast`**: aviso "Tarea actualizada en almacenamiento local".
- **`Chip` seleccionable**: chips de categoría, de fecha rápida (Hoy / Mañana / Fin de semana) y pills de estado.
- **`ProgressRing`**: anillo SVG de progreso (Inicio y Lista).
- **`Avatar`**, **`Kbd`** (atajos de teclado), **`EmptyState`**.
- Ampliar **`SegmentedControl`** con iconos y color por opción (selector de prioridad Alta/Media/Baja).

## Paso 2 — Modelo de datos y capa de servicios simulada ✅ (hecho)

> **Alcance: solo frontend.** No se construye backend. Los servicios se escriben **como si la API REST existiera**
> (asíncronos, con contratos de petición/respuesta tipados), pero por ahora los atiende un **adaptador mock** que
> guarda en `localStorage`. Cuando exista el backend, solo se cambia el adaptador; hooks, páginas y componentes no se tocan.

**Tipos de dominio** — `src/modules/tasks/types/task.ts`: `Task` con `id`, `title`, `description`, `category`,
`priority`, `dueDate`, `dueTime`, `completed`, `completedAt`, `subtasks[]`, `reminder`, `repeat`
(`none|daily|weekly|monthly`), `archived`, `createdAt`, `updatedAt`.

**Contratos de la API** (lo que el backend tendrá que implementar; especificación completa en [`api-servicios.md`](../../focus-task-node-express/api-servicios.md), en el repo del backend):

| Servicio (`service-*.ts`) | Endpoint futuro | Petición → Respuesta |
|---|---|---|
| `getTasks` | `GET /tasks?status=&category=&priority=&q=&sort=` | `GetTasksParams` → `Task[]` |
| `getTask` | `GET /tasks/:id` | `id` → `Task` |
| `createTask` | `POST /tasks` | `CreateTaskRequest` → `Task` |
| `updateTask` | `PATCH /tasks/:id` | `UpdateTaskRequest` → `Task` |
| `deleteTask` | `DELETE /tasks/:id` | `id` → `void` |
| `duplicateTask` | `POST /tasks/:id/duplicate` | `id` → `Task` |
| `getSettings` | `GET /settings` | → `Settings` |
| `updateSettings` | `PATCH /settings` | `Partial<Settings>` → `Settings` |
| `exportData` | `GET /data/export` | → `DataBackup` |
| `importData` | `POST /data/import` | `DataBackup` → `ImportResult` |
| `resetData` | `DELETE /data` | → `void` |

**Archivos** (según la skill: servicio → hook → página/componente):
- `src/core/config/config-api.ts` → `API_CONFIG` (`mode: 'mock' | 'http'`, `baseUrl` desde `VITE_API_URL`, `mockLatencyMs`).
- `src/core/lib/lib-api-client.ts` → `apiClient` con `get/post/patch/delete`. Hoy delega en el mock; mañana en `fetch`.
- `src/core/lib/lib-mock-api.ts` → `mockApi`: enruta `método + ruta` a handlers que leen/escriben `localStorage`,
  con latencia simulada y errores tipados (`ApiError` con `status` y `message`, p. ej. 404 o 422).
- `src/mocks/` (alias `@mocks`) → **backend simulado**: handlers por recurso (`handlers/handler-tasks.ts`, `handler-settings.ts`, `handler-data.ts`), `mock-db.ts` (localStorage `focus-task:mock-db:v1`), seed y validación. Se carga con import dinámico solo en modo `mock`; al tener backend se borra.
- `src/core/types/api.ts` → `ApiError`, `ApiMethod`.
- `src/modules/tasks/services/service-get-tasks.ts`, `service-create-task.ts`, … (uno por operación) que solo llaman a `apiClient`.
- `src/modules/tasks/types/service-*.ts` → los DTO de cada servicio.
- `src/core/services/service-get-settings.ts`, `service-update-settings.ts`, `service-export-data.ts`, `service-import-data.ts`, `service-reset-data.ts` (generales de la app).
- Seed del mock con las tareas que aparecen en Stitch, para comparar visualmente.

**Estado y hooks:**
- `src/core/store/store-tasks.ts` → `useStoreTasks` (Context + `useReducer`) como caché en memoria de lo que devuelven los servicios.
- Hooks del módulo que orquestan servicio + store + estados `loading / error / empty`:
  `use-tasks.ts`, `use-task.ts`, `use-task-mutations.ts` (crear, actualizar, completar, borrar con actualización optimista y rollback si falla).
- Utilidades puras (preparadas para testear más adelante, cuando se hagan los tests aparte) en `src/modules/tasks/utils/`: `util-filter-tasks.ts`, `util-group-tasks.ts`,
  `util-task-progress.ts`, `util-weekly-stats.ts`, `util-task-streak.ts`.
- Las páginas y componentes **nunca** importan `service-*` directamente.

## Paso 3 — Tema y preferencias ✅ (hecho)

- Preferencias: `theme` (`light|dark|auto`), `accent`, `notifications`, `sound`, `haptics`, `autoClean`, leídas y guardadas con `getSettings` / `updateSettings` (mock en `localStorage`).
- `src/core/context/provider-settings.tsx` + `use-settings.ts`.
- `use-theme.ts`: aplica `.dark` en `<html>`; en `auto` escucha `matchMedia('(prefers-color-scheme: dark)')`. El tema se aplica también antes del primer render (script inline en `index.html`) para evitar el parpadeo.

Hecho así:
- `core/context/context-settings.ts` + `provider-settings.tsx` → `SettingsProvider` envuelve la app en `main.tsx`.
- `core/hooks/use-settings-state.ts` (carga + actualización optimista con reversión), `use-settings.ts` (consumo), `use-theme.ts` y `use-prefers-dark.ts` (`useSyncExternalStore` sobre `matchMedia`).
- Acento: `data-accent` en `<html>`; los overrides de `--primary*` y `--focus-ring` por acento (claro y oscuro) están en `global.css`.
- Copia local del tema en `localStorage` (`THEME_STORAGE_KEY = 'focus-task:theme'`, `core/lib/lib-theme-storage.ts`), independiente del mock; la lee el script inline de `index.html`.
- La vitrina (`use-showcase-page.ts`) ya cambia el tema a través de `useSettings`.

## Paso 4 — Routing y layout (`react-router` ya instalado) ✅ (hecho)

- `src/core/routes/` con las rutas de la tabla; páginas en `src/modules/<módulo>/page/page-*.tsx`.
- `src/core/components/component-layout.tsx` con:
  - **`Sidebar`** (≥ lg): logo, tarjeta "Hoy, Plan Activo", navegación (Hoy, Todas las Tareas, Categorías, Ajustes) con contadores, estado PWA y perfil.
  - **`TopBar`**: buscador con ⌘K, chip de fecha, botón "Nueva Tarea", notificaciones y avatar.
  - **`BottomNav`** (< lg): 4 enlaces y FAB central.
- Atajos globales: `N` (nueva tarea), `⌘K` (buscar), `Z` (modo Zen).

Hecho así:
- Rutas en `core/routes/route-app.tsx` (`createBrowserRouter` + `RouterProvider` de `react-router/dom`); paths en `MAP_ROUTE_PATH`. `/categorias` es la gestión de categorías del usuario (ver [`plan-categorias-frontend.md`](../../plan-categorias-frontend.md)); la vitrina vive en `/componentes` solo en desarrollo (carga diferida).
- Páginas provisionales en `modules/{home,tasks,settings,categories}/page/`; se sustituyen en los pasos 5–8.
- Layout en `core/components/`: `ComponentLayout`, `ComponentSidebar` (+ `ComponentSidebarLink`, `ComponentPwaStatus`, `ComponentLogo`), `ComponentTopBar`, `ComponentBottomNav` (+ `ComponentBottomNavLink`) y `ComponentRouteError` (404 y errores).
- Hooks: `use-layout.ts` (orquestación), `use-global-shortcuts.ts`, `use-nav-counts.ts`, `use-top-bar-search.ts` (Enter → `/tareas?q=`), `use-online-status.ts`.
- Modo Zen provisional: `Z` oculta la barra lateral; las páginas leen `{ zenMode, toggleZen }` con `useOutletContext<LayoutOutletContext>()`.
- Perfil fijo en `USER_PROFILE` ("Mi Espacio") y logo con icono, sin las imágenes temporales de Stitch.

## Paso 5 — Pantalla Inicio (`/`) ✅ (hecho)

Columna principal (8/12):
1. Saludo ("¡Buenos días, …!"), fecha, número de tareas restantes y botón "Modo Concentración".
2. Tarjeta de progreso: `ProgressRing` (%), racha, comparación con ayer, "5 de 8 tareas logradas", frase, indicador "Energía del día".
3. Filtros Todas / Pendientes / Completadas con contadores y selector de orden ("Prioridad & Hora").
4. Lista de `TaskCard` con acciones Posponer y Opciones; metadatos #categoría, hora, adjuntos, lugar.
5. Pie de lista "Has planificado conscientemente tus prioridades".

Panel derecho (4/12, solo desktop): Resumen semanal (gráfico de barras L–D), tarjeta de inspiración con imagen y atajos de teclado.
Además: FAB "Nueva Tarea" y diálogo de alta rápida (título, categoría, prioridad, hora).

Hecho así (módulo `modules/home/`):
- `page-home.tsx` compone; `use-home-page.ts` reúne datos y acciones; `use-home-quick-add.ts` gestiona el diálogo de alta rápida.
- Componentes: `HomeGreeting`, `HomeProgressCard` (+ `HomeEnergyMeter`), `HomeTaskFilters`, `HomeTaskList` (+ `HomeTaskItem`), `HomeWeeklySummary`, `HomeInspirationCard`, `HomeShortcutsCard`, `HomeQuickAddDialog`.
- Lista de Hoy = tareas con fecha hoy + vencidas sin completar + completadas hoy; pendientes primero. Orden: Prioridad & Hora / Hora / Alfabético.
- Acciones por tarea: completar, posponer a mañana (toast con «Deshacer») y ver detalle.
- Modo Zen: oculta la tarjeta de progreso y el panel derecho, y deja solo lo urgente (alta prioridad o vencido).
- Métricas reales: racha, % vs ayer, energía del día, resumen semanal y frase del día (`LIST_FOCUS_QUOTE`).
- El FAB "Nueva Tarea" solo aparece en desktop (en móvil ya está el + de la barra inferior). La tarjeta de inspiración usa un fondo ilustrado en lugar de la imagen temporal de Stitch.
- Cambios de apoyo: `TaskCard` acepta `clampDescription`; `ComponentCheckbox` deja pasar el clic al `<input>`; los toasts en desktop salen arriba a la derecha para no tapar el FAB.

## Paso 6 — Lista completa (`/tareas`) ✅ (hecho)

1. Cabecera: título, "N activas" y anillo "Semana productiva".
2. Pills de estado: Todas, Hoy, Próximas, Completadas, Vencidas (con contadores).
3. Buscador con botón para limpiar.
4. Chips de categoría, `Select` de prioridad y `Select` de orden.
5. Barra "Filtros aplicados · Restablecer todos".
6. Secciones agrupadas (Vencidas, Hoy, Esta semana, Más adelante, Completadas), con acciones Editar, Ver detalle y Eliminar en cada tarea.
- Guardar los filtros en `useSearchParams`, para que la URL se pueda compartir y funcione el botón Atrás.

Hecho así (módulo `modules/tasks/`):
- `page-tasks.tsx` + `use-tasks-page.ts`; filtros en la URL con `use-task-list-filters.ts`: `?estado=&categoria=&prioridad=&q=&orden=&archivadas=1` (los valores por defecto no se escriben).
- El texto de búsqueda reemplaza la entrada del historial; el resto de filtros añade una (Atrás deshace el último filtro). El buscador de la barra superior y Atrás/Adelante sincronizan el campo de la lista.
- Componentes: `TasksListHeader` (activas + anillo "Semana productiva"), `TaskFiltersToolbar`, `TaskActiveFiltersBar`, `TaskGroupSection`, `TaskListItem`, `TasksEmptyState`, `TasksListFooter`.
- Secciones: Vencidas, Hoy, Esta semana, Más adelante, Sin fecha y Completadas (plegada salvo al filtrar por ella). El orden elegido se aplica dentro de cada sección (`groupTasks(tasks, todayKey, sort)`).
- Contadores de las pills según categoría, prioridad y búsqueda. Chip "Archivadas" para ver y restaurar las archivadas.
- Acciones por tarea: completar, editar, ver detalle y eliminar (con confirmación). Atajo `/` para buscar.
- Nuevo `ComponentCompactSelect` en `shared/components`, reutilizado en Inicio y en el formulario. `isTypingTarget` pasa a `core/utils`.

## Paso 7 — Detalle y formulario de tarea ✅ (hecho)

**Detalle** (`/tareas/:id`):
- Badges de categoría y prioridad; acciones Duplicar, Eliminar y Editar.
- Título con checkbox y descripción.
- Franja de métricas: Límite, Tiempo restante, Aviso PWA.
- Checklist de subtareas con `ProgressBar` y contador "3 de 5 listas".
- Pie con fecha de creación e ID, y franja con Archivar / Eliminar.

**Formulario** (`/tareas/nueva`, `/tareas/:id/editar`):
- Título (requerido) y descripción.
- Chips de fecha rápida, más campos de fecha y hora.
- Prioridad con selector segmentado y categoría con chips.
- `Switch` de recordatorio y `Select` de repetición.
- Botones Descartar / Guardar Tarea; `⌘+Enter` guarda. Toast de confirmación.

**Disposición**: en desktop (xl), detalle (7 col) y formulario (5 col) lado a lado, como en Stitch; en móvil el formulario es una pantalla completa (`Sheet`).
- Validación: título obligatorio y fecha no anterior a hoy (al crear).

Hecho así (módulo `modules/tasks/`):
- Páginas: `page-task-detail.tsx` (`use-task-detail-page.ts`) y `page-task-form.tsx` (`use-task-form-page.ts`), que monta `TaskEditor` con `key` por tarea; el estado del formulario vive en `use-task-form.ts`.
- Detalle: `TaskDetailCard` (+ `TaskMetricsStrip`, `TaskSubtaskChecklist`), `TaskDetailActions` (Archivar/Restaurar con «Deshacer», Eliminar) y `TaskDeleteDialog`. Duplicar abre la copia; eliminar vuelve a `/tareas`.
- Formulario: `TaskForm` (+ `TaskDateField`, `TaskCategoryPicker`, `TaskFormSubtasks`, `TaskFormOptions`). En xl, vista previa en vivo a la izquierda (`buildPreviewTask`); en móvil, botones fijos sobre la barra inferior.
- Recordatorio con antelación configurable (5 min – 1 día); subtareas editables en el formulario; ⌘/Ctrl+Enter guarda.
- Cambios sin guardar: `useBlocker` + `TaskLeaveDialog` (cubre Descartar, Atrás y cualquier enlace).
- Selector Editar / Vista de Detalle en la cabecera (`TaskPageHeader`), estados de carga/404 en `TaskPageStatus`.
- Apoyo: `useNow` (core/hooks), `formatRelativeTime` (core/utils); inputs de fecha, hora y subtarea con `aria-label` fijo.

## Paso 8 — Ajustes (`/ajustes`) ✅ (hecho)

Columna principal (8/12):
1. **Aspecto y Tema**: 3 tarjetas con miniatura (Claro / Oscuro / Automático) y selector de color de acento.
2. **Gestión de Datos** (vía `exportData` / `importData` / `resetData`): Exportar (JSON/CSV), Importar copia (sin duplicar por `id`), Backup local, `Switch` de limpieza automática a los 30 días, zona de peligro "Restablecer Todo" con diálogo de confirmación.

Columna lateral (4/12):
3. **PWA & Ergonomía**: estado de instalación, almacenamiento usado (`navigator.storage.estimate()`), "Comprobar actualizaciones" e interruptores de notificaciones, sonido y háptica (`navigator.vibrate`).
4. **Acerca de**: versión, motor de persistencia, privacidad, licencia.

Hecho así (módulo `modules/settings/`):
- `page-settings.tsx` con tres hooks: `use-settings-page.ts` (tema, acento, interruptores), `use-data-management.ts` (exportar/importar/copia local/restablecer) y `use-pwa-status.ts` (instalación, almacenamiento, actualizaciones).
- Tema y acento con tarjetas/muestras accesibles (radios). Se aplican al instante y persisten (`useSettings`).
- Datos: exportar JSON (copia completa) o CSV (UTF-8 con BOM, protegido frente a fórmulas); importar JSON validado (`parseDataBackup`) sin duplicar por `id`; copia local en `localStorage` (`focus-task:local-backup`) con «Restaurar»; restablecer con confirmación (la copia local se conserva). Tras importar o restablecer se recargan tareas y ajustes (`reload` nuevo en el contexto de ajustes).
- PWA: estado instalada / navegador y botón «Instalar app» (`beforeinstallprompt`, escuchado desde `main.tsx`), almacenamiento con `navigator.storage.estimate()`, «Comprobar actualizaciones» (sin service worker hasta el paso 10).
- Interruptores: notificaciones pide permiso al activarse; sonido reproduce un chime de prueba; háptica vibra si el dispositivo lo permite. (Que suenen/vibren al completar tareas queda para el paso 10.)
- «Limpieza automática» se guarda como preferencia; la depuración real corresponde al backend.
- Acerca de: versión real de `package.json` (`__APP_VERSION__` vía `define` en `vite.config.ts`) y guía de atajos en un diálogo.
- Rutas con carga diferida (`lazy`) salvo Inicio: el bundle inicial baja de 505 kB a 260 kB.

## Paso 9 — Modo oscuro y móvil ✅ (hecho)

- Comparar cada pantalla con su variante "(Modo Oscuro Fiel)" y ajustar los tokens de `.dark` donde no coincidan.
- Detectado en el paso 8: en oscuro `--surface-muted` (#1f2937) casi no se distingue de `--surface` (#1e293b); los paneles interiores (Ajustes, métricas del detalle, opciones del formulario) pierden contraste.
- Comparar con las vistas móviles (Inicio, Todas las Tareas, Crear/Editar) a 390px.

Hecho así:
- Tokens `.dark` alineados con Stitch "Modo Oscuro Fiel": fondo `#0b1326` → tarjetas `#131b2e` → paneles `#1b2438`, bordes `#26344d`, texto secundario `#94a3b8`. `--text-subtle` usa `#8291a7` (Stitch usa `#64748b`, que no llega a AA 4,5:1 sobre las tarjetas).
- En oscuro los paneles `bg-surface-muted` llevan un borde fino (regla en `global.css`) y la barra lateral, la superior y la inferior llevan borde en lugar de sombra, como en Stitch.
- Corregido al comparar: contador ilegible en la pestaña seleccionada del control segmentado (`bg-current/15`), anillo del chip seleccionado recortado por `overflow-x-auto` en la Lista, y cabecera del checklist partida en móvil.
- La variante móvil de Inicio en Stitch usa otra tipografía (mono) y otra navegación ("Enfoque"); se mantiene el diseño común para no romper la coherencia con escritorio.

## Paso 10 — PWA (opcional, después de las pantallas) ✅ (hecho)

- `vite-plugin-pwa`: manifest, iconos, service worker y caché offline.
- Notificaciones de recordatorio con la Notification API.
- Indicador real de "PWA Conectada (Offline OK)" con `navigator.onLine`.

Hecho así:
- `vite-plugin-pwa` (devDependency) + `workbox-window` (dependency, lo importa `virtual:pwa-register`). `registerType: 'prompt'`: al haber versión nueva aparece un toast «Actualizar» (`use-service-worker-toasts.ts`); «Comprobar actualizaciones» en Ajustes fuerza la búsqueda.
- Manifest en `vite.config.ts` (nombre, colores, accesos directos Nueva tarea / Todas las tareas). Iconos propios en `public/` (favicon SVG, 64/192/512, maskable 512, apple-touch 180).
- Caché offline: precache de la app (≈650 KB) + Google Fonts en caché de ejecución. Las fuentes de la primera visita se cachean en la siguiente carga con conexión.
- Estado real en la barra lateral: «PWA Conectada (Offline OK)» / «Sin conexión · modo offline» (`useServiceWorker` + `useOnlineStatus`).
- Recordatorios: `use-task-reminders.ts` programa notificaciones (24 h vista) mientras la app está abierta o en segundo plano; con la app cerrada el aviso se muestra al abrirla si han pasado menos de 1 h. No se repiten (`reminderLog` en localStorage). Al pulsar la notificación se abre la tarea (`public/sw-notifications.js`). Sin backend no hay push real.
- Sonido (chime Web Audio) y vibración al completar tareas, según Ajustes (`useTaskMutations`).

---

## Decisiones pendientes

- ~~**Pantalla "Categorías"**~~: resuelto — gestión de categorías en `/categorias` (ver [`plan-categorias-frontend.md`](../../plan-categorias-frontend.md)).
- ~~**Categoría "Proyectos"**~~: resuelto — cada usuario crea las categorías que quiera; las 4 de siempre llegan por defecto.
- **Nombre de usuario y avatar** ("Alex", "Mi Espacio"): ¿datos fijos o configurables en Ajustes?
- **Imágenes** (logo, avatar, foto de inspiración): las URLs de Stitch son temporales; hay que añadir recursos propios en `src/core/assets/img/` (estructurales) o `src/shared/assets/img/`.
- **"Modo Concentración / Zen"**: falta definir qué hace (ocultar el panel lateral y las tareas no urgentes).

## Orden recomendado

1 → 2 → 3 → 4 → **5 (Inicio)** → 7 (Formulario, necesario para crear tareas reales) → 6 (Lista) → 8 (Ajustes) → 9 → 10.

Cada paso termina con `pnpm build`, `pnpm lint` y una revisión visual contra la captura de Stitch.
**No se escriben tests ni se añade test runner** (Vitest, Testing Library, etc.) en ninguno de los pasos restantes: los tests se realizarán aparte.
