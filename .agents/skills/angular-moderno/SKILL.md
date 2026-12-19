---
name: angular-moderno
description: Reglas para escribir componentes Angular 22 en frontend-colegio (standalone, signals, control flow nuevo). Usar en cualquier pantalla o componente.
---
# Angular moderno (frontend-colegio)

## Reglas
- Componentes **standalone** (no `NgModule`). Archivos sin sufijo: `login.ts`, `login.html`, `login.css`.
- Ubicación: pantallas en `src/app/pages/<nombre>/`, piezas reutilizables en `src/app/shared/`, servicios en `src/app/services/`.
- Estado con **signals**: `signal()`, `computed()`, `effect()` solo si hay un efecto real. Leer `x()`, escribir `x.set()` / `x.update()`.
- Entradas/salidas con `input()`, `input.required()`, `output()` (no decoradores `@Input/@Output`).
- Inyección con `inject()` (no por constructor).
- Plantillas con `@if`, `@for (x of lista; track x.id)`, `@switch`, `@defer`. Nunca `*ngIf` / `*ngFor`.
- `changeDetection: ChangeDetectionStrategy.OnPush` en componentes nuevos.
- Clases con `[class.activo]="cond()"`, estilos con `[style.x]`; no `ngClass`/`ngStyle`.
- Nada de lógica pesada en la plantilla: usar `computed()`.
- Nombres en TS sin ñ ni tildes (`contrasena`): el lexer de plantillas no los acepta. Las claves JSON sí respetan el backend.
- Un componente > ~200 líneas se parte en hijos.

## El usuario viene de React
Agregar comentarios cortos `// En React: ...` solo en conceptos nuevos (signals ≈ useState, computed ≈ useMemo, output ≈ callback prop, @for track ≈ key).

## Verificar
`npx ng build` sin errores antes de dar por terminado.
