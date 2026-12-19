---
name: angular-routing
description: Rutas, carga diferida y guards por rol en frontend-colegio. Usar al agregar pantallas o proteger rutas.
---
# Rutas

## Reglas
- Rutas en `src/app/app.routes.ts`. Pantallas nuevas con carga diferida:
  `{ path: 'cursos', loadComponent: () => import('./pages/cursos/cursos').then(m => m.Cursos) }`
- Rutas con parámetros: `cursos/:idAsignacion`; leer con `input()` + `withComponentInputBinding()` en `provideRouter`.
- Guards funcionales (`CanActivateFn`) en `src/app/guards/`:
  - `authGuard`: sin token → `/login`.
  - `rolGuard(['PROFESOR'])`: rol del usuario (desde el token) no permitido → página de inicio.
- Roles del sistema: ESTUDIANTE, PROFESOR (tabla Docente), ADMIN. El estudiante ve sus cursos; el profesor sube contenido, crea evaluaciones y califica.
- Layout: un componente `layout` con menú + `<router-outlet />` para rutas privadas; `login` fuera del layout.
- Ruta comodín `**` al final → inicio o página 404.
- Navegar con `routerLink` en plantillas y `inject(Router).navigate()` en TS. Usar `routerLinkActive` para el menú.
