# FocusTask — Especificación de la API

Contrato de los servicios que implementa el backend (`http://localhost:3000/api` en desarrollo).

Los servicios del frontend (`src/**/services/service-*.ts`) llaman a `apiClient` (`src/core/lib/lib-api-client.ts`), que habla con el backend real. Este documento describe **exactamente** lo que el frontend envía y espera. (El antiguo mock en `localStorage` se eliminó al añadir la autenticación.)

---

## 1. Conexión

| Variable (`.env.local`) | Valor | Efecto |
|---|---|---|
| `VITE_API_URL` | p. ej. `https://api.focustask.app` o `/api` | Base de todas las rutas (por defecto `/api`). En desarrollo, Vite reenvía `/api` a `http://localhost:3000` (`server.proxy` en `vite.config.ts`). |

Convenciones del cliente (`src/core/lib/lib-api-client.ts`):

- Cuerpos y respuestas en **JSON** (`Content-Type: application/json`).
- Los parámetros de ruta van codificados con `encodeURIComponent`.
- Los parámetros de consulta con valor `undefined` no se envían.
- Respuesta `2xx` con cuerpo → se lee como JSON. Respuesta **`204`** → sin cuerpo (se espera en los `DELETE`).
- Todas las rutas salvo `/auth/*` (excepto `/auth/me` y `/auth/change-password`), `GET /push/public-key` y `GET /health` exigen la cabecera `Authorization: Bearer <accessToken>` (ver §9). Cada usuario solo ve y modifica sus propios datos.

### 1.1 Formato de error

Cualquier respuesta no `2xx` debe llevar este cuerpo; el frontend muestra `message` tal cual en un toast:

```json
{ "message": "La tarea no existe" }
```

| Código | Cuándo |
|---|---|
| `400` | El cuerpo no es un objeto JSON. |
| `401` | Falta el token, no es válido o ha caducado; credenciales incorrectas. |
| `404` | El recurso (tarea) no existe (o pertenece a otro usuario). |
| `409` | Ya existe una cuenta con ese email. |
| `422` | Validación: título vacío, categoría/prioridad no válidas, copia de datos no válida… |
| `429` | Demasiados intentos de login/registro/recuperación (límite por IP). |
| `500` | Error interno. |
| `0` | (Solo cliente) sin conexión con el servidor: «Sin conexión con el servidor». |

Los mensajes deben estar **en español** y ser aptos para mostrar al usuario.

---

## 2. Resumen de servicios

| # | Servicio (frontend) | Método y ruta | Petición → Respuesta | Lo usa |
|---|---|---|---|---|
| 1 | `getTasks` | `GET /tasks` | query `GetTasksParams` → `Task[]` | Carga inicial de todas las pantallas |
| 2 | `getTask` | `GET /tasks/:id` | — → `Task` | (Definido, aún no usado; ver §4.2) |
| 3 | `createTask` | `POST /tasks` | `CreateTaskRequest` → `Task` | Formulario, alta rápida de Inicio |
| 4 | `updateTask` | `PATCH /tasks/:id` | `UpdateTaskRequest` → `Task` | Editar, completar, subtareas, posponer, archivar |
| 5 | `deleteTask` | `DELETE /tasks/:id` | — → `204` | Detalle, Lista |
| 6 | `duplicateTask` | `POST /tasks/:id/duplicate` | — → `Task` | Detalle |
| 7 | `getSettings` | `GET /settings` | — → `Settings` | Arranque de la app |
| 8 | `updateSettings` | `PATCH /settings` | `Partial<Settings>` → `Settings` | Ajustes (tema, acento, interruptores) |
| 9 | `exportData` | `GET /data/export` | — → `DataBackup` | Ajustes: exportar JSON/CSV, copia local |
| 10 | `importData` | `POST /data/import` | `DataBackup` → `ImportDataResult` | Ajustes: importar, restaurar copia local |
| 11 | `resetData` | `DELETE /data` | — → `204` | Ajustes: «Restablecer todo» |
| 12 | `getCategories` | `GET /categories` | — → `Category[]` | Selector de categoría, filtros, gestión de categorías |
| 13 | `createCategory` | `POST /categories` | `CreateCategoryRequest` → `Category` | Gestión de categorías |
| 14 | `updateCategory` | `PATCH /categories/:id` | `UpdateCategoryRequest` → `Category` | Renombrar, cambiar color/icono, reordenar |
| 15 | `deleteCategory` | `DELETE /categories/:id` | — → `204` | Gestión de categorías |

**Prioridad para el backend:** 1, 3, 4, 5, 7 y 8 son imprescindibles para usar la app; 6, 9, 10 y 11 para Detalle y Ajustes; 2 es opcional hoy.

---

## 3. Modelos de datos

Fuente: `src/modules/tasks/types/task.ts`, `src/core/types/settings.ts`, `src/modules/settings/types/data-backup.ts`.

### 3.1 Enumerados

| Tipo | Valores |
|---|---|
| `CategoryColor` | `"slate"`, `"indigo"`, `"emerald"`, `"amber"`, `"rose"`, `"sky"`, `"violet"`, `"orange"` (paleta cerrada; los valores visuales viven en el frontend) |
| `Priority` | `"high"`, `"medium"`, `"low"` (orden de mayor a menor) |
| `TaskRepeat` | `"none"`, `"daily"`, `"weekly"`, `"monthly"` |
| `ThemeMode` | `"light"`, `"dark"`, `"auto"` |
| `AccentColor` | `"indigo"`, `"emerald"`, `"violet"`, `"ocean"` |
| `TaskStatusFilter` | `"all"`, `"today"`, `"upcoming"`, `"completed"`, `"overdue"` |
| `TaskSort` | `"date-asc"`, `"priority-desc"`, `"alpha-asc"`, `"created-desc"` |

> Las categorías ya no son un enumerado: cada usuario tiene las suyas (ver §3.5).

### 3.2 `Task`

| Campo | Tipo | Notas |
|---|---|---|
| `id` | `string` | Único. Lo asigna el servidor. El frontend genera UUID v4 para subtareas nuevas (ver §4.4). |
| `title` | `string` | Obligatorio, no vacío, guardado con `trim()`. El formulario limita a **120** caracteres. |
| `description` | `string` | Puede ser `""`. Texto plano con saltos de línea. |
| `category` | `string \| null` | Id de una categoría del usuario (§3.5), o `null` = sin categoría. |
| `priority` | `Priority` | |
| `dueDate` | `string \| null` | Fecha **local** `YYYY-MM-DD`, o `null` si no tiene fecha. |
| `dueTime` | `string \| null` | Hora `HH:mm` (24 h), o `null`. Solo tiene sentido con `dueDate`. |
| `completed` | `boolean` | |
| `completedAt` | `string \| null` | ISO 8601. **Lo calcula el servidor** (ver §5.3). |
| `subtasks` | `Subtask[]` | Puede estar vacío. |
| `reminder` | `number \| null` | Minutos de antelación del aviso (5, 15, 30, 60, 1440 en la UI), o `null`. |
| `repeat` | `TaskRepeat` | Hoy solo se guarda (ver §7.6). |
| `archived` | `boolean` | Las archivadas no aparecen salvo que se pidan. |
| `createdAt` | `string` | ISO 8601. Lo asigna el servidor. |
| `updatedAt` | `string` | ISO 8601. Lo actualiza el servidor en cada cambio. |

`Subtask`:

| Campo | Tipo | Notas |
|---|---|---|
| `id` | `string` | Único dentro de la tarea. |
| `title` | `string` | No vacío. |
| `completed` | `boolean` | |

Ejemplo:

```json
{
  "id": "3e8f1f3d-09ba-4f33-b91b-ceb48448a758",
  "title": "Lanzamiento Sprint Q4: Arquitectura PWA offline y sincronización",
  "description": "Revisar Service Workers, fallback de IndexedDB y pruebas de carga local.",
  "category": "trabajo",
  "priority": "high",
  "dueDate": "2026-11-25",
  "dueTime": "18:30",
  "completed": false,
  "completedAt": null,
  "subtasks": [
    { "id": "a1b2c3", "title": "Compilar manifest.webmanifest con nuevos iconos", "completed": true },
    { "id": "d4e5f6", "title": "Desplegar a staging y ejecutar pruebas Lighthouse", "completed": false }
  ],
  "reminder": 15,
  "repeat": "none",
  "archived": false,
  "createdAt": "2026-11-22T09:14:03.120Z",
  "updatedAt": "2026-11-24T12:01:47.553Z"
}
```

### 3.3 `Settings`

| Campo | Tipo | Valor por defecto | Notas |
|---|---|---|---|
| `theme` | `ThemeMode` | `"auto"` | |
| `accent` | `AccentColor` | `"indigo"` | |
| `notifications` | `boolean` | `true` | El navegador pide permiso al activarlo. |
| `sound` | `boolean` | `true` | Chime al completar una tarea (lo hace el cliente). |
| `haptics` | `boolean` | `true` | Vibración al completar (lo hace el cliente). |
| `autoClean` | `boolean` | `true` | «Archivar y depurar completadas tras 30 días» (ver §7.5). |

### 3.4 `DataBackup` e `ImportDataResult`

```ts
interface DataBackup {
  version: 2           // se siguen aceptando copias version 1 (sin categorías)
  exportedAt: string   // ISO 8601
  categories: Omit<Category, 'taskCount'>[]   // solo en version 2
  tasks: Task[]        // todas, incluidas archivadas
  settings: Settings
}

interface ImportDataResult {
  imported: number     // tareas añadidas
  skipped: number      // tareas cuyo id ya existía (no se duplican)
  categoriesImported: number   // categorías nuevas añadidas (el cliente lo puede ignorar)
}
```

### 3.5 `Category`

Categorías **por usuario**. Al registrarse se crean las 4 por defecto, con ids fijos que coinciden con el antiguo enumerado:
`trabajo` (Trabajo, `slate`, `work`), `personal` (Personal, `indigo`, `person`), `salud` (Salud, `emerald`, `favorite`), `estudio` (Estudio, `amber`, `school`).

| Campo | Tipo | Notas |
|---|---|---|
| `id` | `string` | Slug para las 4 por defecto; UUID para las nuevas. Lo asigna el servidor. |
| `name` | `string` | 1–40 caracteres, guardado con `trim()`. Único por usuario sin distinguir mayúsculas ni tildes. |
| `color` | `CategoryColor` | |
| `icon` | `string \| null` | Nombre de Material Symbols (`[a-z0-9_]`, máx. 40), p. ej. `"work"`. |
| `order` | `number` | Posición en la lista (entero ≥ 0). |
| `taskCount` | `number` | Tareas **no archivadas** con esta categoría. Solo lectura. |
| `createdAt` | `string` | ISO 8601. |
| `updatedAt` | `string` | ISO 8601. |

Máximo **50** categorías por usuario.

---

## 4. Endpoints

### 4.1 `GET /tasks` — listar tareas

Query (todos opcionales; valores desconocidos se **ignoran**, no dan error):

| Parámetro | Tipo | Efecto |
|---|---|---|
| `status` | `TaskStatusFilter` | Filtra por estado relativo a hoy (ver §5.1). |
| `category` | `string` | Id de categoría: solo esa categoría. `none`: solo tareas sin categoría. Un id desconocido devuelve `[]`. |
| `priority` | `Priority` | Solo esa prioridad. |
| `q` | `string` | Busca en `title` + `description`, sin distinguir mayúsculas ni tildes (ver §5.4). |
| `sort` | `TaskSort` | Orden (ver §5.2). Por defecto `date-asc`. |
| `includeArchived` | `"true"` | Incluye archivadas. Sin él, se excluyen. |

Respuesta `200`: `Task[]` (array, puede estar vacío).

> **Uso real del frontend hoy:** una sola llamada `GET /tasks?includeArchived=true` al arrancar; filtra, agrupa y ordena en el cliente (`src/modules/tasks/hooks/use-tasks.ts`). El resto de parámetros forman parte del contrato y serán útiles si se pagina o se filtra en servidor (el cliente usa la misma lógica en `filterTasks`).

### 4.2 `GET /tasks/:id` — una tarea

Respuesta `200`: `Task`. `404` → `{ "message": "La tarea no existe" }`.

> Definido en el frontend pero sin uso: el detalle lee la tarea de la caché cargada en §4.1. Útil si en el futuro se abre un enlace directo sin cargar la lista.

### 4.3 `POST /tasks` — crear

Cuerpo `CreateTaskRequest`:

| Campo | Tipo | Obligatorio | Por defecto si falta |
|---|---|---|---|
| `title` | `string` | **sí** | — |
| `priority` | `Priority` | **sí** | — |
| `category` | `string \| null` | no | `null` (si viene un id, debe ser una categoría del usuario) |
| `description` | `string` | no | `""` |
| `dueDate` | `string \| null` | no | `null` |
| `dueTime` | `string \| null` | no | `null` |
| `subtasks` | `{ title: string; completed?: boolean }[]` | no | `[]` (el servidor asigna `id`; `completed` por defecto `false`) |
| `reminder` | `number \| null` | no | `null` |
| `repeat` | `TaskRepeat` | no | `"none"` |

El servidor completa: `id`, `completed: false`, `completedAt: null`, `archived: false`, `createdAt = updatedAt = ahora`; `title`, `description` y títulos de subtareas con `trim()`.

Ejemplo (alta rápida de Inicio):

```json
{ "title": "Llamar al proveedor", "category": "trabajo", "priority": "medium", "dueDate": "2026-11-24", "dueTime": "16:00" }
```

Respuesta: `200` o `201` con la `Task` creada completa.
Errores: `400` (cuerpo no es objeto), `422` «El título es obligatorio» / «Categoría no válida» (id que no existe para el usuario) / «Prioridad no válida».

> Validación del cliente, no exigida al servidor: al **crear**, la fecha no puede ser anterior a hoy. El servidor puede aceptarla (importaciones, otras zonas horarias).

### 4.4 `PATCH /tasks/:id` — actualizar

Cuerpo `UpdateTaskRequest`: **cualquier subconjunto** de `title`, `description`, `category`, `priority`, `dueDate`, `dueTime`, `completed`, `subtasks`, `reminder`, `repeat`, `archived`. Los campos ausentes no cambian. `completedAt`, `updatedAt`, `id` y `createdAt` **no** se aceptan del cliente.

Reglas (las mismas que aplica el cliente de forma optimista; `applyTaskChanges` en `src/modules/tasks/utils/util-apply-task-changes.ts`):

- `updatedAt = ahora` siempre.
- `category` acepta el id de una categoría del usuario (`422` «Categoría no válida» si no existe) o `null` para dejarla sin categoría.
- `title` se guarda con `trim()`; si viene, no puede quedar vacío (`422`).
- Si `completed` cambia: `true` → `completedAt = ahora`; `false` → `completedAt = null`. Si no cambia, `completedAt` se conserva.
- `subtasks` **reemplaza el array completo**. Las subtareas nuevas creadas al editar llegan con un `id` generado por el cliente (UUID v4 o `base36-aleatorio`); el servidor debe **aceptarlo y conservarlo** (o devolver la tarea con los ids definitivos: el cliente se queda con la respuesta).

Llamadas que hace el frontend:

| Acción | Cuerpo |
|---|---|
| Completar / reabrir | `{ "completed": true }` |
| Marcar subtarea | `{ "subtasks": [ …array completo… ] }` |
| Posponer a mañana (Inicio) | `{ "dueDate": "2026-11-25" }` (y «Deshacer» envía la fecha anterior) |
| Archivar / restaurar | `{ "archived": true }` |
| Guardar formulario de edición | todos los campos editables (ver `toUpdateTaskRequest`) |

Respuesta `200`: la `Task` actualizada completa (el cliente reemplaza su copia optimista por esta).
Errores: `400`, `404`, `422`. Si falla, el cliente revierte el cambio y muestra `message`.

### 4.5 `DELETE /tasks/:id` — eliminar

Elimina la tarea y sus subtareas. Respuesta **`204`** sin cuerpo. `404` si no existe.
El cliente pide confirmación antes; no hay «deshacer».

### 4.6 `POST /tasks/:id/duplicate` — duplicar

Sin cuerpo. Crea una copia con:

- `id` nuevo, `title` = `"<título original> (copia)"`.
- `completed: false`, `completedAt: null`, `archived: false`.
- `subtasks` con ids nuevos y todas `completed: false`.
- `createdAt = updatedAt = ahora`; el resto de campos igual que el original.

Respuesta `200`/`201`: la `Task` copia. `404` si el original no existe.

### 4.7 `GET /settings` — leer preferencias

Respuesta `200`: `Settings` completo. Si el usuario nunca guardó nada, devolver los valores por defecto de §3.3.

### 4.8 `PATCH /settings` — guardar preferencias

Cuerpo: `Partial<Settings>`. Se fusiona con lo guardado; **las claves desconocidas se ignoran**.
Respuesta `200`: `Settings` completo tras el cambio. `400` si el cuerpo no es un objeto.
Recomendado: `422` si un valor no pertenece a su enumerado o no es booleano.

El cliente aplica el cambio de forma optimista y lo revierte si la petición falla.

### 4.9 `GET /data/export` — exportar copia

Respuesta `200`: `DataBackup` con **todas** las categorías, **todas** las tareas (incluidas archivadas) y los ajustes actuales; `version: 2`, `exportedAt = ahora`.
El cliente genera a partir de ella el archivo `.json`, el `.csv` y la «copia local» del navegador.

### 4.10 `POST /data/import` — importar copia

Cuerpo: `DataBackup` (el cliente ya valida que sea JSON con `version: 1`, `tasks` array con `id`/`title`/`subtasks` y `settings` objeto).

Reglas:

- Se acepta `version: 1` (sin categorías) y `version: 2`. Antes de importar se crean las 4 categorías por defecto que falten.
- **v2:** las categorías cuyo `id` no existe se añaden; si su nombre coincide con una categoría existente, no se añade y sus tareas pasan a la existente.
- Una tarea cuya `category` no existe para el usuario se importa **sin categoría** (`null`).
- Las tareas cuyo `id` **ya existe se omiten** (no se duplican ni se sobrescriben).
- Las demás se añaden **tal cual** (conservan `id`, fechas y estado).
- Los `settings` de la copia **sobrescriben** los actuales (fusión clave a clave).

Respuesta `200`: `ImportDataResult`, p. ej. `{ "imported": 12, "skipped": 3, "categoriesImported": 1 }`.
`422` «El archivo no es una copia válida de Focus Task» si la estructura no es válida.
Tras responder, el cliente vuelve a pedir `GET /tasks` y `GET /settings`.

### 4.11 `DELETE /data` — restablecer todo

Borra **todas** las tareas y categorías, vuelve a crear las 4 categorías por defecto y devuelve los ajustes a los valores por defecto. Respuesta **`204`**.
(La «copia local» vive en el navegador y no se ve afectada.)

### 4.12 `GET /categories` — listar categorías

Respuesta `200`: `Category[]` ordenada por `order` (y `createdAt` como desempate), con `taskCount`.

```json
[
  { "id": "trabajo", "name": "Trabajo", "color": "slate", "icon": "work", "order": 0, "taskCount": 5,
    "createdAt": "2026-11-20T10:00:00.000Z", "updatedAt": "2026-11-20T10:00:00.000Z" },
  { "id": "0b6f…", "name": "Hogar", "color": "rose", "icon": "home", "order": 4, "taskCount": 0,
    "createdAt": "2026-12-03T09:12:00.000Z", "updatedAt": "2026-12-03T09:12:00.000Z" }
]
```

### 4.13 `POST /categories` — crear categoría

Cuerpo `CreateCategoryRequest`: `{ "name": "Hogar", "color": "rose", "icon": "home" }` (`icon` opcional, por defecto `null`).

El servidor asigna `id` (UUID), `order` = último + 1 y `taskCount: 0`. Respuesta **`201`** con la `Category`.
Errores: `400` (cuerpo no es objeto), `422` «El nombre es obligatorio» / «Color no válido» / «Icono no válido» / «Has alcanzado el máximo de 50 categorías», `409` «Ya existe una categoría con ese nombre».

### 4.14 `PATCH /categories/:id` — actualizar categoría

Cuerpo `UpdateCategoryRequest`: cualquier subconjunto de `name`, `color`, `icon` (`null` lo quita) y `order`. Las claves desconocidas se ignoran.
Respuesta `200`: la `Category` actualizada. Errores: `404` «La categoría no existe», `409` nombre duplicado, `422` validación.

> Reordenar: el cliente envía un `PATCH { "order": n }` por cada categoría que cambia de posición.

### 4.15 `DELETE /categories/:id` — eliminar categoría

Sus tareas (también las archivadas) pasan a `category: null`; no se borra ninguna tarea. Las categorías por defecto se pueden borrar como cualquier otra.
Respuesta **`204`**. `404` «La categoría no existe».

---

## 5. Reglas de negocio compartidas

Implementadas hoy en `src/modules/tasks/utils/` y usadas por el cliente. El backend debe replicarlas si filtra/ordena en servidor.

### 5.1 Estado de una tarea respecto a «hoy» (`getTaskStatus`)

| Estado | Condición (en este orden) |
|---|---|
| `completed` | `completed === true` |
| `someday` | sin `dueDate` |
| `overdue` | `dueDate < hoy` |
| `today` | `dueDate == hoy` |
| `upcoming` | `dueDate > hoy` |

Filtro `status` de `GET /tasks`: `all` = todas; `upcoming` = `upcoming` **+ `someday`**; el resto, el estado del mismo nombre. «Hoy» es la fecha **local del usuario** (ver §7.1).

### 5.2 Orden (`sortTasks`)

| `sort` | Criterio |
|---|---|
| `date-asc` | `dueDate` + `dueTime` ascendente; sin hora cuenta como `23:59`; sin fecha, al final. |
| `priority-desc` | `high` > `medium` > `low`; empate → `date-asc`. |
| `alpha-asc` | `title` alfabético, locale `es`, sin distinguir mayúsculas ni tildes. |
| `created-desc` | `createdAt` descendente. |

### 5.3 `completedAt`

Solo cambia cuando cambia `completed` (ver §4.4). Se usa para «Completada 08:45», la racha de días y el resumen semanal.

### 5.4 Búsqueda (`q`)

Se normaliza texto y consulta con `NFD` + eliminación de diacríticos + minúsculas + `trim`, y se comprueba `includes` sobre `title + " " + description`.

---

## 6. Qué calcula el cliente (no hace falta en la API)

Para que el backend no lo duplique: agrupación de la Lista (Vencidas / Hoy / Esta semana / Más adelante / Sin fecha / Completadas), contadores, progreso del día, racha, resumen semanal, «energía del día», filtros en URL, tema y acento aplicados, CSV, copia local, programación de recordatorios y sonido/vibración.

---

## 7. Decisiones y trabajo pendiente para el backend

### 7.1 Zona horaria de «hoy» ⚠️
`dueDate` es una fecha local sin zona. Si el servidor filtra por `status`, necesita la fecha local del usuario. Propuesta: aceptar `?today=YYYY-MM-DD` en `GET /tasks` (el cliente la puede enviar sin cambiar el resto del contrato) o guardar la zona horaria del usuario en `Settings`.

### 7.2 Autenticación y multiusuario ✅
Implementado: ver §9. Todos los recursos (tareas, ajustes, suscripciones push) pertenecen a un usuario. Nombre y avatar del perfil disponibles en `GET/PATCH /auth/me`.

### 7.3 CORS y despliegue
Si la API no comparte origen con el frontend, habilitar CORS para `GET, POST, PATCH, DELETE` y la cabecera `Content-Type`. Con `VITE_API_URL=/api` y un proxy en el mismo dominio no hace falta.

### 7.4 Notificaciones push (propuesta)
Hoy los recordatorios los programa el cliente con la app abierta o en segundo plano (y con la app cerrada se muestran al reabrirla, hasta 1 h tarde). Para avisos reales con la app cerrada hace falta Web Push:

| Propuesta | Método y ruta | Cuerpo |
|---|---|---|
| Clave pública VAPID | `GET /push/public-key` | → `{ "publicKey": "..." }` |
| Registrar suscripción | `POST /push/subscriptions` | `PushSubscriptionJSON` |
| Eliminar suscripción | `DELETE /push/subscriptions` | `{ "endpoint": "..." }` |

El servidor enviaría el aviso en `dueDate`+`dueTime` − `reminder` minutos (sin hora: 09:00 local), solo si la tarea sigue sin completar ni archivar y `settings.notifications` es `true`. El service worker ya abre la tarea al pulsar la notificación si `data.url` = `/tareas/<id>`.

### 7.5 Limpieza automática (`autoClean`)
Solo se guarda la preferencia. Propuesta: tarea diaria en servidor que, si `autoClean` es `true`, **archive** las tareas completadas hace más de 30 días (por `completedAt`). Decidir si además se eliminan definitivamente pasado un tiempo.

### 7.6 Tareas recurrentes (`repeat`)
Se guarda pero no tiene efecto. Decidir el comportamiento: p. ej., al completar una tarea con `repeat ≠ "none"`, crear la siguiente ocurrencia con `dueDate` + 1 día / 1 semana / 1 mes y las subtareas sin marcar. Puede hacerse dentro de `PATCH /tasks/:id` (y devolver la nueva tarea, lo que requeriría ampliar el contrato) o en un proceso aparte.

### 7.7 Validaciones recomendadas
- `dueDate` con formato `YYYY-MM-DD` válido; `dueTime` `HH:mm`; `dueTime` solo si hay `dueDate`.
- `title` ≤ 120 caracteres; `description` con un límite razonable (p. ej. 5 000).
- `reminder` entero ≥ 0 o `null`; `repeat` dentro del enumerado.
- `subtasks`: array de objetos con `id` y `title` no vacíos y `completed` booleano.
- `DataBackup` importado: validar cada tarea completa (no solo la forma general).

### 7.8 Rendimiento
El cliente carga todas las tareas de una vez. Con pocos cientos de tareas es suficiente; si crece, añadir paginación a `GET /tasks` (p. ej. `limit`/`cursor`) y que el cliente filtre en servidor con los parámetros de §4.1.

---

## 8. Checklist de pruebas con el backend

1. `.env.local` con `VITE_API_URL=/api` y el backend escuchando en `http://localhost:3000`.
2. Respetar el formato de error `{ "message" }` y los `204` en los `DELETE`.
3. Probar: registro/login/logout, recuperar y restablecer contraseña, crear/editar/completar/posponer/archivar/duplicar/eliminar, exportar/importar/restablecer, cambiar tema, editar perfil y cambiar contraseña.

---

## 9. Autenticación

Email + contraseña con **JWT**. El *access token* dura poco (15 min por defecto) y se envía en cada petición; el *refresh token* (30 días por defecto) sirve para obtener uno nuevo y **rota en cada uso**: el anterior deja de valer. Si se reutiliza un refresh token ya canjeado (posible robo), el servidor cierra todas las sesiones del usuario.

### 9.1 Modelos

```ts
interface User {
  id: string
  email: string          // guardado en minúsculas
  name: string           // puede ser ""
  avatarUrl: string | null
  createdAt: string      // ISO 8601
}

interface AuthResponse {
  user: User
  accessToken: string
  refreshToken: string
  expiresIn: number      // segundos de vida del accessToken
}
```

### 9.2 Endpoints

| Método y ruta | Auth | Cuerpo | Respuesta | Errores |
|---|---|---|---|---|
| `POST /auth/register` | — | `{ email, password, name? }` | `201 AuthResponse` | `409` «Ya existe una cuenta con ese email», `422` |
| `POST /auth/login` | — | `{ email, password }` | `200 AuthResponse` | `401` «Email o contraseña incorrectos» |
| `POST /auth/refresh` | — | `{ refreshToken }` | `200 AuthResponse` | `401` «La sesión ha caducado, vuelve a iniciar sesión» |
| `POST /auth/logout` | — | `{ refreshToken }` | `204` | (idempotente) |
| `GET /auth/me` | ✔ | — | `200 User` | `401` |
| `PATCH /auth/me` | ✔ | `{ name?, avatarUrl? }` | `200 User` | `401`, `422` |
| `POST /auth/change-password` | ✔ | `{ currentPassword, newPassword }` | `200 AuthResponse` | `401` «La contraseña actual no es correcta», `422` |
| `POST /auth/forgot-password` | — | `{ email }` | `204` siempre (no revela si el email existe) | `422` |
| `POST /auth/reset-password` | — | `{ token, newPassword }` | `204` | `422` «El enlace no es válido o ha caducado» |

Reglas:

- Contraseña: 8–128 caracteres. Nombre: ≤ 60. `avatarUrl`: URL `http(s)` o `null`.
- `change-password` y `reset-password` **cierran todas las sesiones**: los access tokens anteriores dejan de valer y los refresh tokens quedan revocados. `change-password` devuelve una sesión nueva para el dispositivo actual.
- Recuperación: el email contiene el enlace `<APP_URL>/restablecer-contrasena?token=…`, válido **1 hora** y de un solo uso. El frontend debe tener esa ruta y enviar `token` + `newPassword` a `/auth/reset-password`.
- Límites por IP (15 min): 10 intentos en login/registro/cambio de contraseña, 5 en recuperación → `429`.
- Al registrarse se crean los ajustes por defecto (§3.3) del usuario.

### 9.3 Implementación en el cliente ✅

1. **Tokens** (`src/core/lib/lib-token-storage.ts`): `accessToken` solo en memoria; `refreshToken` en `localStorage` si se marca «Recordar sesión» o en `sessionStorage` (solo esa pestaña) si no.
2. **Cabecera** (`src/core/lib/lib-api-client.ts`, único punto de red): `Authorization: Bearer <accessToken>` en cada petición. Si no hay accessToken en memoria (tras recargar) o le quedan menos de 30 s, se renueva **antes** de pedir.
3. **401 en ruta protegida**: un único `POST /auth/refresh` compartido por todas las peticiones en curso y un solo reintento. El refresh se serializa entre pestañas con Web Locks y relee el token del almacén, porque rota en cada uso. Si el refresh da `401`, se borran los tokens y se va al login.
4. **Logout**: `POST /auth/logout` con el `refreshToken` y se borran los tokens locales; en otras pestañas con «Recordar sesión» también se cierra.
5. **Rutas** (`src/core/routes/`): `RoutePrivate` (todo lo de la app) y `RoutePublic` (`/iniciar-sesion`, `/crear-cuenta`, `/recuperar-contrasena`). `/restablecer-contrasena?token=…` funciona con o sin sesión.
6. **Perfil**: `user.name` (o el email) y `user.avatarUrl` en la barra lateral, la barra superior y Ajustes → Cuenta (editar perfil, cambiar contraseña, cerrar sesión).
7. Push (§7.4): pendiente en el cliente; cuando se implemente, `POST/DELETE /push/subscriptions` irán por `apiClient` y llevarán `Authorization` automáticamente.
