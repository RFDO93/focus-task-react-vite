# focus-task-react-vite — frontend de FocusTask

PWA de FocusTask: React 19 (con React Compiler), Vite 8, TypeScript, Tailwind CSS 4, React Router y vite-plugin-pwa.
El backend está en `../focus-task-node-express` (ver `../CLAUDE.md` para las reglas full-stack).

## Comandos (pnpm)

| Comando | Qué hace |
|---|---|
| `pnpm dev` | Servidor de Vite en :5173 (proxy `/api` → `http://localhost:3000`) |
| `pnpm build` | `tsc -b && vite build`: **córrelo al terminar un cambio** (es el typecheck) |
| `pnpm lint` | ESLint |
| `pnpm preview` | Sirve el build |

No hay tests automatizados: la verificación es `pnpm build` + `pnpm lint`.

## Estructura

```
src/
  main.tsx, app.tsx
  core/            transversal a la app
    lib/           lib-api-client.ts (ÚNICO punto de red: tokens, refresh, errores), lib-token-storage.ts…
    services/      servicios de auth y settings (service-*.ts)
    store/         stores globales (store-tasks.ts, store-categories.ts)
    types/, config/, constants/, context/, hooks/, routes/, components/, utils/
  modules/<mod>/   auth, categories, home, settings, tasks, showcase
    components/ hooks/ services/ types/ utils/ constants/ page/
  shared/          UI reutilizable sin lógica de dominio
    components/    component-*.tsx (sus props en shared/types/component-*.ts)
    hooks/, context/, constants/, types/
```

## Convenciones

- **Un elemento por archivo**, con prefijo según su tipo: `component-*`, `service-*`, `util-*`, `use-*`, `lib-*`, `store-*`, `constant-*`, `list-*`, `map-*`, `page-*`. Cada carpeta tiene un barrel `index.ts`; añade allí la exportación.
- Los tipos van en carpetas `types/` (no dentro del componente).
- Alias: `@/*`, `@core/*`, `@shared/*`, `@modules/*` (en `tsconfig.app.json` y `vite.config.ts`, que deben estar sincronizados). Impórtalos desde el barrel: `import { getTasks } from '@modules/tasks/services'`.
- Servicios: una función por endpoint con un comentario `/** MÉTODO /ruta */` que llama a `apiClient`. No uses `fetch` directamente.
- Textos de la UI en español. Estilos con clases de Tailwind.
- React Compiler está activo: no añadas `useMemo`/`useCallback` por rendimiento sin motivo.

## Contrato con el backend

La fuente única es **`../focus-task-node-express/api-servicios.md`** (no hay copia aquí). Los tipos de la API (`src/modules/*/types/`, `src/core/types/`) replican a mano los del backend: si cambia un campo, actualiza ambos lados y el contrato.
